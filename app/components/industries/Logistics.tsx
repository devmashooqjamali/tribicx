import { Check } from "lucide-react";
import { h2 } from "../service/styles";
import { Backdrop, backdropPad, h3, wrap } from "./parts";

/* Logistics: one parcel followed from order to doorstep. */

const tracking = [
  { time: "08:10", title: "Order received", text: "It arrives from your store, by email or by import, and is checked for missing details." },
  { time: "09:25", title: "Picked and packed", text: "The warehouse scans each item, so the stock count changes at the same moment." },
  { time: "10:40", title: "Route planned", text: "Stops are grouped by area, vehicle and time window." },
  { time: "13:15", title: "Out for delivery", text: "The customer gets a link with the live status and the expected time." },
  { time: "15:02", title: "Delivered", text: "Photo, signature and time are saved, ready for the invoice." },
];

export default function Logistics() {
  return (
    <section className="relative isolate bg-[#061a1a] text-white">
      <Backdrop name="industries/logistics/parcel" imageClass="object-[50%_40%]" />
      <div className={`${wrap} ${backdropPad} grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-24`}>
        <div>
          <h2 className={h2}>Follow one parcel through the system</h2>
          <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-white/80">
            Each step updates the next one, so nobody has to type the same thing twice or ask where an order is.
          </p>
        </div>
        <ol>
          {tracking.map((t, i) => (
            <li key={t.title} className="grid grid-cols-[64px_28px_1fr] gap-x-4 sm:grid-cols-[90px_32px_1fr] sm:gap-x-6">
              <span className="pt-0.5 text-lg font-medium tabular-nums text-white/70">{t.time}</span>
              <span aria-hidden="true" className="relative flex justify-center">
                {i < tracking.length - 1 && <span className="absolute bottom-0 top-7 w-0.5 bg-accent/35" />}
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[#0d7a76] text-white"><Check size={16} strokeWidth={3} /></span>
              </span>
              <div className={i < tracking.length - 1 ? "pb-11" : ""}>
                <h3 className={h3}>{t.title}</h3>
                <p className="mt-2 max-w-[50ch] text-lg leading-relaxed text-white/80">{t.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
