import ScrollReveal from "./ScrollReveal";
import ServicesStack from "./ServicesStack";

export default function Services() {
  return (
    <section id="services" className="bg-white text-black">
      <div className="container-x pb-12 pt-16 lg:pb-16 lg:pt-24">
        {/* Heading: fades up as it scrolls into view */}
        <ScrollReveal className="mx-auto max-w-[900px] text-center">
          <p data-reveal className="text-lg text-[#0d7a76] md:text-2xl">
            What We <span className="font-bold">Do</span>
          </p>
          <h2 data-reveal className="mt-4 text-balance text-3xl font-medium leading-tight tracking-[-0.02em] sm:text-4xl lg:text-5xl">
            Everything You Need to Design, Build and Grow a Digital Product
          </h2>
          <p data-reveal className="mx-auto mt-6 max-w-[760px] text-base leading-relaxed text-black/75 md:text-lg">
            Tribicx is a product studio for startups and growing businesses. We
            design in Figma, build SaaS platforms, web apps, mobile apps and
            WordPress sites, and stay with you after launch to improve,
            maintain and scale what we built.
          </p>
        </ScrollReveal>

        {/* Cards: sticky stack, scroll opens one card at a time */}
        <ServicesStack />
      </div>
    </section>
  );
}
