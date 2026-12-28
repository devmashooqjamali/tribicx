"use client";

import { useFormSubmit } from "../lib/useFormSubmit";
import { Field, fieldClass, formClass, FormFooter } from "./FormParts";
import MeetingPopup from "./MeetingPopup";

// Stops past dates from being picked. Set in the browser, because the server does not know the visitor's date.
function limitToFuture(input: HTMLInputElement | null) {
  if (!input) return;
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  input.min = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export default function MeetingForm() {
  const { status, onSubmit, reset } = useFormSubmit();

  return (
    <>
      <form onSubmit={onSubmit} aria-labelledby="meeting-title" className={formClass}>
        <h2 id="meeting-title" className="text-[28px] font-semibold leading-tight tracking-[-0.02em]">
          Meeting details
        </h2>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <Field label="Full name">
            <input name="name" required autoComplete="name" className={fieldClass} />
          </Field>
          <Field label="Email">
            <input name="email" type="email" required autoComplete="email" className={fieldClass} />
          </Field>
          <Field label="Phone" optional className="sm:col-span-2">
            <input name="phone" type="tel" autoComplete="tel" className={fieldClass} />
          </Field>
          <Field label="Date">
            <input name="date" type="date" required ref={limitToFuture} className={fieldClass} />
          </Field>
          <Field label="Time">
            <input name="time" type="time" required className={fieldClass} />
          </Field>
          <Field label="What would you like to talk about?" optional className="sm:col-span-2">
            <textarea name="message" className={`${fieldClass} min-h-[120px] resize-y py-3.5`} />
          </Field>
        </div>

        <FormFooter status={status} label="Confirm Meeting" />
      </form>

      {status === "sent" && <MeetingPopup onClose={reset} />}
    </>
  );
}
