import { BadgeCheck, EyeOff, FileLock2, KeyRound, Tag, UserRound } from "lucide-react";
import { servicePages } from "../../lib/servicePages";
import Faq from "../Faq";
import { IconGrid, NumberedSteps, Offers, PageHero, ShowcaseSection, SideList } from "../PageSections";
import { Buttons, contact, meeting } from "./parts";

/* White label: what an agency gains, and who does what, side by side. */

const facts = [
  { value: "48 hours", label: "To a partner price and timeline" },
  { value: String(servicePages.length), label: "Services you can offer" },
  { value: "1 contact", label: "A partner manager for your team" },
  { value: "NDA", label: "Signed before you share details" },
];

const problems = [
  { title: "You say no to projects you could win", text: "A client asks for an app or an AI feature and nobody in your team builds them. With us behind you, the answer can be yes." },
  { title: "Hiring takes months, the deadline does not wait", text: "You get designers, developers and testers for the project, and no salaries to carry when it ends." },
  { title: "Freelancers come and go", text: "You work with one team that knows your templates, your clients' projects and the way you like to deliver." },
];

const duties = [
  { you: "Talk to the client", us: "Stay in the background" },
  { you: "Set the price", us: "Give you a partner price" },
  { you: "Approve the plan", us: "Plan, design and build" },
  { you: "Present the result", us: "Deliver it in your branding" },
  { you: "Keep the relationship", us: "Support you after launch" },
];

const services = [
  { title: "Websites", text: "Fast sites your client can edit.", items: ["Custom design", "Next.js or WordPress", "SEO basics"], href: "/services/web-development" },
  { title: "Mobile apps", text: "iOS and Android from one team.", items: ["Flutter or React Native", "Backend and admin", "Store release"], href: "/services/mobile-app-development" },
  { title: "Online stores", text: "Shops that are easy to run.", items: ["Shopify and WooCommerce", "Payments and shipping", "Product import"], href: "/services/ecommerce-development" },
  { title: "AI and automation", text: "Less manual work for your client.", items: ["Chat assistants", "Document handling", "Connected tools"], href: "/services/ai-machine-learning" },
  { title: "CRM and internal systems", text: "One place instead of many sheets.", items: ["Leads and customers", "Roles and reports", "Data migration"], href: "/services/crm-solutions" },
  { title: "Brand and social media", text: "Design work when you are full.", items: ["Logos and brand guides", "Social content", "Short videos"], href: "/services/graphic-design" },
];

const promises = [
  { icon: FileLock2, title: "NDA first", text: "We sign it before you share any client details." },
  { icon: EyeOff, title: "We stay invisible", text: "We never contact your clients directly, unless you ask us to join a call." },
  { icon: BadgeCheck, title: "Your branding", text: "Your name and your templates are on every deliverable." },
  { icon: UserRound, title: "One partner manager", text: "The same person answers your questions on every project." },
  { icon: Tag, title: "Partner pricing", text: "You know our price first, then you set your own." },
  { icon: KeyRound, title: "Full ownership", text: "Once paid for, code, designs and assets go to you." },
];

const steps = [
  { title: "Share the brief", text: "Send us the project requirements and your deadline." },
  { title: "Get a quote", text: "We reply with a partner price and timeline within 48 hours." },
  { title: "We build", text: "Our team delivers, with regular updates to you only." },
  { title: "You deliver", text: "Hand over the finished work under your own brand." },
];

const faqs = [
  { q: "Will our client know that you built it?", a: "No. We work behind your brand, use your templates and speak only with your team, unless you ask us to join a call." },
  { q: "Who owns the finished work?", a: "Once the project is paid for, the code, designs and assets go to you, so you can hand them to your client." },
  { q: "Can we start with one small project?", a: "Yes. A small first project is the best way to see how we work together." },
];

export default function WhiteLabel() {
  return (
    <>
      <PageHero
        title="Your brand. Our team."
        text="Deliver more to your clients by adding our design and development team behind your agency's name."
        photo="company/white-label-team"
        alt="Four colleagues looking at the same screen in an office"
        position="max-lg:h-[440px]! object-[70%_50%]"
        facts={facts}
      >
        <Buttons className="rise rise-3 mt-9" actions={[{ label: "Become a Partner", href: contact }, meeting]} />
      </PageHero>
      <SideList heading="Grow your agency without hiring" text="You keep the client and the relationship. We add the people, skills and hours you need to deliver." items={problems} />
      <ShowcaseSection
        heading="You lead, we do the work behind you"
        text="It is always clear who does what, so your client sees one agency: yours."
        points={["Updates go to you only", "Files arrive in your branding", "You decide what your client sees"]}
      >
        <div data-reveal className="mt-12 overflow-hidden rounded-[28px] border border-white/15 lg:mt-16">
          <div className="grid grid-cols-2 text-lg font-medium lg:text-xl">
            <p className="bg-white px-5 pb-4 pt-7 text-[#0d7a76] sm:px-10">You</p>
            <p className="bg-white/[0.06] px-5 pb-4 pt-7 text-accent sm:px-10">Tribicx</p>
          </div>
          <ul data-no-reveal>
            {duties.map((d) => (
              <li key={d.you} className="grid grid-cols-2 text-lg font-semibold leading-snug sm:text-[24px] lg:text-[30px] lg:tracking-[-0.02em]">
                <span className="border-t border-black/12 bg-white px-5 py-6 text-black sm:px-10">{d.you}</span>
                <span className="border-t border-white/15 bg-white/[0.06] px-5 py-6 sm:px-10">{d.us}</span>
              </li>
            ))}
          </ul>
        </div>
      </ShowcaseSection>
      <Offers heading="Services you can add to your own list" items={services} />
      <IconGrid heading="Your clients stay yours" text="Trust is the whole point of a partnership like this. These rules apply to every project, large or small." photo="company/white-label-presentation" imageClass="object-[50%_40%]" items={promises} />
      <NumberedSteps heading="How the partnership works" items={steps} />
      <Faq items={faqs} heading="Partner Questions" />
    </>
  );
}
