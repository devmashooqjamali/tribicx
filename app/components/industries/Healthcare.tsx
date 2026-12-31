import { h2 } from "../service/styles";
import { Backdrop, backdropPad, h3, wrap } from "./parts";

/* Healthcare: the visit of a patient, from search to follow-up. */

const journey = [
  { title: "Find", text: "Patients search by need, doctor or location and see real opening times." },
  { title: "Book", text: "A few taps to choose a time, on a phone or on the website." },
  { title: "Prepare", text: "Forms, documents and reminders arrive before the visit, not in the waiting room." },
  { title: "Visit", text: "In person or by video, with the details already in front of the clinician." },
  { title: "Follow up", text: "Results, notes and the next appointment stay in one secure place." },
];

export default function Healthcare() {
  return (
    <section className="relative isolate bg-[#061a1a] text-white">
      <Backdrop name="industries/healthcare/workflow" imageClass="object-[50%_25%]" />
      <div className={`${wrap} ${backdropPad}`}>
        <h2 className={`max-w-[18ch] ${h2}`}>One smooth path from search to follow-up</h2>
        <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-white/80">
          Patients give up when a step is confusing. We map the whole visit with you first, then design every screen as part of the same path.
        </p>
        <ol className="mt-12 grid gap-0 lg:mt-20 lg:grid-cols-5">
          {journey.map((s, i) => (
            <li key={s.title} className="relative border-l-2 border-accent/35 pb-10 pl-8 last:pb-0 lg:border-l-0 lg:border-t-2 lg:pb-0 lg:pl-0 lg:pr-8 lg:pt-9">
              <span
                aria-hidden="true"
                className={`absolute -left-[11px] top-0 h-5 w-5 rounded-full border-[5px] border-[#061a1a] lg:-top-[11px] lg:left-0 ${i === journey.length - 1 ? "bg-white" : "bg-accent"}`}
              />
              <h3 className={h3}>{s.title}</h3>
              <p className="mt-3 max-w-[40ch] text-base leading-relaxed text-white/75">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
