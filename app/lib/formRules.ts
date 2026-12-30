// The checks for the contact and meeting forms. The browser runs them for quick feedback and
// app/api/forms/route.ts runs them again, because a request can reach the server without the page.

export type FormKind = "contact" | "meeting";
export type FormValues = Record<string, string>;
export type FormErrors = Record<string, string>;

/** Longest value accepted for each field */
export const maxLength = { name: 100, email: 254, phone: 25, service: 100, message: 5000 };

/** Hidden field that people never see. Bots fill it in, so anything in it marks the message as spam. */
export const TRAP_FIELD = "leave_this_empty";

export const fieldNames: Record<FormKind, string[]> = {
  contact: ["name", "email", "phone", "service", "message"],
  meeting: ["name", "email", "phone", "date", "time", "message"],
};

const EMAIL = /^[^\s@<>(),;:"\\]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)*\.[a-z][a-z0-9-]*[a-z0-9]$/i;

const pad = (n: number) => String(n).padStart(2, "0");

/** A date as yyyy-mm-dd, in the time zone of the machine this runs on */
export function toDateValue(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function isRealDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

/** Returns one message per wrong field, or an empty object. `today` is the earliest day a meeting can have. */
export function checkForm(kind: FormKind, values: FormValues, today: string): FormErrors {
  const errors: FormErrors = {};
  const { name = "", email = "", phone = "", service = "", message = "", date = "", time = "" } = values;

  if (!name) errors.name = "Please enter your name.";
  else if (name.length < 2 || !/\p{L}/u.test(name)) errors.name = "Please enter your full name.";
  else if (name.length > maxLength.name) errors.name = `Please keep your name under ${maxLength.name} characters.`;

  if (!email) errors.email = "Please enter your email address.";
  else if (email.length > maxLength.email || !EMAIL.test(email) || email.includes("..")) {
    errors.email = "Please enter a valid email, like name@company.com.";
  }

  const digits = phone.replace(/\D/g, "").length;
  if (phone && (phone.length > maxLength.phone || !/^\+?[\d\s().-]+$/.test(phone) || digits < 7 || digits > 15)) {
    errors.phone = "Please enter a valid phone number, like +92 300 1234567.";
  }

  if (message.length > maxLength.message) {
    errors.message = `Please keep your message under ${maxLength.message} characters.`;
  }

  if (kind === "contact") {
    if (!service) errors.service = "Please choose a service.";
    if (!message) errors.message = "Please write your message.";
    else if (message.length < 10) errors.message = "Please tell us a little more, at least 10 characters.";
  } else {
    if (!date) errors.date = "Please choose a date.";
    else if (!isRealDate(date)) errors.date = "Please choose a valid date.";
    else if (date < today) errors.date = "Please choose today or a later date.";

    if (!time) errors.time = "Please choose a time.";
    else if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) errors.time = "Please choose a valid time.";
  }

  return errors;
}
