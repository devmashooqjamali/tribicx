import { ClipboardList, FolderCheck, MonitorPlay, MousePointerClick, ScrollText, Smartphone } from "lucide-react";
import { findPage } from "../../lib/sitePages";
import Faq from "../Faq";
import { IconGrid, Journey, NumberedSteps, Offers, PageHero, ShowcaseSection, SideList } from "../PageSections";
import { Buttons, contact, meeting } from "./parts";

/* Process: how a project runs, with the shared board drawn in the middle. The questions are in sitePages.ts. */

const facts = [
  { value: "6 stages", label: "From first call to growth" },
  { value: "2 weeks", label: "Between working demos" },
  { value: "1 contact", label: "A project manager who knows it all" },
  { value: "100%", label: "Of the code and designs are yours" },
];

const problems = [
  { title: "The price keeps growing", text: "We write down every feature, screen and limit before work begins. New ideas get their own estimate, and you decide." },
  { title: "Nobody knows how far the work is", text: "You follow a shared board and open a working demo every two weeks." },
  { title: "The result is not what you meant", text: "You click through a prototype and approve it before we write code, while changes are still cheap." },
];

const stages = [
  { title: "Discovery", text: "Workshops about your goals, users and success measures." },
  { title: "Planning", text: "Scope, roadmap, estimate and technology, agreed in writing." },
  { title: "Design", text: "Wireframes and prototypes you approve before the build." },
  { title: "Development", text: "Two-week sprints with code reviews and demos." },
  { title: "QA and launch", text: "Manual and automated tests, then a calm release." },
  { title: "Growth", text: "Monitoring, fixes and new features as you grow." },
];

const receive = [
  { icon: ScrollText, title: "A written scope", text: "The features, screens and limits of the first version, in plain language." },
  { icon: MousePointerClick, title: "A clickable prototype", text: "The main journeys of your product, ready to test with real users." },
  { icon: MonitorPlay, title: "A demo every sprint", text: "The product itself on a private link, every two weeks." },
  { icon: ClipboardList, title: "A shared board", text: "Every task, its status and who is working on it." },
  { icon: Smartphone, title: "Tested releases", text: "Checked on phones, tablets and desktop browsers before going live." },
  { icon: FolderCheck, title: "A complete handover", text: "Source code, design files, accounts and documentation in your name." },
];

const ways = [
  { title: "Fixed cost project", text: "One price for a clear scope.", items: ["Price agreed up front", "Pay by milestone", "Free bug fixes after launch"], href: "/process/fixed-cost-project" },
  { title: "Talent on demand", text: "Our people inside your team.", items: ["Developers, designers and QA", "Monthly rolling contract", "Scale up or down"], href: "/process/talent-on-demand" },
  { title: "Product engineering", text: "One team for the whole product.", items: ["Strategy and roadmap", "Design and development", "Growth after launch"], href: "/process/product-engineering" },
  { title: "White-label delivery", text: "Our work under your agency's name.", items: ["NDA from the start", "Partner pricing", "Your branding on everything"], href: "/company/white-label-partnership" },
];

const needs = [
  { title: "A short description", text: "What the idea is, who it is for and what it should achieve. A page or a call is enough." },
  { title: "One person who decides", text: "Someone who can answer questions and approve the scope, the design and each demo." },
  { title: "Honest feedback", text: "Try the demo every two weeks and tell us what feels wrong, even if it is small." },
  { title: "Access and content", text: "Logins, texts and pictures you already have. We list what is missing early." },
];

type Task = { title: string; tag: string; who: string; done?: number };
const board: { name: string; tasks: Task[] }[] = [
  { name: "To do", tasks: [{ title: "Email reminders", tag: "Backend", who: "HK" }, { title: "Empty states", tag: "Design", who: "SA" }, { title: "Export to PDF", tag: "Backend", who: "HK" }] },
  { name: "In progress", tasks: [{ title: "Payment page", tag: "Frontend", who: "MR", done: 70 }, { title: "Search filters", tag: "Frontend", who: "AN", done: 40 }] },
  { name: "Testing", tasks: [{ title: "Sign-up on phones", tag: "QA", who: "ZB", done: 90 }, { title: "User roles", tag: "Backend", who: "HK", done: 85 }] },
  { name: "Ready for demo", tasks: [{ title: "Booking calendar", tag: "Frontend", who: "MR", done: 100 }, { title: "Admin panel", tag: "Backend", who: "HK", done: 100 }, { title: "Home page", tag: "Design", who: "SA", done: 100 }] },
];

