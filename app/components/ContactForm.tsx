"use client";

import { ChevronDown } from "lucide-react";
import { useFormSubmit } from "../lib/useFormSubmit";
import { Field, fieldClass, formClass, FormFooter } from "./FormParts";

export default function ContactForm({ services }: { services: string[] }) {
  const { status, onSubmit } = useFormSubmit();

  return (
    <form onSubmit={onSubmit} aria-labelledby="contact-title" className={formClass}>
      <h2 id="contact-title" className="text-[28px] font-semibold leading-tight tracking-[-0.02em]">
        Contact us
      </h2>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field label="Name">
          <input name="name" required autoComplete="name" className={fieldClass} />
        </Field>
        <Field label="Email">
          <input name="email" type="email" required autoComplete="email" className={fieldClass} />
        </Field>
        <Field label="Phone" optional>
          <input name="phone" type="tel" autoComplete="tel" className={fieldClass} />
        </Field>
        <Field label="Service">
          <span className="relative block">
            <select name="service" required defaultValue="" className={`${fieldClass} appearance-none pr-11`}>
              <option value="" disabled>
                Choose a service
              </option>
              {services.map((service) => (
                <option key={service}>{service}</option>
              ))}
            </select>
            <ChevronDown
              size={20}
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-black/60"
            />
          </span>
        </Field>
        <Field label="Message" className="sm:col-span-2">
          <textarea name="message" required className={`${fieldClass} min-h-[150px] resize-y py-3.5`} />
        </Field>
      </div>

      <FormFooter status={status} label="Send Your Message" success="Thank you! Your message has been sent." />
    </form>
  );
}
