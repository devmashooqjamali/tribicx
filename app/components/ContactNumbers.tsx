import { Phone } from "lucide-react";
import { siWhatsapp } from "simple-icons";

const phones = ["+1 814 485 9008", "+92 310 3213185"];
/** Messages only, this number does not take calls */
const whatsapp = "+92 330 1383953";

const digits = (number: string) => number.replace(/\D/g, "");
const row = "inline-flex items-center gap-3 py-1.5";
const link = `${row} transition-colors hover:text-accent`;

/**
 * Phone and WhatsApp numbers, shown in the footer and on the contact page.
 * `callLinks={false}` shows the phone numbers as plain text: on a computer a call link can open WhatsApp.
 */
export default function ContactNumbers({ className = "", callLinks = true }: { className?: string; callLinks?: boolean }) {
  return (
    <ul className={className}>
      {phones.map((number) => {
        const content = (
          <>
            <Phone size={18} aria-hidden="true" className="shrink-0 text-accent" />
            {number}
          </>
        );
        return <li key={number}>{callLinks ? <a href={`tel:+${digits(number)}`} className={link}>{content}</a> : <span className={row}>{content}</span>}</li>;
      })}
      <li>
        <a href={`https://wa.me/${digits(whatsapp)}`} target="_blank" rel="noopener" className={link}>
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0 fill-accent" aria-hidden="true">
            <path d={siWhatsapp.path} />
          </svg>
          <span>
            {whatsapp} <span className="text-white/70">(WhatsApp only)</span>
          </span>
        </a>
      </li>
    </ul>
  );
}
