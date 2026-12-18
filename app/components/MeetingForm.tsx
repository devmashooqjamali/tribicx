"use client";

import { useFormSubmit } from "../lib/useFormSubmit";
import { fieldClass, FormFooter } from "./FormParts";
import MeetingPopup from "./MeetingPopup";

// Stops past dates from being picked. Set in the browser, because the server does not know the visitor's date.
function limitToFuture(input: HTMLInputElement | null) {
  if (!input) return;
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  input.min = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

const pickerClass = `${fieldClass} flex h-[62px] items-center justify-between gap-3 focus-within:border-[#3aa9a6]`;

export default function MeetingForm() {
  const { status, onSubmit, reset } = useFormSubmit();

  return (
    <section id="meeting-form" className="bg-white text-black">
      <div className="container-x py-16 lg:py-20">
        <form
          onSubmit={onSubmit}
          className="mx-auto max-w-[784px] rounded-lg border border-[#0d7a76]/50 p-5 md:p-10"
        >
          <h2 className="text-center text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl">
            Meeting Details
          </h2>
          <p className="mt-4 text-center text-base text-black/80">
            Fill out the form and we&apos;ll schedule a meeting with you.
          </p>

          <div className="mt-9 grid gap-5 sm:grid-cols-2">
            <input name="name" required autoComplete="name" aria-label="Full name" placeholder="Enter your full name" className={`${fieldClass} h-[62px]`} />
            <input name="email" type="email" required autoComplete="email" aria-label="Email" placeholder="Enter your email" className={`${fieldClass} h-[62px]`} />
            <input name="phone" type="tel" autoComplete="tel" aria-label="Phone" placeholder="Your Phone" className={`${fieldClass} h-[62px] sm:col-span-2`} />
            <label className={pickerClass}>
              <span className="text-black/60">Select a date</span>
              <input name="date" type="date" required ref={limitToFuture} className="min-w-0 bg-transparent outline-none" />
            </label>
            <label className={pickerClass}>
              <span className="text-black/60">Select a time</span>
              <input name="time" type="time" required className="min-w-0 bg-transparent outline-none" />
            </label>
            <textarea name="message" aria-label="Your message" placeholder="Your Message" className={`${fieldClass} min-h-[153px] resize-y py-4 sm:col-span-2`} />
          </div>

          <FormFooter status={status} label="Confirm meeting" />
        </form>

        {status === "sent" && <MeetingPopup onClose={reset} />}
      </div>
    </section>
  );
}
