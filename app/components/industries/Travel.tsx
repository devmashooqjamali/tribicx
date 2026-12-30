import type { Industry } from "../../lib/industries";
import Navbar from "../Navbar";
import { h2 } from "../service/styles";
import Contribution from "./Contribution";
import { Actions, h1, h3, Photo, wrap } from "./parts";
import { BookingTablet } from "./Tablets";

/* Travel: a traveler with a phone, how we work, what we build, the stay in photos, and a booking calendar on a tablet. */

const approach = [
  { title: "Start with the booking", text: "We map the shortest path from first search to paid booking, then design around it." },
  { title: "Show it before we build", text: "You click through search, rooms and checkout as a prototype before development begins." },
  { title: "Connect what you have", text: "Your property system, channel manager and payment provider stay. We make them work together." },
  { title: "Be ready for the season", text: "We test speed and payments under load, so the busy weeks are only busy for the right reasons." },
];

const builds = [
  { title: "Booking engines", text: "Direct bookings on your own website, in your own brand.", items: ["Dates, rooms and extras", "Rates and offers", "Secure payment"] },
  { title: "Travel apps", text: "The whole trip in the pocket of your guest.", items: ["Saved trips and documents", "Status alerts", "iOS and Android"] },
  { title: "Tour software", text: "One system for operators who run groups and departures.", items: ["Packages and dates", "Group lists", "Guide schedules"] },
  { title: "Agency platforms", text: "Clients, quotes and bookings side by side.", items: ["Client profiles", "Quotes and invoices", "Supplier connections"] },
  { title: "Guest services", text: "Requests that reach the right team.", items: ["Mobile check-in", "Room requests", "Local tips"] },
  { title: "AI concierge", text: "Quick answers, with staff ready to take over.", items: ["Several languages", "Trip suggestions", "Handover to a person"] },
];

const stay = [
  { photo: "travel-pool", title: "Before the trip", text: "Guests compare rooms, add extras and pay with confidence. A confirmation with everything they need follows right away." },
  { photo: "travel-checkin", title: "During the stay", text: "Requests go to the right team, and staff see what is open and what is done on one simple board." },
  { photo: "travel-evening", title: "After they leave", text: "A thank-you message, a review request and an offer for the next visit, sent at the right moment." },
];

export default function Travel({ industry }: { industry: Industry }) {
  return (
    <>
      <section data-no-reveal className="relative isolate flex min-h-[680px] flex-col overflow-hidden bg-[#041111] text-white lg:min-h-[820px]">
        <Photo name="travel-traveler" sizes="100vw" preload className="absolute! inset-0 -z-10" imageClass="object-[72%_50%] lg:object-[50%_30%]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#041111] via-[#041111]/45 to-[#041111]/35 lg:bg-gradient-to-r lg:from-[#041111]/90 lg:via-[#041111]/45 lg:to-transparent" />
        <Navbar theme="transparent" />
        <div className="container-x mt-auto pb-12 pt-80 lg:pb-20 lg:pt-64">
          <h1 className={`rise max-w-[12ch] ${h1}`}>The trip starts on your website</h1>
          <p className="rise rise-2 mt-6 max-w-[44ch] text-lg leading-relaxed text-white/90">
            Tribicx designs and builds booking engines, travel apps and websites for hotels, tour operators and travel brands.
          </p>
          <Actions className="mt-9" />
        </div>
      </section>

      <Contribution industry={industry} layout="cards" />

      {/* Approach */}
      <section className="bg-[#041111] text-white">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.9fr] lg:gap-20`}>
          <h2 className={h2}>How we approach travel software</h2>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {approach.map((a) => (
              <li key={a.title} className="border-t border-white/20 py-8 lg:pb-12">
                <h3 className={h3}>{a.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-white/75">{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What we build */}
      <section className="bg-[#eef3f3] text-black">
        <div className={wrap}>
          <h2 className={`max-w-[20ch] ${h2}`}>What we build for travel and hospitality</h2>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:gap-5 xl:grid-cols-3">
            {builds.map((b) => (
              <li key={b.title} className="rounded-[24px] bg-white p-7 lg:p-9">
                <h3 className="text-[26px] font-semibold leading-tight tracking-[-0.02em]">{b.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-black/70">{b.text}</p>
                <ul className="mt-6 grid gap-3 border-t border-black/12 pt-6 text-lg">
                  {b.items.map((t) => <li key={t} className="flex items-baseline gap-3"><span aria-hidden="true" className="h-2 w-2 shrink-0 -translate-y-0.5 rounded-full bg-[#0d7a76]" />{t}</li>)}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The stay */}
      <section className="bg-white text-black">
        <div className={wrap}>
          <h2 className={`max-w-[22ch] ${h2}`}>With your guests before, during and after</h2>
          <ol className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-3 lg:gap-6">
            {stay.map((s, i) => (
              <li key={s.title} className={["", "lg:mt-20", "lg:mt-40"][i]}>
                <Photo name={s.photo} sizes="(min-width: 1024px) 33vw, 100vw" className="aspect-[4/3] rounded-[28px] lg:aspect-[3/4]" />
                <h3 className="mt-7 text-[28px] font-semibold leading-tight tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-3 max-w-[42ch] text-lg leading-relaxed text-black/70">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Connected */}
      <section className="overflow-hidden bg-[#041111] text-white">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20`}>
          <BookingTablet className="shadow-[0_50px_90px_-30px_rgba(61,250,252,0.35)]" />
          <div>
            <h2 className={h2}>Rooms, rates and payments that always agree</h2>
            <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-white/80">
              We connect your website with your property system, channel manager and payment provider. A room sold in one place is closed everywhere else, and your team stops copying bookings by hand.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
