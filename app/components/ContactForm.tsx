"use client";

import { ChevronDown } from "lucide-react";
import { useFormSubmit } from "../lib/useFormSubmit";
import { fieldClass, FormFooter } from "./FormParts";

const services = ["Website Development", "App Development", "UI/UX Design", "Custom Software"];

export default function ContactForm() {
  const { status, onSubmit } = useFormSubmit();

  return (
    <form onSubmit={onSubmit} className="flex flex-col rounded-lg bg-black p-5 text-white md:p-7">
      <h2 className="text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl">Contact Us</h2>

      <div className="mt-6 grid gap-[18px] sm:grid-cols-2">
        <input name="name" required autoComplete="name" aria-label="Your Name" placeholder="Your Name" className={`${fieldClass} h-16`} />
        <input name="email" type="email" required autoComplete="email" aria-label="Your Email" placeholder="Your Email" className={`${fieldClass} h-16`} />
        <input name="phone" type="tel" autoComplete="tel" aria-label="Your Phone" placeholder="Your Phone" className={`${fieldClass} h-16`} />
        <div className="relative">
          <select
            name="service"
            required
            defaultValue=""
            aria-label="Choose Service"
            className={`${fieldClass} h-16 appearance-none pr-11 invalid:text-black/60`}
          >
            <option value="" disabled>
              Choose Service
            </option>
            {services.map((service) => (
              <option key={service} value={service} className="text-black">
                {service}
              </option>
            ))}
          </select>
          <ChevronDown
            size={20}
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-black/60"
          />
        </div>
        <textarea
          name="message"
          required
          aria-label="Your Message"
          placeholder="Your Message"
          className={`${fieldClass} min-h-[153px] resize-y py-4 sm:col-span-2`}
        />
      </div>

      <FormFooter
        status={status}
        label="Send Your Message"
        success="Thank you! Your message has been sent."
        successClass="text-accent"
        errorClass="text-red-300"
      />
    </form>
  );
}
