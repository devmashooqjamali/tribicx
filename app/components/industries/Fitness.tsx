import { h2 } from "../service/styles";
import { h3, wrap } from "./parts";

/* Fitness: what keeps people training for 90 days. */

const loop = [
  { day: "Day 1", title: "A quick win", text: "A short set-up and a first workout within minutes." },
  { day: "Day 7", title: "A first streak", text: "Reminders and small rewards that make the week feel complete." },
  { day: "Day 30", title: "Visible progress", text: "Charts that show how far they have come." },
  { day: "Day 90", title: "A community", text: "Challenges, groups and coaches that make it hard to leave." },
];

export default function Fitness() {
  return (
    <section className="bg-accent text-[#041111]">
      <div className={wrap}>
        <h2 className={`max-w-[18ch] ${h2}`}>Designed for day&nbsp;90, not only day&nbsp;one</h2>
        <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-8">
          {loop.map((l) => (
            <li key={l.day} className="border-t-4 border-[#041111] pt-6">
              <p className="text-[44px] font-semibold leading-none tracking-[-0.04em] lg:text-[56px]">{l.day}</p>
              <h3 className={`mt-6 ${h3}`}>{l.title}</h3>
              <p className="mt-2 text-lg leading-relaxed text-[#041111]/85">{l.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
