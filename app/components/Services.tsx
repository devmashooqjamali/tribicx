import ScrollReveal from "./ScrollReveal";
import ServicesStack from "./ServicesStack";

export default function Services() {
  return (
    <section id="services" className="bg-white text-black">
      <div className="container-x py-16 lg:py-20">
        {/* Heading: fades up as it scrolls into view */}
        <ScrollReveal className="mx-auto max-w-[900px] text-center">
          <p data-reveal className="text-lg text-[#0d7a76] md:text-2xl">
            What We Do For <span className="font-bold">You It Needs?</span>
          </p>
          <h2 data-reveal className="mt-5 text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl">
            Designing Your Digital Future Premium Solutions for Ambitious Brands
          </h2>
          <p data-reveal className="mx-auto mt-8 max-w-[830px] text-base leading-relaxed text-black/80">
            At Tribicx, we create impactful digital experiences that help
            businesses grow, connect with their audience, and stand out. By
            combining innovation, creativity, and quality, we turn ideas into
            user-friendly digital solutions that strengthen brands, improve
            engagement, and support long-term success.
          </p>
        </ScrollReveal>

        {/* Cards: sticky stack, scroll opens one card at a time */}
        <ServicesStack />
      </div>
    </section>
  );
}
