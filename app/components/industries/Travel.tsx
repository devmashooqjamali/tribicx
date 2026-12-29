import type { Industry } from "../../lib/industries";
import Navbar from "../Navbar";
import { h2 } from "../service/styles";
import { Actions, h1, Photo, Work, wrap } from "./parts";

/* Travel: the view from the window. Features are boarding passes, and the stay is told in three large photos. */

const passes = [
  { from: "Search", to: "Booked", title: "Booking engines", text: "Dates, rooms, extras and payment in one short flow on your own website.", seat: "Direct bookings" },
  { from: "Arrive", to: "Relax", title: "Guest apps", text: "Check-in, room requests, local tips and messages to the front desk.", seat: "Less waiting" },
  { from: "Dream", to: "Decide", title: "Travel websites", text: "Destinations and tours with large photos, clear prices and several languages.", seat: "More trust" },
  { from: "Ask", to: "Answered", title: "AI concierge", text: "Quick answers day and night, with a member of staff ready to take over.", seat: "Always open" },
];

const stay = [
  { photo: "travel-pool", title: "Before the trip", text: "Guests compare rooms, add extras and pay with confidence. A confirmation with everything they need follows right away." },
  { photo: "travel-room", title: "During the stay", text: "Requests go to the right team, and staff see what is open and what is done on one simple board." },
  { photo: "travel-evening", title: "After they leave", text: "A thank-you message, a review request and an offer for the next visit, sent at the right moment." },
];

export default function Travel({ industry }: { industry: Industry }) {
  return (
    <>
      <section data-no-reveal className="relative isolate flex min-h-[680px] flex-col overflow-hidden bg-[#1a2430] text-white lg:min-h-[860px]">
        <Photo name="travel-sky" sizes="100vw" preload className="absolute! inset-0 -z-10" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0a1420]/80 via-[#0a1420]/45 to-[#0a1420]/65" />
        <Navbar theme="transparent" />
        <div className="container-x my-auto py-16 text-center">
          <h1 className={`rise mx-auto max-w-[15ch] ${h1} xl:text-[92px]`}>The trip starts on your website</h1>
          <p className="rise rise-2 mx-auto mt-7 max-w-[50ch] text-lg leading-relaxed text-white/90">
            Booking engines, guest apps and websites for hotels, tour operators and travel brands.
          </p>
          <Actions className="mt-10 justify-center" />
        </div>
      </section>

      {/* Boarding passes */}
      <section className="bg-[#eaf1f4] text-black">
        <div className={wrap}>
          <h2 className={`max-w-[20ch] ${h2}`}>Four ways to a better journey</h2>
          <ul className="mt-12 grid gap-5 lg:mt-16 xl:grid-cols-2">
            {passes.map((p) => (
              <li key={p.title} className="relative grid rounded-[24px] bg-white sm:grid-cols-[1fr_190px]">
                <div className="p-8 lg:p-9">
                  <h3 className="text-[28px] font-semibold leading-tight tracking-[-0.02em]">{p.title}</h3>
                  <p className="mt-3 max-w-[42ch] text-lg leading-relaxed text-black/70">{p.text}</p>
                  <p className="mt-7 text-lg font-semibold text-[#0d7a76]">{p.seat}</p>
                </div>
                {/* The stub, behind the tear line */}
                <div aria-hidden="true" className="relative flex items-center justify-between gap-4 border-t-2 border-dashed border-black/20 px-8 py-6 sm:flex-col sm:justify-center sm:gap-3 sm:border-l-2 sm:border-t-0 sm:px-4">
                  <span className="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-[#eaf1f4]" />
                  <span className="absolute -right-3 -top-3 h-6 w-6 rounded-full bg-[#eaf1f4] sm:-left-3 sm:right-auto sm:-bottom-3 sm:top-auto" />
                  <span className="text-xl font-semibold">{p.from}</span>
                  <span className="h-0.5 flex-1 bg-[#0d7a76] sm:h-12 sm:w-0.5 sm:flex-none" />
                  <span className="text-xl font-semibold">{p.to}</span>
                </div>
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
      <section className="bg-[#123240] text-white">
        <div className={`${wrap} text-center`}>
          <h2 className={`mx-auto max-w-[22ch] ${h2}`}>Rooms, rates and payments that always agree</h2>
          <p className="mx-auto mt-7 max-w-[62ch] text-lg leading-relaxed text-white/85 lg:text-[22px] lg:leading-[1.55]">
            We connect your website with your property system, channel manager and payment provider. A room sold in one place is closed everywhere else, and your team stops copying bookings by hand.
          </p>
        </div>
      </section>

      <Work industry={industry} layout="feature" />
    </>
  );
}
