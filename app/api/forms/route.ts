import { checkFile, checkForm, fieldNames, FILE_MAX_BYTES, fileField, TRAP_FIELD, type FormKind, type FormValues } from "../../lib/formRules";
import { formEnvReport } from "../../lib/formEnv";
import { contactServices } from "../../lib/servicePages";

// Receives the contact, meeting and career forms and emails them to the team through Resend.
// Needs RESEND_API_KEY and CONTACT_TO_EMAIL (several addresses can be separated by commas).
// CONTACT_FROM_EMAIL must be on a domain verified in Resend. Without it Resend's test sender is used,
// which only delivers to the address of the Resend account itself.

const TEST_SENDER = "Tribicx Website <onboarding@resend.dev>";
const MAX_BODY = 64 * 1024;
// The contact and career forms can also carry a file
const MAX_BODY_WITH_FILE = FILE_MAX_BYTES + MAX_BODY;

const SEND_FAILED = "Sorry, your message could not be sent. Please try again later.";

// A light brake on repeated messages from one visitor. It is kept in memory, so each server instance counts on its own.
const LIMIT = 5;
const WINDOW = 10 * 60 * 1000;
const recent = new Map<string, number[]>();

function isOverLimit(visitor: string) {
  const now = Date.now();
  for (const [key, times] of recent) {
    if (now - times[times.length - 1] > WINDOW) recent.delete(key);
  }
  const times = (recent.get(visitor) ?? []).filter((time) => now - time < WINDOW);
  if (times.length >= LIMIT) return true;
  recent.set(visitor, [...times, now]);
  return false;
}

/** The first bytes show what a file really is, whatever its name says */
function isPdfOrWord(name: string, file: Buffer) {
  if (/\.pdf$/i.test(name)) return file.subarray(0, 1024).includes("%PDF-");
  if (/\.docx$/i.test(name)) return file.subarray(0, 4).equals(Buffer.from([0x50, 0x4b, 3, 4])) && file.includes("word/");
  return file.subarray(0, 4).equals(Buffer.from([0xd0, 0xcf, 0x11, 0xe0]));
}

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const oneLine = (text: string) => text.replace(/[\r\n\t]+/g, " ").trim();

function buildEmail(kind: FormKind, values: FormValues) {
  const rows: [string, string][] = [
    ["Name", values.name],
    ["Email", values.email],
    ["Phone", values.phone || "Not given"],
  ];
  if (kind === "contact") {
    rows.push(["Service", values.service]);
  } else if (kind === "career") {
    rows.push(["Team", values.team], ["Link", values.link || "Not given"]);
  } else {
    const day = new Date(`${values.date}T00:00:00Z`).toLocaleDateString("en-GB", {
      weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
    });
    rows.push(["Date", day], ["Time", `${values.time} (${values.timezone || "time zone unknown"})`]);
  }
  rows.push(["Message", values.message || "Not given"]);
  if (values.file) rows.push([kind === "career" ? "CV" : "File", `${values.file} (attached)`]);

  const title = { contact: "New contact message", meeting: "New meeting request", career: "New CV" }[kind];
  const about = { contact: values.service, meeting: `${values.date} ${values.time}`, career: values.team }[kind];
  const cells = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:10px 16px 10px 0;color:#555;vertical-align:top;white-space:nowrap">${label}</td>` +
        `<td style="padding:10px 0;color:#111;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
    )
    .join("");

  return {
    subject: oneLine(`${title}: ${values.name} (${about})`),
    text: `${title}\n\n${rows.map(([label, value]) => `${label}: ${value}`).join("\n")}\n\nReply to this email to answer ${values.name}.`,
    html:
      `<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.5;max-width:600px">` +
      `<h1 style="font-size:22px;color:#0d7a76;margin:0 0 12px">${title}</h1>` +
      `<table style="border-collapse:collapse">${cells}</table>` +
      `<p style="color:#555;margin:20px 0 0">Reply to this email to answer ${escapeHtml(values.name)}.</p></div>`,
  };
}

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_WITH_FILE) {
    return Response.json({ message: "Your message or file is too large." }, { status: 413 });
  }

  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return Response.json({ message: SEND_FAILED }, { status: 400 });
  }

  const read = (field: string) => {
    const value = data.get(field);
    return typeof value === "string" ? value.trim() : "";
  };

  const kind = read("form");
  if ((kind !== "contact" && kind !== "meeting" && kind !== "career") || read(TRAP_FIELD)) {
    return Response.json({ message: SEND_FAILED }, { status: 400 });
  }
  if (!fileField[kind] && length > MAX_BODY) {
    return Response.json({ message: "Your message is too long." }, { status: 413 });
  }

  const values: FormValues = Object.fromEntries(fieldNames[kind].map((field) => [field, read(field)]));
  // Somewhere on earth it can still be yesterday, so the server accepts one day less than the browser does
  const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const errors = checkForm(kind, values, yesterday);
  if (kind === "contact" && !errors.service && !contactServices.includes(values.service)) {
    errors.service = "Please choose a service from the list.";
  }
  let attachments: { filename: string; content: string }[] | undefined;
  const upload = fileField[kind];
  if (upload) {
    const sent = data.get(upload.name);
    // The browser sends an empty file when nothing was chosen
    const file = sent instanceof File && sent.name ? sent : null;
    const problem = checkFile(file, upload.required);
    if (problem) {
      errors[upload.name] = problem;
    } else if (file) {
      const content = Buffer.from(await file.arrayBuffer());
      if (isPdfOrWord(file.name, content)) {
        values.file = file.name.replace(/[^\p{L}\p{N} ._()-]/gu, "_").slice(-120);
        attachments = [{ filename: values.file, content: content.toString("base64") }];
      } else {
        errors[upload.name] = "This file could not be read. Please upload a PDF or Word file.";
      }
    }
  }
  if (Object.keys(errors).length > 0) return Response.json({ errors }, { status: 422 });

  const timezone = read("timezone");
  if (/^[\w+\-/]{1,60}$/.test(timezone)) values.timezone = timezone;

  const key = process.env.RESEND_API_KEY;
  const to = (process.env.CONTACT_TO_EMAIL ?? "").split(",").map((address) => address.trim()).filter(Boolean);
  if (!key || to.length === 0) {
    console.error(`Form not sent: email settings are missing.\n${formEnvReport().text}`);
    return Response.json({ message: SEND_FAILED }, { status: 503 });
  }

  const visitor = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isOverLimit(visitor)) {
    return Response.json(
      { message: "You have sent several messages already. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || TEST_SENDER,
        to,
        reply_to: values.email,
        ...buildEmail(kind, values),
        attachments,
      }),
      signal: AbortSignal.timeout(attachments ? 30_000 : 10_000),
    });
    if (!response.ok) {
      // Resend explains the reason (for example an unverified domain); it belongs in the log, not on the page
      console.error(`Form not sent: Resend answered ${response.status}`, await response.text());
      return Response.json({ message: SEND_FAILED }, { status: 502 });
    }
  } catch (error) {
    console.error("Form not sent: Resend could not be reached.", error);
    return Response.json({ message: SEND_FAILED }, { status: 502 });
  }

  return Response.json({ ok: true });
}
