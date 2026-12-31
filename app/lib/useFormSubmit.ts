"use client";

import { useState } from "react";
import { checkFile, checkForm, fileField, toDateValue, type FormErrors, type FormKind, type FormValues } from "./formRules";

export type FormStatus = "idle" | "sending" | "sent" | "error";

const FAILED = "Sorry, your message could not be sent. Please try again later.";

/** Checks a form, sends it to app/api/forms and keeps what has to be shown to the visitor */
export function useFormSubmit(kind: FormKind) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<FormErrors>({});
  const [message, setMessage] = useState("");

  function showErrors(form: HTMLFormElement, found: FormErrors) {
    setErrors(found);
    setStatus("idle");
    // Take the visitor to the first field that needs a correction
    const first = [...form.elements].find((el) => (el as HTMLInputElement).name in found);
    (first as HTMLElement | undefined)?.focus();
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    data.set("timezone", Intl.DateTimeFormat().resolvedOptions().timeZone ?? "");

    const values: FormValues = {};
    data.forEach((value, field) => {
      if (typeof value === "string") values[field] = value.trim();
    });

    const found = checkForm(kind, values, toDateValue(new Date()));
    if (kind === "meeting" && !found.date && !found.time && new Date(`${values.date}T${values.time}`) < new Date()) {
      found.time = "This time has already passed. Please choose a later one.";
    }
    const upload = fileField[kind];
    if (upload) {
      const file = data.get(upload.name);
      const problem = checkFile(file instanceof File ? file : null, upload.required);
      if (problem) found[upload.name] = problem;
    }
    if (Object.keys(found).length > 0) return showErrors(form, found);

    setErrors({});
    setStatus("sending");
    try {
      const response = await fetch("/api/forms", { method: "POST", body: data });
      const answer = await response.json().catch(() => ({}));
      if (response.status === 422 && answer.errors) return showErrors(form, answer.errors);
      if (!response.ok) {
        setMessage(answer.message ?? FAILED);
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setMessage(FAILED);
      setStatus("error");
    }
  }

  // An error disappears as soon as its field is changed
  function onInput(event: React.FormEvent<HTMLFormElement>) {
    const { name } = event.target as HTMLInputElement;
    if (!errors[name]) return;
    const rest = { ...errors };
    delete rest[name];
    setErrors(rest);
  }

  return {
    status,
    errors,
    message,
    reset: () => setStatus("idle"),
    /** Goes on the <form>. Our own messages replace the browser's, so noValidate is set. */
    formProps: { onSubmit, onInput, noValidate: true, method: "post", action: "/api/forms" } as const,
  };
}
