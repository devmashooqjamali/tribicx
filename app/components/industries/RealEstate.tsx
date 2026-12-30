import type { Industry } from "../../lib/industries";
import Navbar from "../Navbar";
import { h2, ease } from "../service/styles";
import Contribution from "./Contribution";
import { Actions, h3, Photo, Work, wrap } from "./parts";

/* Real estate: large property photos. The features are laid out like listings, and the CRM like a board of leads. */

const listings = [
  { photo: "real-estate-family", title: "Listing websites", text: "We design search by area, price and type, with photos that load quickly and an enquiry button that is always in reach.", facts: ["Map search", "Saved homes", "Alerts"] },
  { photo: "travel-room", title: "Virtual tours", text: "We combine floor plans, video and 360-degree photos, so buyers arrive at a viewing already interested.", facts: ["360 photos", "Floor plans", "Video"] },
  { photo: "real-estate-dusk", title: "Owner and tenant portals", text: "We bring documents, payments and repair requests together, so owners and tenants stop searching through old emails.", facts: ["Documents", "Payments", "Repairs"] },
];

const board = [
  { stage: "New enquiry", auto: "The lead is saved and given to an agent", card: "Asks about a two-bedroom flat" },
  { stage: "Viewing booked", auto: "Calendar invite and reminder are sent", card: "Saturday, 11:00" },
  { stage: "Offer made", auto: "The seller and the manager are notified", card: "Waiting for an answer" },
  { stage: "Completed", auto: "Documents are filed and a review is requested", card: "Keys handed over" },
];

export default function RealEstate({ industry }: { industry: Industry }) {
  return (
    <>
      <section data-no-reveal className="relative isolate flex min-h-[640px] flex-col overflow-hidden bg-[#061a1a] text-white lg:min-h-[820px]">
        <Photo name="real-estate-modern" alt="" sizes="100vw" preload className="absolute! inset-0 -z-10" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-[#041111]/75 via-[#041111]/10 to-[#041111]/20" />
        <Navbar theme="transparent" />
        <div className="container-x mt-auto pb-6 pt-40 lg:pb-14">
          <div className="rise rounded-[24px] bg-white p-7 text-black sm:p-10 lg:max-w-[860px] lg:rounded-[32px] lg:p-14">
            <h1 className="text-balance text-[38px] font-semibold leading-[1.04] tracking-[-0.04em] sm:text-[52px] lg:text-[64px]">Turn property views into viewings</h1>
            <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-black/70">
              Tribicx builds listing sites, property CRMs and virtual tours for agencies, developers and landlords.
            </p>
            <Actions light className="mt-8" />
          </div>
        </div>
      </section>

      <Contribution industry={industry} layout="rows" dark className="bg-[#061a1a]" />

      {/* Listings */}
      <section className="bg-white text-black">
        <div className={wrap}>
          <h2 className={`max-w-[20ch] ${h2}`}>What we build for property businesses</h2>
          <div className="mt-12 grid gap-14 lg:mt-20 lg:gap-24">
            {listings.map((l, i) => (
              <article key={l.title} className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
                <div className={`overflow-hidden rounded-[28px] lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                  <Photo name={l.photo} sizes="(min-width: 1024px) 58vw, 100vw" className={`aspect-[16/10] transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none ${ease}`} />
                </div>
                <div className="lg:col-span-5">
                  <h3 className="text-[30px] font-semibold leading-tight tracking-[-0.025em] lg:text-[40px]">{l.title}</h3>
                  <p className="mt-4 max-w-[44ch] text-lg leading-relaxed text-black/70">{l.text}</p>
                  <ul className="mt-7 flex flex-wrap divide-x divide-black/15 border-y border-black/15 py-4">
                    {l.facts.map((f) => <li key={f} className="px-5 text-base font-medium first:pl-0">{f}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CRM board */}
      <section className="bg-[#e9efec] text-black">
        <div className={wrap}>
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
            <h2 className={h2}>No lead gets lost along the way</h2>
            <p className="max-w-[52ch] text-lg leading-relaxed text-black/70">
              We build the CRM around the way your agency sells. It moves each enquiry forward and takes care of the small jobs in between.
            </p>
          </div>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {board.map((b, i) => (
              <li key={b.stage} className="flex flex-col rounded-[22px] bg-[#d9e3df] p-4">
                <h3 className="px-3 pb-5 pt-3 text-xl font-semibold leading-tight">{b.stage}</h3>
                <div aria-hidden="true" className="rounded-2xl bg-white p-5 shadow-[0_14px_30px_-22px_rgba(6,26,26,0.6)]">
                  <span className="block h-1.5 rounded-full bg-black/10"><span className="block h-full rounded-full bg-[#0d7a76]" style={{ width: `${(i + 1) * 25}%` }} /></span>
                  <span className="mt-4 block text-base font-medium leading-snug">{b.card}</span>
                </div>
                <p className="px-3 pb-3 pt-5 text-base leading-relaxed text-black/75"><span className="font-semibold text-[#0b5f5c]">Automatic: </span>{b.auto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Marketing */}
      <section className="bg-[#061a1a] text-white">
        <div className={`${wrap} grid gap-10 lg:grid-cols-3 lg:gap-16`}>
          <h2 className={`${h2} lg:col-span-3 lg:max-w-[20ch]`}>Found by buyers, trusted by sellers</h2>
          {[
            { title: "Local search", text: "We build area pages with a clean structure, so people can find you when they search for homes nearby." },
            { title: "Better photos, faster", text: "We resize images for each screen, so a gallery stays sharp and still opens quickly." },
            { title: "Clear numbers", text: "We show you which listings and channels bring real enquiries, so you know where to spend." },
          ].map((m) => (
            <article key={m.title}>
              <h3 className={`${h3} text-accent`}>{m.title}</h3>
              <p className="mt-3 text-lg leading-relaxed text-white/75">{m.text}</p>
            </article>
          ))}
        </div>
      </section>

      <Work industry={industry} />
    </>
  );
}
