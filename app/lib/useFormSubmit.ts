"use client";

import { useState } from "react";

// Where the contact and meeting forms are sent: a form service (Formspree, Web3Forms...)
// or your own API route. While this is empty nothing is sent: the live site tells the visitor so,
// and "npm run dev" shows the success screen so the design can be checked.
const FORM_ENDPOINT = "";

export type FormStatus = "idle" | "sending" | "sent" | "error";

export function useFormSubmit() {
  const [status, setStatus] = useState<FormStatus>("idle");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!FORM_ENDPOINT) {
      setStatus(process.env.NODE_ENV === "development" ? "sent" : "error");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return { status, onSubmit, reset: () => setStatus("idle") };
}
