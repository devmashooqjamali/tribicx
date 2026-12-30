import { Check, Monitor, Package, Smartphone } from "lucide-react";
import type { Industry } from "../../lib/industries";
import Navbar from "../Navbar";
import { h2 } from "../service/styles";
import Contribution from "./Contribution";
import { Actions, h1, h3, Photo, wrap } from "./parts";
import SolutionTabs from "./SolutionTabs";
import { RouteTablet } from "./Tablets";

/* Logistics: a dispatch tablet on a dark floor, the solutions behind it, then one parcel followed from order to doorstep. */

const solutions = [
  { title: "Live tracking", text: "We put every vehicle and every order on one map, so your team and your customers see the same thing.", items: ["Vehicle position on a map", "Expected arrival time", "Tracking link for customers", "Alerts when a job runs late"] },
  { title: "Fleet management", text: "We bring vehicles, drivers and running costs together, so you can see what each one needs and what it costs.", items: ["Vehicle and driver records", "Service and document reminders", "Fuel and cost reports", "Shift planning"] },
  { title: "Warehouse system", text: "We build stock systems that update as an item is scanned, in one warehouse or in many.", items: ["Barcode and QR scanning", "Picking and packing lists", "Stock levels by location", "Low stock warnings"] },
  { title: "Delivery app", text: "We design a simple app for drivers that also works where there is no signal.", items: ["Job list with directions", "Photo and signature", "Offline mode", "Messages to dispatch"] },
  { title: "AI planning", text: "We build suggestions from your own data. Your dispatcher always has the last word.", items: ["Route suggestions", "Demand forecasts", "Data read from documents", "Answers to status questions"] },
];

const chain = [
  { photo: "logistics-scan", alt: "Warehouse worker scanning a drum with a tablet in hand", title: "Warehouse", text: "Scan, count and pick without paper." },
  { photo: "logistics-highway", alt: "Two trucks side by side on a highway", position: "object-[50%_85%]", title: "Transport", text: "Plan loads and follow every truck." },
  { photo: "logistics-driver", alt: "Driver checking a parcel in a van", title: "Last mile", text: "Give drivers a clear next stop." },
  { photo: "logistics-delivery", alt: "Courier carrying parcels from a van", position: "object-[17%_50%]", title: "Doorstep", text: "Prove each delivery with a photo." },
];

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
      <section data-no-reveal className="bg-white text-black">
        <Navbar theme="light" />
        <div className="container-x grid gap-8 pb-14 pt-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-20 lg:pb-20 lg:pt-14">
          <h1 className={`rise ${h1}`}>Know where everything is, all the time</h1>
          <div>
            <p className="rise rise-2 max-w-[48ch] text-lg leading-relaxed text-black/75">
              Tribicx builds tracking, fleet, warehouse and delivery systems that replace phone calls and spreadsheets with one shared view.
            </p>
            <Actions light className="mt-8" />
          </div>
        </div>
        {/* The tablet lies on a dark floor and runs out of the picture */}
        <div className="relative h-[330px] overflow-hidden sm:h-[520px] lg:h-[720px]" style={{ background: "radial-gradient(ellipse 60% 70% at 62% 35%, #0f3f3c 0%, #061a1a 55%, #030c0c 100%)" }}>
          <div className="rise rise-4 absolute left-1/2 top-1/2 w-[128%] max-w-[1240px] -translate-x-1/2 -translate-y-1/2 sm:w-[96%] lg:w-[80%]" style={{ perspective: "2000px" }}>
            <div style={{ transform: "rotateX(42deg) rotateZ(-17deg)" }}>
              <RouteTablet className="shadow-[-30px_50px_70px_10px_rgba(0,0,0,0.65),-8px_12px_0_0_#1b2a29]" />
            </div>
          </div>
        </div>
      </section>

      <Contribution industry={industry} layout="side" className="bg-[#f4f8f8]" />

      {/* Solutions */}
      <section className="bg-white text-black">
        <div className={wrap}>
          <h2 className={`max-w-[20ch] ${h2}`}>What we build for logistics teams</h2>
          <div className="mt-12 lg:mt-16"><SolutionTabs label="Logistics solutions" tabs={solutions} /></div>
        </div>
      </section>

      {/* From shelf to doorstep */}
      <section className="bg-[#041111] text-white">
        <div className={wrap}>
          <h2 className={`max-w-[18ch] ${h2}`}>From the shelf to the doorstep</h2>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:gap-5 xl:grid-cols-4">
            {chain.map((c) => (
              <li key={c.title} className="relative isolate flex min-h-[340px] flex-col justify-end overflow-hidden rounded-[24px] p-7 xl:min-h-[460px]">
                <Photo name={c.photo} alt={c.alt} sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw" className="absolute! inset-0 -z-10" imageClass={c.position} />
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#041111] via-[#041111]/45 to-transparent" />
                <h3 className="text-[28px] font-semibold leading-tight tracking-[-0.02em]">{c.title}</h3>
                <p className="mt-2 text-lg leading-snug text-white/90">{c.text}</p>
              </li>
            ))}
          </ul>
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
          <h2 className={`max-w-[22ch] ${h2}`}>We connect the tools you already have</h2>
          <ul className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-[24px] border border-black/12 bg-black/12 lg:mt-16 lg:grid-cols-4">
            {connects.map((c) => <li key={c} className="bg-white px-5 py-8 text-lg font-semibold lg:px-8 lg:py-12 lg:text-2xl">{c}</li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
