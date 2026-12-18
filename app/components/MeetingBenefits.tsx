import { Lightbulb, TrendingUp, Users, type LucideIcon } from "lucide-react";

const benefits: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Users, title: "Personalized Consultation", text: "Get one-on-one time with our experts to discuss your requirements." },
  { icon: Lightbulb, title: "Tailored Solutions", text: "We'll provide customized solutions to meet your business goals." },
  { icon: TrendingUp, title: "Drive Growth", text: "Build scalable products that drive growth and engagement." },
];

export default function MeetingBenefits() {
  return (
    <section className="bg-[#f0f0f0] text-black">
      <div className="container-x py-10">
        <ul className="mx-auto grid max-w-[1090px] gap-8 text-center md:grid-cols-3">
          {benefits.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex flex-col items-center">
              <span className="flex size-9 items-center justify-center rounded-full bg-[#0d7a76]/20 text-[#0d7a76]">
                <Icon size={20} aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-lg font-semibold">{title}</h2>
              <p className="mt-2 max-w-[280px] text-base leading-snug text-black/80">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