/** Drawn example of the board a client can follow */
function Board() {
  return (
    <figure data-reveal className="mt-12 lg:mt-16">
      <div role="img" aria-label="Example project board with tasks to do, in progress, in testing and ready for the demo" className="w-[900px] overflow-hidden rounded-[20px] bg-[#f1f6f5] text-[#071918] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55)] lg:w-full">
        <div className="flex items-center justify-between border-b border-[#dbe6e4] bg-white px-7 py-5">
          <span className="text-xl font-semibold lg:text-2xl">Sprint 4</span>
          <span className="rounded-full bg-[#0d7a76] px-5 py-2.5 text-base font-medium text-white">Next demo: Friday, 3 pm</span>
        </div>
        <div className="grid grid-cols-4 gap-4 p-5 lg:gap-5 lg:p-7">
          {board.map((c, i) => (
            <div key={c.name}>
              <p className="flex justify-between text-base font-semibold lg:text-lg">{c.name}<span className="text-[#546866]">{c.tasks.length}</span></p>
              <div className="mt-4 grid gap-3">
                {c.tasks.map((task) => (
                  <div key={task.title} className="rounded-2xl border border-[#dbe6e4] bg-white p-4">
                    <span className={`inline-block rounded-md px-2.5 py-1 text-sm font-medium ${i === 3 ? "bg-[#0d7a76] text-white" : "bg-[#d3ebe8] text-[#0b5f5c]"}`}>{task.tag}</span>
                    <p className="mt-3 text-base font-semibold leading-snug lg:text-lg">{task.title}</p>
                    <div className="mt-4 flex items-center gap-3">
                      <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#dbe6e4]"><span className="block h-full rounded-full bg-[#0d7a76]" style={{ width: `${task.done ?? 0}%` }} /></span>
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-[#071918] text-xs font-semibold text-white">{task.who}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <figcaption className="mt-5 text-base text-white/70">Example of a project board.</figcaption>
    </figure>
  );
}

const faqs = findPage("process", "overview")!.blocks.flatMap((b) => (b.type === "faqs" ? b.items : []));

export default function Process() {
  return (
    <>
      <PageHero
        title="A clear path from idea to launch"
        text="You know what we are building, what it costs and what comes next, from the first call to the day people use it."
        photo="company/process-board"
        alt="Two colleagues planning a project with sticky notes on a wall"
        position="max-lg:h-[440px]! object-[60%_50%]"
        facts={facts}
      >
        <Buttons className="rise rise-3 mt-9" actions={[{ label: "Start Your Project", href: contact }, meeting]} />
      </PageHero>
      <SideList heading="No surprises, just progress" text="Most software projects go wrong for the same few reasons. Our process is built to remove them, one by one." items={problems} />
      <ShowcaseSection
        heading="See the work while it happens"
        text="Every project has a board you can open at any time. You see what is planned, what is being built and what you can try at the next demo."
        points={["One board for your team and ours", "Your feedback goes straight onto the board", "Finished means tested, not only written"]}
      >
        <Board />
      </ShowcaseSection>
      <Offers heading="Choose how you want to work with us" items={ways} />
      <Journey heading="Six stages of every project" text="Small projects move through them in weeks, large ones repeat them for every release. The order stays the same." photo="company/process-tasks" imageClass="object-[50%_30%]" items={stages} />
      <NumberedSteps heading="What we need from you" items={needs} />
      <IconGrid heading="What you receive along the way" text="Each stage ends with something you can open, read or click, so you never have to take our word for it." photo="company/process-desks" items={receive} />
      <Faq items={faqs} heading="Process Questions" />
    </>
  );
}
