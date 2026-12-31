import { h2 } from "../service/styles";
import { Backdrop, backdropPad, wrap } from "./parts";

/* Education: a school week on the platform. */

const week = [
  { day: "Monday", title: "Start a lesson", text: "Short videos and readings, split into parts that fit a busy day.", tone: "bg-[#0d7a76] text-white!" },
  { day: "Tuesday", title: "Practise", text: "Quizzes with instant answers and a hint when someone is stuck.", tone: "bg-white" },
  { day: "Wednesday", title: "Ask", text: "Questions to a teacher, the class or an AI tutor.", tone: "bg-[#ffe3a8]" },
  { day: "Thursday", title: "Meet live", text: "Live classes with a recording for those who missed it.", tone: "bg-white" },
  { day: "Friday", title: "See progress", text: "Scores, streaks and certificates that show how far they have come.", tone: "bg-[#8fd6d1]" },
];

export default function Education() {
  return (
    <section className="relative isolate bg-[#061a1a] text-white">
      <Backdrop name="industries/education/week" imageClass="object-[50%_75%]" />
      <div className={`${wrap} ${backdropPad}`}>
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
          <h2 className={h2}>A week on your platform</h2>
          <p className="max-w-[52ch] text-lg leading-relaxed text-white/80">
            Good courses build a habit. Before we choose features, we plan what a student will do from one day to the next.
          </p>
        </div>
        <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5">
          {week.map((d) => (
            <li key={d.day} className={`flex flex-col rounded-[20px] p-7 text-black sm:last:col-span-2 lg:min-h-[340px] lg:last:col-span-1 ${d.tone}`}>
              <p className="text-base font-medium opacity-80">{d.day}</p>
              <h3 className="mt-8 text-[26px] font-semibold leading-tight tracking-[-0.02em] lg:mt-auto">{d.title}</h3>
              <p className="mt-3 text-base leading-relaxed opacity-85">{d.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
