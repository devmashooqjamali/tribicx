import { h2 } from "../service/styles";
import { Backdrop, h3, wrap } from "./parts";

/* Travel: what the software does before, during and after a stay, under the wing of a plane. */

const stay = [
  { when: "Before the trip", steps: [["Compare and book", "Guests see real rooms, real dates and the full price, then pay on your website."], ["Confirmation", "Everything they need arrives by email and in the app."]] },
  { when: "During the stay", steps: [["Mobile check-in", "Documents and arrival time are ready before the guest reaches the desk."], ["Requests", "Each request goes to the right team, and staff see what is still open."]] },
  { when: "After they leave", steps: [["Review request", "A short thank-you message is sent at the right moment."], ["The next visit", "Past stays help you make an offer that fits the guest."]] },
];

export default function Travel() {
  return (
    <section className="relative isolate overflow-hidden bg-[#042524] text-white">
      <Backdrop name="industries/travel-plane" imageClass="object-[50%_52%]" shade="bg-[#042524]/25" />
      <div className={`${wrap} pt-72! lg:pt-[420px]!`}>
        <h2 className={`max-w-[22ch] ${h2}`}>One system for the whole stay</h2>
        <div className="mt-12 lg:mt-16">
          {stay.map((s) => (
            <div key={s.when} className="grid gap-6 border-t border-white/35 py-9 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-11">
              <h3 className="text-[28px] font-semibold leading-tight tracking-[-0.02em] lg:text-[36px]">{s.when}</h3>
              <ul className="grid gap-8 sm:grid-cols-2 lg:gap-12">
                {s.steps.map(([title, text]) => (
                  <li key={title}>
                    <h4 className={h3}>{title}</h4>
                    <p className="mt-2 max-w-[40ch] text-lg leading-relaxed text-white/95">{text}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
