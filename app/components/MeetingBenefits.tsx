import { Lightbulb, TrendingUp, Users, type LucideIcon } from "lucide-react";

export const benefits: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Users, title: "Personalized Consultation", text: "Get one-on-one time with our experts to discuss your requirements." },
  { icon: Lightbulb, title: "Tailored Solutions", text: "We'll provide customized solutions to meet your business goals." },
  { icon: TrendingUp, title: "Drive Growth", text: "Build scalable products that drive growth and engagement." },
];

export default function MeetingBenefits() {
  return (
    <section className="bg-white text-black">
      <div className="container-x py-14 lg:py-20">
        <ul className="grid gap-x-10 md:grid-cols-3">
          {benefits.map(({ icon: Icon, title, text }) => (
            <li key={title} className="border-t border-black/15 py-7">
              <Icon size={28} strokeWidth={1.6} aria-hidden="true" className="text-[#0d7a76]" />
              <h2 className="mt-5 text-2xl font-semibold leading-tight tracking-[-0.015em]">{title}</h2>
              <p className="mt-3 max-w-[40ch] text-base leading-relaxed text-black/70">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
