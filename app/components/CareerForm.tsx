"use client";

import { ChevronDown } from "lucide-react";
import { careerTeams, maxLength } from "../lib/formRules";
import { useFormSubmit } from "../lib/useFormSubmit";
import FileInput from "./FileInput";
import { Field, fieldClass, formClass, FormFooter, HiddenFields, inputProps } from "./FormParts";

/** The CV form on the careers page. The file goes to the team as an attachment. */
export default function CareerForm() {
  const { status, errors, message, formProps } = useFormSubmit("career");

  return (
    <form {...formProps} encType="multipart/form-data" aria-labelledby="career-title" className={formClass}>
      <HiddenFields kind="career" />
      <h3 id="career-title" className="text-[28px] font-semibold leading-tight tracking-[-0.02em]">
        Send your CV
      </h3>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field label="CV" name="cv" errors={errors} className="sm:col-span-2">
          <FileInput name="cv" errors={errors} required />
        </Field>
        <Field label="Name" name="name" errors={errors}>
          <input {...inputProps("name", errors)} maxLength={maxLength.name} required autoComplete="name" className={fieldClass} />
        </Field>
        <Field label="Email" name="email" errors={errors}>
          <input {...inputProps("email", errors)} maxLength={maxLength.email} type="email" required autoComplete="email" className={fieldClass} />
        </Field>
        <Field label="Phone" name="phone" errors={errors} optional>
          <input {...inputProps("phone", errors)} maxLength={maxLength.phone} type="tel" autoComplete="tel" className={fieldClass} />
        </Field>
        <Field label="Team" name="team" errors={errors}>
          <span className="relative block">
            <select {...inputProps("team", errors)} required defaultValue="" className={`${fieldClass} appearance-none pr-11`}>
              <option value="" disabled>
                Choose a team
              </option>
              {careerTeams.map((team) => (
                <option key={team}>{team}</option>
              ))}
            </select>
            <ChevronDown size={20} aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-black/60" />
          </span>
        </Field>
        <Field label="Portfolio, GitHub or LinkedIn link" name="link" errors={errors} optional className="sm:col-span-2">
          <input {...inputProps("link", errors)} maxLength={maxLength.link} inputMode="url" autoComplete="url" className={fieldClass} />
        </Field>
        <Field label="A few lines about you" name="message" errors={errors} optional className="sm:col-span-2">
          <textarea {...inputProps("message", errors)} maxLength={maxLength.message} className={`${fieldClass} min-h-[120px] resize-y py-3.5`} />
        </Field>
      </div>

      <FormFooter status={status} message={message} label="Send Your CV" success="Thank you! We have received your CV." />
    </form>
  );
}
