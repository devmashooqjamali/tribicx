"use client";

import { maxLength, toDateValue } from "../lib/formRules";
import { useFormSubmit } from "../lib/useFormSubmit";
import { Field, fieldClass, formClass, FormFooter, HiddenFields, inputProps } from "./FormParts";
import MeetingPopup from "./MeetingPopup";

// Stops past dates from being picked. Set in the browser, because the server does not know the visitor's date.
function limitToFuture(input: HTMLInputElement | null) {
  if (!input) return;
  input.min = toDateValue(new Date());
}

export default function MeetingForm() {
  const { status, errors, message, formProps, reset } = useFormSubmit("meeting");

  return (
    <>
      <form {...formProps} aria-labelledby="meeting-title" className={formClass}>
        <HiddenFields kind="meeting" />
        <h2 id="meeting-title" className="text-[28px] font-semibold leading-tight tracking-[-0.02em]">
          Meeting details
        </h2>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <Field label="Full name" name="name" errors={errors}>
            <input {...inputProps("name", errors)} maxLength={maxLength.name} required autoComplete="name" className={fieldClass} />
          </Field>
          <Field label="Email" name="email" errors={errors}>
            <input {...inputProps("email", errors)} maxLength={maxLength.email} type="email" required autoComplete="email" className={fieldClass} />
          </Field>
          <Field label="Phone" name="phone" errors={errors} optional className="sm:col-span-2">
            <input {...inputProps("phone", errors)} maxLength={maxLength.phone} type="tel" autoComplete="tel" className={fieldClass} />
          </Field>
          <Field label="Date" name="date" errors={errors}>
            <input {...inputProps("date", errors)} type="date" required ref={limitToFuture} className={fieldClass} />
          </Field>
          <Field label="Time" name="time" errors={errors}>
            <input {...inputProps("time", errors)} type="time" required className={fieldClass} />
          </Field>
          <Field label="What would you like to talk about?" name="message" errors={errors} optional className="sm:col-span-2">
            <textarea {...inputProps("message", errors)} maxLength={maxLength.message} className={`${fieldClass} min-h-[120px] resize-y py-3.5`} />
          </Field>
        </div>

        <FormFooter status={status} message={message} label="Confirm Meeting" />
      </form>

      {status === "sent" && <MeetingPopup onClose={reset} />}
    </>
  );
}
