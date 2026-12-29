import Link from "next/link";
import { ArrowRight, LockKeyhole } from "lucide-react";
import { servicePages } from "../../lib/servicePages";
import Faq from "../Faq";
import Navbar from "../Navbar";
import { h2 } from "../service/styles";
import { h3, wrap } from "../industries/parts";
import { Buttons, contact, meeting } from "./parts";

/* White label: everything comes in two halves, your side in white and ours in black. */

const duties = [
  { you: "Talk to the client", us: "Stay in the background" },
  { you: "Set the price", us: "Give you a partner price" },
  { you: "Approve the plan", us: "Plan, design and build" },
  { you: "Present the result", us: "Deliver it in your branding" },
  { you: "Keep the relationship", us: "Support you after launch" },
];

const steps = [
  { title: "Share the brief", text: "Send us the project requirements and your deadline." },
  { title: "Get a quote", text: "We reply with a partner price and timeline within 48 hours." },
  { title: "We build", text: "Our team delivers, with regular updates to you only." },
  { title: "You deliver", text: "Hand over the finished work under your own brand." },
];

const promises = ["We sign an NDA before you share client details", "We never contact your clients directly", "Your branding is on every deliverable", "One partner manager answers your questions"];

const faqs = [
  { q: "Will our client know that you built it?", a: "No. We work behind your brand, use your templates and speak only with your team, unless you ask us to join a call." },
  { q: "Who owns the finished work?", a: "Once the project is paid for, the code, designs and assets go to you, so you can hand them to your client." },
  { q: "Can we start with one small project?", a: "Yes. A small first project is the best way to see how we work together." },
];

export default function WhiteLabel() {
  const half = "flex flex-col justify-center px-5 md:px-10 lg:px-20";
  return (
    <>
      <section data-no-reveal className="relative bg-[#041111] text-white">
        <div className="lg:absolute lg:inset-x-0 lg:top-0 lg:z-10"><div className="bg-[#041111] lg:bg-[linear-gradient(90deg,#fff_0_50%,#041111_50%)] [&_a[aria-label='Tribicx_home']_img]:lg:[filter:invert(1)_hue-rotate(180deg)_brightness(0.65)] [&_nav>ul]:lg:border-black/20 [&_nav>ul]:lg:bg-[#041111]"><Navbar theme="transparent" /></div></div>
        <h1 className="grid lg:min-h-[760px] lg:grid-cols-2">
          <span className={`${half} bg-white py-16 text-black lg:items-end lg:pb-40 lg:pt-32`}>
            <span className="rise text-[64px] font-semibold leading-[0.92] tracking-[-0.05em] sm:text-[96px] lg:text-right lg:text-[112px] xl:text-[136px]">Your <br className="hidden lg:block" />brand.</span>
          </span>
          <span className={`${half} py-16 lg:pb-40 lg:pt-32`}>
            <span className="rise rise-2 text-[64px] font-semibold leading-[0.92] tracking-[-0.05em] text-accent sm:text-[96px] lg:text-[112px] xl:text-[136px]">Our <br className="hidden lg:block" />team.</span>
          </span>
        </h1>
        <div className="container-x pb-14 lg:absolute lg:inset-x-0 lg:bottom-12 lg:pb-0">
          <div className="rise rise-3 mx-auto flex max-w-[1020px] flex-col gap-6 rounded-[24px] bg-[#0d7a76] p-7 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:p-8">
            <p className="max-w-[46ch] text-lg leading-relaxed">Deliver more to your clients by adding our design and development team behind your agency&apos;s name.</p>
            <Buttons solid className="shrink-0" actions={[{ label: "Become a Partner", href: contact }]} />
          </div>
        </div>
      </section>

      {/* Who does what */}
      <section className="bg-[#eef1f1] text-black">
        <div className={wrap}>
          <h2 className={`max-w-[20ch] ${h2}`}>Grow your agency without hiring</h2>
          <div className="mt-12 overflow-hidden rounded-[28px] lg:mt-16">
            <div className="grid grid-cols-2 text-lg font-medium lg:text-xl">
              <p className="bg-white px-5 pb-4 pt-7 text-[#0d7a76] sm:px-10">You</p>
              <p className="bg-[#061a1a] px-5 pb-4 pt-7 text-accent sm:px-10">Tribicx</p>
            </div>
            <ul>
              {duties.map((d) => (
                <li key={d.you} className="grid grid-cols-2 text-lg font-semibold leading-snug sm:text-[24px] lg:text-[32px] lg:tracking-[-0.02em]">
                  <span className="border-t border-black/12 bg-white px-5 py-6 sm:px-10 lg:py-8">{d.you}</span>
                  <span className="border-t border-white/15 bg-[#061a1a] px-5 py-6 text-white sm:px-10 lg:py-8">{d.us}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="bg-white text-black">
        <div className={wrap}>
          <h2 className={`max-w-[20ch] ${h2}`}>How the partnership works</h2>
          <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 xl:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className={`relative rounded-[22px] border-2 p-8 xl:min-h-[260px] ${i % 3 === 0 ? "border-black bg-white" : "border-[#061a1a] bg-[#061a1a] text-white"}`}>
                <p className={`text-base font-medium ${i % 3 === 0 ? "text-[#0d7a76]" : "text-accent"}`}>{i % 3 === 0 ? "You" : "Tribicx"}</p>
                <h3 className={`mt-5 ${h3}`}>{s.title}</h3>
                <p className="mt-3 text-lg leading-relaxed opacity-80">{s.text}</p>
                {i < 3 && <span aria-hidden="true" className="absolute -right-6 top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-accent text-[#041111] xl:grid"><ArrowRight size={18} /></span>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Confidential */}
      <section className="bg-[#041111] text-white">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-24`}>
          <div>
            <LockKeyhole size={56} strokeWidth={1.2} aria-hidden="true" className="text-accent" />
            <h2 className={`mt-8 ${h2}`}>Your clients stay yours</h2>
          </div>
          <ul className="self-end">
            {promises.map((p) => <li key={p} className="border-t border-white/20 py-6 text-xl font-medium leading-snug lg:text-[26px]">{p}</li>)}
          </ul>
        </div>
      </section>

      {/* What you can offer */}
      <section className="bg-white text-black">
        <div className={`${wrap} text-center`}>
          <h2 className={`mx-auto max-w-[22ch] ${h2}`}>Services you can add to your own list tomorrow</h2>
          <ul className="mx-auto mt-12 flex max-w-[1100px] flex-wrap justify-center gap-3 lg:mt-16">
            {servicePages.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="inline-flex rounded-full border-2 border-black/80 px-6 py-3 text-lg font-medium transition-colors duration-300 hover:border-[#0d7a76] hover:bg-[#0d7a76] hover:text-white lg:px-8 lg:py-4 lg:text-xl">{s.label}</Link>
              </li>
            ))}
          </ul>
          <Buttons light className="mt-14 justify-center" actions={[{ label: "Become a Partner", href: contact }, meeting]} />
        </div>
      </section>
      <Faq items={faqs} heading="Partner Questions" />
    </>
  );
}
