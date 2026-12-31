import { projects } from "../../lib/projects";
import CareerForm from "../CareerForm";
import Faq from "../Faq";
import { Journey, Offers, PageHero, SideList } from "../PageSections";
import { darkBg, h2 } from "../service/styles";
import { h3, wrap } from "../industries/parts";
import { Buttons, Photo } from "./parts";

/* Careers: what it is like here, the teams, how to join, and the form. */

const facts = [
  { value: "4 teams", label: "Engineering, design, marketing, projects" },
  { value: String(projects.length), label: "Projects in our portfolio" },
  { value: "Remote", label: "Friendly way of working" },
  { value: "Karachi", label: "Where the team is based" },
];

const strip = [
  { name: "about-office", alt: "Developers at their desks in a bright office", position: "" },
  { name: "careers-planning", alt: "Team sketching ideas on paper", position: "" },
  { name: "careers-walk", alt: "Three colleagues walking and laughing", position: "object-[45%_50%]" },
];

const reasons = [
  { title: "Remote-friendly", text: "Good work matters more than the chair you do it from." },
  { title: "Room to learn", text: "A learning and growth budget, and teammates who share what they know." },
  { title: "Modern tools", text: "Next.js, React Native, Figma and AI tools, used on real projects." },
  { title: "Friendly team", text: "Clear communication, honest feedback and no fear of questions." },
];

const teams = [
  { title: "Engineering", text: "People who care about how it runs.", items: ["Frontend and backend", "Mobile apps", "DevOps"] },
  { title: "Design", text: "Designers who sweat the details.", items: ["UI/UX design", "Product design", "Brand and graphics"] },
  { title: "Marketing", text: "Specialists who bring people in.", items: ["SEO and content", "Paid ads", "Social media"] },
  { title: "Project management", text: "Organised people who keep clients on track.", items: ["Planning and scope", "Client communication", "Sprints and demos"] },
];

const joining = [
  { title: "Send your CV", text: "Use the form below. Add links to work you are proud of." },
  { title: "We talk", text: "A relaxed call about you, your work and what you want to do next." },
  { title: "Show your skills", text: "We go through your past work or a small task together." },
  { title: "Start", text: "You meet the team and begin with a real project and someone to ask." },
];

const apply = [
  { title: "Your CV", text: "One or two pages are enough." },
  { title: "Work you are proud of", text: "A portfolio, a GitHub profile or links to live projects." },
  { title: "A few lines about you", text: "What you like to work on, and what you want to learn next." },
];

const faqs = [
  { q: "Can I apply when no role is listed?", a: "Yes. Send your CV anyway. When something fits, we get in touch." },
  { q: "Can I work remotely?", a: "We are remote-friendly. Tell us in your message how you prefer to work." },
  { q: "Which file types can I send?", a: "PDF or Word, up to 4 MB. You can also add a link to your portfolio, GitHub or LinkedIn." },
];

export default function Careers() {
  return (
    <>
      <PageHero
        title="Build your career with Tribicx"
        text="Join a team of designers, developers and marketers who love building products that matter."
        photo="company/careers-developer"
        alt="Developer working on code at two monitors"
        position="object-[80%_50%]"
        facts={facts}
      >
        <Buttons className="rise rise-3 mt-9" actions={[{ label: "Send Your CV", href: "#apply" }]} />
      </PageHero>
      <SideList heading="A place to do your best work" text="We are a small team, so your work is seen and your opinion counts. This is what you can expect from us." items={reasons} />
      <Offers heading="Teams we hire for" items={teams} />
      <Journey heading="How you join us" text="No puzzles and no trick questions. We want to know how you think and what you like to build." photo="company/careers-lounge" imageClass="object-[50%_40%]" items={joining} />

      {/* Photos of the working day */}
      <section className="bg-white text-black">
        <div className="container-x pt-20 lg:pt-28">
          <h2 className={`max-w-[18ch] ${h2}`}>Good people make long days short</h2>
          <div className="mt-12 grid grid-cols-2 gap-4 lg:mt-16 lg:grid-cols-3 lg:gap-5">
            {strip.map((p, i) => (
              <Photo key={p.name} name={p.name} alt={p.alt} sizes="(min-width: 1024px) 33vw, 50vw" className={`h-[240px] rounded-[28px] sm:h-[340px] lg:h-[460px] ${i === 0 ? "max-lg:col-span-2" : ""}`} imageClass={p.position} />
            ))}
          </div>
        </div>
      </section>
      <Faq items={faqs} heading="Career Questions" />

      {/* Apply */}
      <section id="apply" className="scroll-mt-10 text-white" style={{ background: darkBg }}>
        <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20`}>
          <div>
            <h2 className={h2}>No open role today? Write to us anyway</h2>
            <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-white/80">
              We do not have open positions listed right now, but we are always happy to hear from talented people. When something fits, we get in touch.
            </p>
            <h3 className={`mt-12 ${h3}`}>What to send</h3>
            <ol className="mt-5">
              {apply.map((a) => (
                <li key={a.title} className="border-t border-white/20 py-5">
                  <p className="text-lg font-semibold">{a.title}</p>
                  <p className="mt-1 text-lg text-white/75">{a.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <CareerForm />
        </div>
      </section>
    </>
  );
}
