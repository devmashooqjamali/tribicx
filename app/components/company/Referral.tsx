import { Gift } from "lucide-react";
import Faq from "../Faq";
import Navbar from "../Navbar";
import { h2 } from "../service/styles";
import { h1, h3, wrap } from "../industries/parts";
import { Buttons, contact, Photo } from "./parts";

/* Referral: light and simple. An introduction card in the hero, then a path that winds down to the reward. */

const steps = [
  { title: "Introduce", text: "Tell us about the person or business through our contact form." },
  { title: "We connect", text: "We reach out, understand their needs and send a proposal." },
  { title: "Project starts", text: "Once they sign and make the first payment, your referral is confirmed." },
  { title: "Get rewarded", text: "You receive your referral reward. The terms are shared when you sign up." },
];

const people = [
  { who: "A founder with an idea", need: "who needs an MVP or a mobile app" },
  { who: "A shop owner", need: "who wants to sell online or replace an old store" },
  { who: "A growing company", need: "that still runs on spreadsheets and email" },
  { who: "A brand", need: "that needs a new website, identity or social content" },
];

const faqs = [
  { q: "Who can join?", a: "Anyone: past clients, partners, freelancers or friends of Tribicx." },
  { q: "Is there a limit?", a: "No. Refer as many clients as you like." },
  { q: "When is a referral confirmed?", a: "Once the person you introduced signs and makes the first payment. We share the full reward terms with you when you sign up." },
];

export default function Referral() {
  return (
    <>
      <section data-no-reveal className="overflow-hidden bg-[#8fd6d1] text-black [&>header]:bg-transparent">
        <Navbar theme="light" />
        <div className="container-x grid items-center gap-14 pb-20 pt-8 lg:min-h-[680px] lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pb-28">
          <div>
            <h1 className={`rise ${h1}`}>Refer a client, earn a reward</h1>
            <p className="rise rise-2 mt-7 max-w-[46ch] text-lg leading-relaxed text-black/80">
              Know someone who needs a website, app or marketing? Introduce them to Tribicx and get rewarded.
            </p>
            <Buttons solid className="rise rise-3 mt-10" actions={[{ label: "Refer a Client", href: contact }]} />
          </div>
          {/* Drawn cards: the introduction, and the gift behind it */}
          <div aria-hidden="true" className="rise rise-3 relative mx-auto h-[340px] w-full max-w-[480px] sm:h-[400px]">
            <div className="absolute right-0 top-0 grid h-[72%] w-[72%] rotate-[8deg] place-items-start rounded-[28px] bg-[#0d7a76] p-8 text-white"><Gift size={64} strokeWidth={1.3} className="justify-self-end" /></div>
            <div className="absolute bottom-0 left-0 w-[88%] -rotate-[4deg] rounded-[28px] bg-white p-7 shadow-[0_40px_70px_-40px_rgba(4,17,17,0.7)] sm:p-9">
              <span className="text-base text-black/65">Introduction</span>
              <span className="mt-2 block text-[26px] font-semibold leading-tight tracking-[-0.02em] sm:text-[32px]">Hi Tribicx, meet my friend who needs an app.</span>
              <span className="mt-7 flex items-center gap-3 border-t border-dashed border-black/30 pt-5 text-base font-medium">
                <span className="flex -space-x-2.5"><span className="h-9 w-9 rounded-full border-2 border-white bg-[#3dfafc]" /><span className="h-9 w-9 rounded-full border-2 border-white bg-[#0d7a76]" /></span>
                Introduced by you
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* The path */}
      <section className="overflow-hidden bg-white text-black">
        <div className={wrap}>
          <h2 className={`text-center ${h2}`}>Four steps to your reward</h2>
          <div className="relative mx-auto mt-14 max-w-[1080px] lg:mt-20">
            <svg aria-hidden="true" viewBox="0 0 1080 960" preserveAspectRatio="none" className="absolute inset-0 hidden h-full w-full lg:block" fill="none">
              <path d="M270 110 C620 110 460 350 810 350 S620 590 270 590 S460 840 810 840" stroke="#0d7a76" strokeWidth="4" strokeDasharray="4 16" strokeLinecap="round" />
            </svg>
            <ol className="relative grid gap-5 lg:gap-0">
              {steps.map((s, i) => (
                <li key={s.title} className={`flex lg:h-[240px] lg:items-center ${i % 2 ? "lg:justify-end" : ""}`}>
                  <div className={`w-full rounded-[26px] p-8 lg:w-[480px] lg:p-10 ${i === 3 ? "bg-[#0d7a76] text-white" : "bg-[#e6f2f0]"}`}>
                    <h3 className="text-[28px] font-semibold leading-tight tracking-[-0.025em] lg:text-[34px]">{s.title}</h3>
                    <p className="mt-3 text-lg leading-relaxed">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Who */}
      <section className="bg-[#f4f8f8] text-black">
        <div className={`${wrap} grid gap-12 lg:grid-cols-2 lg:gap-20`}>
          <Photo name="referral-handshake" alt="Two people shaking hands" sizes="(min-width: 1024px) 50vw, 100vw" className="min-h-[300px] rounded-[28px]" imageClass="object-[60%_50%]" />
          <div>
            <h2 className={h2}>You probably know one of them</h2>
            <ul className="mt-10">
              {people.map((p) => (
                <li key={p.who} className="border-t border-black/15 py-6">
                  <h3 className={h3}>{p.who}</h3>
                  <p className="mt-1.5 text-lg text-black/75">{p.need}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Faq items={faqs} heading="Referral Questions" />

      <section className="bg-[#0d7a76] text-white">
        <div className="container-x flex flex-col items-start gap-8 py-16 lg:flex-row lg:items-center lg:justify-between lg:py-20">
          <h2 className={`max-w-[16ch] ${h2}`}>Someone already in mind?</h2>
          <Buttons solid actions={[{ label: "Refer a Client", href: contact }]} />
        </div>
      </section>
    </>
  );
}
