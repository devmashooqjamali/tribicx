import { Check, Monitor, Package, Smartphone } from "lucide-react";
import type { Industry } from "../../lib/industries";
import Navbar from "../Navbar";
import { h2 } from "../service/styles";
import { Actions, h1, h3, Photo, Work, wrap } from "./parts";

/* Logistics: a port seen from above, then one parcel followed from order to doorstep. */

const tracking = [
  { time: "08:10", title: "Order received", text: "It arrives from your store, by email or by import, and is checked for missing details." },
  { time: "09:25", title: "Picked and packed", text: "The warehouse scans each item, so the stock count changes at the same moment." },
  { time: "10:40", title: "Route planned", text: "Stops are grouped by area, vehicle and time window." },
  { time: "13:15", title: "Out for delivery", text: "The customer gets a link with the live status and the expected time." },
  { time: "15:02", title: "Delivered", text: "Photo, signature and time are saved, ready for the invoice." },
];

const screens = [
  { icon: Monitor, who: "Dispatcher", title: "Sees every job on one screen", items: ["Plan routes and drivers", "Spot delays early", "Change a job in seconds"] },
  { icon: Smartphone, who: "Driver", title: "Knows the next stop", items: ["Clear job list and directions", "Scan, sign and take photos", "Works without a signal"] },
  { icon: Package, who: "Customer", title: "Does not have to call", items: ["Live status and arrival time", "Messages at every step", "Proof of delivery"] },
];

const connects = ["Online stores", "Accounting", "GPS trackers", "Barcode scanners", "Maps", "SMS and email", "Carriers", "Excel and CSV"];

export default function Logistics({ industry }: { industry: Industry }) {
  return (
    <>
      <section data-no-reveal className="bg-[#041111] text-white">
        <Navbar theme="transparent" />
        <div className="grid lg:min-h-[700px] lg:grid-cols-2">
          <div className="container-x flex flex-col justify-center py-10 lg:py-16 lg:pr-14!">
            <h1 className={`rise ${h1} xl:text-[70px]`}>Know where everything is, all the time</h1>
            <p className="rise rise-2 mt-7 max-w-[48ch] text-lg leading-relaxed text-white/75">
              Tracking, fleet, warehouse and delivery systems that replace phone calls and spreadsheets with one shared view.
            </p>
            <Actions className="mt-10" />
          </div>
          <div className="relative min-h-[360px]">
            <Photo name="logistics-port" alt="Containers in a port seen from above" sizes="(min-width: 1024px) 50vw, 100vw" preload className="absolute! inset-0 lg:rounded-tl-[48px]" />
            {/* Drawn route */}
            <svg aria-hidden="true" viewBox="0 0 700 700" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" fill="none">
              <path d="M120 590 L120 420 L330 420 L330 250 L560 250 L560 120" stroke="#041111" strokeOpacity="0.55" strokeWidth="14" strokeLinejoin="round" />
              <path d="M120 590 L120 420 L330 420 L330 250 L560 250 L560 120" stroke="#3dfafc" strokeWidth="5" strokeLinejoin="round" strokeDasharray="14 10" />
              <circle cx="120" cy="590" r="15" fill="#041111" stroke="#3dfafc" strokeWidth="6" />
              <circle cx="560" cy="120" r="20" fill="#3dfafc" stroke="#041111" strokeWidth="6" />
            </svg>
          </div>
        </div>
      </section>

      {/* One parcel */}
      <section className="bg-white text-black">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-24`}>
          <div>
            <h2 className={h2}>Follow one parcel through the system</h2>
            <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-black/70">
              Each step updates the next one, so nobody has to type the same thing twice or ask where an order is.
            </p>
          </div>
          <ol>
            {tracking.map((t, i) => (
              <li key={t.title} className="grid grid-cols-[64px_28px_1fr] gap-x-4 sm:grid-cols-[90px_32px_1fr] sm:gap-x-6">
                <span className="pt-0.5 text-lg font-medium tabular-nums text-black/60">{t.time}</span>
                <span aria-hidden="true" className="relative flex justify-center">
                  {i < tracking.length - 1 && <span className="absolute bottom-0 top-7 w-0.5 bg-[#0d7a76]/30" />}
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-[#0d7a76] text-white"><Check size={16} strokeWidth={3} /></span>
                </span>
                <div className={i < tracking.length - 1 ? "pb-11" : ""}>
                  <h3 className={h3}>{t.title}</h3>
                  <p className="mt-2 max-w-[50ch] text-lg leading-relaxed text-black/70">{t.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Three screens over the warehouse */}
      <section className="relative isolate overflow-hidden bg-[#041111] text-white">
        <Photo name="logistics-warehouse" sizes="100vw" className="absolute! inset-0 -z-10" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#041111]/75" />
        <div className={wrap}>
          <h2 className={`max-w-[20ch] ${h2}`}>The right screen for each person</h2>
          <ul className="mt-12 grid gap-5 lg:mt-24 lg:grid-cols-3">
            {screens.map((s) => (
              <li key={s.who} className="rounded-[24px] bg-white p-8 text-black lg:p-9">
                <p className="flex items-center gap-3 text-lg font-medium text-[#0d7a76]"><s.icon size={24} strokeWidth={1.6} aria-hidden="true" /> {s.who}</p>
                <h3 className="mt-5 text-[26px] font-semibold leading-tight tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-6 grid gap-0 text-base text-black/75">
                  {s.items.map((t) => <span key={t} className="border-t border-black/12 py-3.5">{t}</span>)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Connections */}
      <section className="bg-[#f4f8f8] text-black">
        <div className={wrap}>
          <h2 className={`max-w-[22ch] ${h2}`}>Works with the tools you already have</h2>
          <ul className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-[24px] border border-black/12 bg-black/12 lg:mt-16 lg:grid-cols-4">
            {connects.map((c) => <li key={c} className="bg-white px-5 py-8 text-lg font-semibold lg:px-8 lg:py-12 lg:text-2xl">{c}</li>)}
          </ul>
        </div>
      </section>

      <Work industry={industry} />
    </>
  );
}
