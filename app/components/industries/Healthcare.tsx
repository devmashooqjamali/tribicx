import { CalendarCheck, Check } from "lucide-react";
import type { Industry } from "../../lib/industries";
import { standardsByName } from "../../lib/standards";
import Navbar from "../Navbar";
import { h2, darkBg } from "../service/styles";
import { Actions, h1, h3, Photo, Work, wrap } from "./parts";

/* Healthcare: calm and light. A portrait beside the title, then the patient's visit from start to finish. */

const journey = [
  { title: "Find", text: "Patients search by need, doctor or location and see real opening times." },
  { title: "Book", text: "A few taps to choose a time, on a phone or on the website." },
  { title: "Prepare", text: "Forms, documents and reminders arrive before the visit, not in the waiting room." },
  { title: "Visit", text: "In person or by video, with the details already in front of the clinician." },
  { title: "Follow up", text: "Results, notes and the next appointment stay in one secure place." },
];

const builds = [
  { title: "Patient apps", text: "Appointments, reminders, results and messages in one app." },
  { title: "Booking systems", text: "Calendars for every doctor, room and location, without double bookings." },
  { title: "Secure portals", text: "Records and documents that only the right people can open." },
  { title: "AI assistants", text: "Answers to common questions and intake before the visit, with a person always in reach." },
];

const privacy = ["HIPAA", "GDPR", "OWASP Top 10", "WCAG 2.2"];

export default function Healthcare({ industry }: { industry: Industry }) {
  return (
    <>
      <section data-no-reveal className="bg-[#e6f2f0] text-black [&>header]:bg-transparent">
        <Navbar theme="light" />
        <div className="container-x grid items-end gap-12 pt-8 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div className="lg:self-center lg:pb-16">
            <h1 className={`rise ${h1}`}>Healthcare software patients can trust</h1>
            <p className="rise rise-2 mt-7 max-w-[50ch] text-lg leading-relaxed text-black/70">
              We design and build patient apps, booking systems and secure portals that make care easier to reach and easier to manage.
            </p>
            <Actions light className="mt-10" />
          </div>
          <div className="rise rise-2 relative mx-auto w-full max-w-[540px]">
            <Photo
              name="healthcare-doctor"
              alt="Smiling doctor with a stethoscope"
              sizes="(min-width: 1024px) 45vw, 100vw"
              preload
              className="h-[400px] rounded-t-full sm:h-[520px] lg:h-[620px]"
              imageClass="object-[56%_50%]"
            />
            <div aria-hidden="true" className="absolute bottom-8 left-0 flex items-center gap-4 rounded-2xl bg-white p-4 pr-7 shadow-[0_24px_50px_-24px_rgba(6,26,26,0.45)] lg:-left-10">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#0d7a76] text-white"><CalendarCheck size={24} /></span>
              <span>
                <span className="block font-semibold">Appointment confirmed</span>
                <span className="block text-sm text-black/65">Reminder set for the day before</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* The visit */}
      <section className="bg-white text-black">
        <div className={wrap}>
          <h2 className={`max-w-[18ch] ${h2}`}>One smooth path from search to follow-up</h2>
          <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-black/70">
            Patients leave when a step is confusing. We design the whole visit as one connected experience.
          </p>
          <ol className="mt-12 grid gap-0 lg:mt-20 lg:grid-cols-5">
            {journey.map((s, i) => (
              <li key={s.title} className="relative border-l-2 border-[#0d7a76]/25 pb-10 pl-8 last:pb-0 lg:border-l-0 lg:border-t-2 lg:pb-0 lg:pl-0 lg:pr-8 lg:pt-9">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[11px] top-0 h-5 w-5 rounded-full border-[5px] border-white lg:-top-[11px] lg:left-0 ${i === journey.length - 1 ? "bg-[#061a1a]" : "bg-[#0d7a76]"}`}
                />
                <h3 className={h3}>{s.title}</h3>
                <p className="mt-3 max-w-[40ch] text-base leading-relaxed text-black/70">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What we build */}
      <section className="bg-white text-black">
        <div className="container-x grid gap-10 pb-20 lg:grid-cols-2 lg:gap-20 lg:pb-28">
          <Photo name="healthcare-consultation" alt="Doctor talking with a patient" sizes="(min-width: 1024px) 50vw, 100vw" className="min-h-[320px] rounded-[28px]" />
          <div>
            <h2 className={h2}>What we build for healthcare</h2>
            <ul className="mt-10">
              {builds.map((b) => (
                <li key={b.title} className="flex gap-5 border-t border-black/12 py-6">
                  <Check size={22} aria-hidden="true" className="mt-1 shrink-0 text-[#0d7a76]" />
                  <div>
                    <h3 className="text-xl font-semibold leading-tight">{b.title}</h3>
                    <p className="mt-2 text-base leading-relaxed text-black/70">{b.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Privacy */}
      <section className="text-white" style={{ background: darkBg }}>
        <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20`}>
          <div>
            <h2 className={h2}>Privacy comes before features</h2>
            <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-white/75">
              Health data needs more care than any other. These are the standards we design and build around. When you need a formal audit, we prepare the product for it.
            </p>
          </div>
          <dl className="grid gap-px overflow-hidden rounded-[24px] border border-white/15 bg-white/15 sm:grid-cols-2">
            {privacy.map((name) => (
              <div key={name} data-reveal className="bg-[#061a1a] p-8">
                <dt className="text-2xl font-semibold text-accent">{name}</dt>
                <dd className="mt-3 text-base leading-relaxed text-white/75">{standardsByName[name].how}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Work industry={industry} />
    </>
  );
}
