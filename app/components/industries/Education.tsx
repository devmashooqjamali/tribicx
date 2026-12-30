import type { Industry } from "../../lib/industries";
import Navbar from "../Navbar";
import { h2 } from "../service/styles";
import Contribution from "./Contribution";
import { Actions, h1, h3, Photo, wrap } from "./parts";

/* Education: warm and open. A wide classroom photo, a school week as a timetable, and one platform seen by three people. */

const week = [
  { day: "Monday", title: "Start a lesson", text: "Short videos and readings, split into parts that fit a busy day.", tone: "bg-[#0d7a76] text-white" },
  { day: "Tuesday", title: "Practise", text: "Quizzes with instant answers and a hint when someone is stuck.", tone: "bg-white" },
  { day: "Wednesday", title: "Ask", text: "Questions to a teacher, the class or an AI tutor.", tone: "bg-[#ffe3a8]" },
  { day: "Thursday", title: "Meet live", text: "Live classes with a recording for those who missed it.", tone: "bg-white" },
  { day: "Friday", title: "See progress", text: "Scores, streaks and certificates that show how far they have come.", tone: "bg-[#061a1a] text-white" },
];

const views = [
  { who: "Students", line: "Know what to do next", items: ["Lessons that continue where they stopped", "Reminders at the right time", "Offline access in the mobile app"] },
  { who: "Teachers", line: "Spend less time on admin", items: ["An editor for lessons, quizzes and videos", "Marking and feedback in one place", "A clear view of who needs help"] },
  { who: "Schools and founders", line: "See the whole picture", items: ["Courses, payments and enrolments", "Roles for staff, teachers and parents", "Reports on progress and completion"] },
];

export default function Education({ industry }: { industry: Industry }) {
  return (
    <>
      <section data-no-reveal className="bg-[#fff6e2] text-black [&>header]:bg-transparent">
        <Navbar theme="light" />
        <div className="container-x pt-8 text-center lg:pt-12">
          <h1 className={`rise mx-auto max-w-[17ch] ${h1}`}>Learning platforms students come back to</h1>
          <p className="rise rise-2 mx-auto mt-7 max-w-[54ch] text-lg leading-relaxed text-black/70">
            Tribicx designs and builds course apps, learning platforms and student portals that are clear for students and light work for teachers.
          </p>
          <Actions light className="mt-10 justify-center" />
        </div>
        <div className="container-x mt-14 lg:mt-20">
          <Photo
            name="education-classroom"
            alt="Teacher answering a question in class"
            sizes="100vw"
            preload
            className="rise rise-4 h-[300px] rounded-t-[32px] sm:h-[420px] lg:h-[560px] lg:rounded-t-[48px]"
            imageClass="object-[50%_40%]"
          />
        </div>
      </section>

      <Contribution industry={industry} layout="rows" />

      {/* A week */}
      <section className="bg-[#eef5f4] text-black">
        <div className={wrap}>
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
            <h2 className={h2}>A week on your platform</h2>
            <p className="max-w-[52ch] text-lg leading-relaxed text-black/70">
              Good courses build a habit. Before we choose features, we plan what a student will do from one day to the next.
            </p>
          </div>
          <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5">
            {week.map((d) => (
              <li key={d.day} className={`flex flex-col rounded-[20px] p-7 sm:last:col-span-2 lg:min-h-[340px] lg:last:col-span-1 ${d.tone}`}>
                <p className="text-base font-medium opacity-80">{d.day}</p>
                <h3 className="mt-8 text-[26px] font-semibold leading-tight tracking-[-0.02em] lg:mt-auto">{d.title}</h3>
                <p className="mt-3 text-base leading-relaxed opacity-85">{d.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Three views */}
      <section className="bg-white text-black">
        <div className={wrap}>
          <h2 className={`max-w-[20ch] ${h2}`}>One platform, three points of view</h2>
          <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
            <Photo name="education-online" alt="Student in a video lesson at a desk" sizes="(min-width: 1024px) 45vw, 100vw" className="min-h-[320px] rounded-[28px] lg:sticky lg:top-10 lg:h-[600px]" />
            <div>
              {views.map((v) => (
                <article key={v.who} className="border-t border-black/12 py-9 first:border-t-0 first:pt-0 last:pb-0">
                  <h3 className="text-[28px] font-semibold leading-tight tracking-[-0.02em] lg:text-[36px]">{v.who}</h3>
                  <p className="mt-2 text-lg font-medium text-[#0d7a76]">{v.line}</p>
                  <ul className="mt-5 list-disc space-y-2 pl-5 text-lg leading-relaxed text-black/75 marker:text-[#0d7a76]">
                    {v.items.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI */}
      <section className="bg-[#0d7a76] text-white">
        <div className={`${wrap} grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-20`}>
          <h2 className={h2}>An AI tutor that explains, and a teacher who decides</h2>
          <div>
            <h3 className={h3}>Help at any hour</h3>
            <p className="mt-3 text-lg leading-relaxed text-white/90">
              We build assistants that explain a topic again, suggest the next lesson and answer from your own course material. Grades and difficult questions stay with your teachers.
            </p>
          </div>
          <Photo name="education-lesson" alt="Online lesson on a screen, with notes on the desk" sizes="100vw" className="aspect-[4/3] rounded-[28px] sm:aspect-[21/9] lg:col-span-2 lg:mt-8" imageClass="object-[50%_8%]" />
        </div>
      </section>
    </>
  );
}
