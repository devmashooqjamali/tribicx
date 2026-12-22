import ScrollReveal from "./ScrollReveal";
import ServicesStack from "./ServicesStack";

export default function Services() {
  return (
    <section id="services" className="bg-white text-black">
      <div className="container-x pb-6 pt-12 lg:pb-8 lg:pt-16">
        {/* Heading: fades up as it scrolls into view */}
        <ScrollReveal className="mx-auto max-w-[900px] text-center">
          <p data-reveal className="text-lg text-[#0d7a76] md:text-2xl">
            What We <span className="font-bold">Do</span>
          </p>
          <h2 data-reveal className="mt-4 text-balance text-3xl font-medium leading-tight tracking-[-0.02em] sm:text-4xl lg:text-5xl">
            Everything You Need to Design, Build and Grow a Digital Product
          </h2>
          <p data-reveal className="mx-auto mt-6 max-w-[760px] text-base leading-relaxed text-black/75 md:text-lg">
            Tribicx is a full-stack development company built to accelerate
            your development process. We build AI agents, SaaS products, CRM
            and ERP systems, and grow them with digital marketing, from first
            idea to launch and beyond.
          </p>
        </ScrollReveal>

        {/* Cards: sticky stack, scroll opens one card at a time */}
        <ServicesStack />
      </div>
    </section>
  );
}
