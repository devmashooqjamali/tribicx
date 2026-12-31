"use client";

import { ChevronDown } from "lucide-react";
import { maxLength } from "../lib/formRules";
import { useFormSubmit } from "../lib/useFormSubmit";
import FileInput from "./FileInput";
import { Field, fieldClass, formClass, FormFooter, HiddenFields, inputProps } from "./FormParts";

export default function ContactForm({ services }: { services: string[] }) {
  const { status, errors, message, formProps } = useFormSubmit("contact");

  return (
    <form {...formProps} encType="multipart/form-data" aria-labelledby="contact-title" className={formClass}>
      <HiddenFields kind="contact" />
      <h2 id="contact-title" className="text-[28px] font-semibold leading-tight tracking-[-0.02em]">
        Contact us
      </h2>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" errors={errors}>
          <input {...inputProps("name", errors)} maxLength={maxLength.name} required autoComplete="name" className={fieldClass} />
        </Field>
        <Field label="Email" name="email" errors={errors}>
          <input {...inputProps("email", errors)} maxLength={maxLength.email} type="email" required autoComplete="email" className={fieldClass} />
        </Field>
        <Field label="Phone" name="phone" errors={errors} optional>
          <input {...inputProps("phone", errors)} maxLength={maxLength.phone} type="tel" autoComplete="tel" className={fieldClass} />
        </Field>
        <Field label="Service" name="service" errors={errors}>
          <span className="relative block">
            <select {...inputProps("service", errors)} required defaultValue="" className={`${fieldClass} appearance-none pr-11`}>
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
        <Field label="Message" name="message" errors={errors} className="sm:col-span-2">
          <textarea {...inputProps("message", errors)} maxLength={maxLength.message} required className={`${fieldClass} min-h-[150px] resize-y py-3.5`} />
        </Field>
        <Field label="Project brief" name="file" errors={errors} optional className="sm:col-span-2">
          <FileInput name="file" errors={errors} />
        </Field>
      </div>

      <FormFooter status={status} message={message} label="Send Your Message" success="Thank you! Your message has been sent." />
    </form>
  );
}
