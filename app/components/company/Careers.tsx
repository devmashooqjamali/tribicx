import { Compass, Laptop, MessagesSquare, Sprout } from "lucide-react";
import Navbar from "../Navbar";
import { h2 } from "../service/styles";
import { h3, wrap } from "../industries/parts";
import { Buttons, contact, Photo } from "./parts";

/* Careers: people first. A row of tall photos under the title, the teams as large lines, and a warm invitation. */

const strip = [
  { name: "careers-lounge", alt: "Two people talking in a relaxed office", position: "object-[30%_50%]", size: "h-[220px] sm:h-[300px] lg:h-[400px]" },
  { name: "careers-developer", alt: "Developer working on code", position: "object-[90%_50%]", size: "h-[260px] sm:h-[360px] lg:h-[500px]" },
  { name: "careers-planning", alt: "Team sketching ideas on paper", position: "", size: "h-[220px] sm:h-[320px] lg:h-[440px]" },
  { name: "careers-walk", alt: "Three colleagues walking and laughing", position: "object-[45%_50%]", size: "h-[260px] sm:h-[380px] lg:h-[540px]" },
];

const reasons = [
  { icon: Laptop, title: "Remote-friendly", text: "Good work matters more than the chair you do it from." },
  { icon: Sprout, title: "Room to learn", text: "A learning and growth budget, and teammates who share what they know." },
  { icon: Compass, title: "Modern tools", text: "Next.js, React Native, Figma and AI tools, used on real projects." },
  { icon: MessagesSquare, title: "Friendly team", text: "Clear communication, honest feedback and no fear of questions." },
];

const teams = [
  { name: "Engineering", text: "Frontend, backend, mobile and DevOps engineers who care about how it runs." },
  { name: "Design", text: "UI/UX and product designers who sweat the details." },
  { name: "Marketing", text: "SEO, ads, content and social media specialists." },
  { name: "Project Management", text: "Organised people who keep projects and clients on track." },
];

const apply = [
  { title: "Your CV", text: "One or two pages are enough." },
  { title: "Work you are proud of", text: "A portfolio, a GitHub profile or links to live projects." },
  { title: "A few lines about you", text: "What you like to work on, and what you want to learn next." },
];

export default function Careers() {
  return (
    <>
      <section data-no-reveal className="overflow-hidden bg-[#ffe9dd] text-black [&>header]:bg-transparent">
        <Navbar theme="light" />
        <div className="container-x pt-8 text-center lg:pt-14">
          <h1 className="rise mx-auto max-w-[14ch] text-balance text-[44px] font-semibold leading-none tracking-[-0.045em] sm:text-[68px] lg:text-[92px]">Build your career with Tribicx</h1>
          <p className="rise rise-2 mx-auto mt-7 max-w-[52ch] text-lg leading-relaxed text-black/75">
            Join a team of designers, developers and marketers who love building products that matter.
          </p>
          <Buttons light className="rise rise-3 mt-9 justify-center" actions={[{ label: "Send Your CV", href: contact }]} />
        </div>
        <div className="rise rise-4 mt-12 grid grid-cols-2 items-end gap-3 px-3 lg:mt-6 lg:grid-cols-4 lg:gap-5 lg:px-5">
          {strip.map((p, i) => (
            <Photo key={p.name} name={p.name} alt={p.alt} preload={i < 2} sizes="(min-width: 1024px) 25vw, 50vw" className={`rounded-t-[24px] lg:rounded-t-[36px] ${i > 1 ? "max-lg:rounded-b-none" : "max-lg:rounded-b-[24px]"} ${p.size}`} imageClass={p.position} />
          ))}
        </div>
      </section>

      {/* Reasons */}
      <section className="bg-white text-black">
        <div className={wrap}>
          <h2 className={`max-w-[18ch] ${h2}`}>A place to do your best work</h2>
          <ul className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
            {reasons.map((r) => (
              <li key={r.title}>
                <span className="grid h-20 w-20 place-items-center rounded-full bg-[#ffe9dd] text-[#a83c10]"><r.icon size={32} strokeWidth={1.6} aria-hidden="true" /></span>
                <h3 className={`mt-7 ${h3}`}>{r.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-black/70">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Teams */}
      <section className="bg-[#2a120a] text-white">
        <div className={wrap}>
          <h2 className="text-xl font-medium text-[#ffb596] lg:text-2xl">Teams we hire for</h2>
          <ul className="mt-8 lg:mt-12">
            {teams.map((t) => (
              <li key={t.name} className="group grid gap-3 border-t border-white/20 py-8 last:border-b lg:grid-cols-[1.6fr_1fr] lg:items-center lg:gap-16 lg:py-10">
                <h3 className="text-[36px] font-semibold leading-none tracking-[-0.04em] transition-colors duration-300 group-hover:text-[#ffb596] sm:text-[52px] lg:text-[76px]">{t.name}</h3>
                <p className="max-w-[40ch] text-lg leading-relaxed text-white/80">{t.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Apply */}
      <section id="apply" className="bg-white text-black">
        <div className={wrap}>
          <div className="grid gap-12 rounded-[32px] bg-[#ff8a5c] p-8 sm:p-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:p-20">
            <div>
              <h2 className={h2}>No open role today? Write to us anyway</h2>
              <p className="mt-6 max-w-[46ch] text-lg leading-relaxed">
                We do not have open positions listed right now, but we are always happy to hear from talented people. When something fits, we get in touch.
              </p>
              <Buttons light className="mt-9 [&>a]:bg-none [&>a]:bg-[#041111]" actions={[{ label: "Send Your CV", href: contact }]} />
            </div>
            <div>
              <h3 className={h3}>What to send</h3>
              <ol className="mt-5">
                {apply.map((a) => (
                  <li key={a.title} className="border-t border-black/30 py-5">
                    <p className="text-lg font-semibold">{a.title}</p>
                    <p className="mt-1 text-lg">{a.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
