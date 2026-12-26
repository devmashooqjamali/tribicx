import Hero from "./components/Hero";
import Services from "./components/Services";
import TechStack from "./components/TechStack";
import Portfolio from "./components/Portfolio";
import Testimonials from "./components/Testimonials";
import Agency from "./components/Agency";
import WorkInMotion from "./components/WorkInMotion";
import Blogs from "./components/Blogs";
import Standards from "./components/Standards";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import ScrollReveal from "./components/ScrollReveal";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <ScrollReveal auto>
          <Services />
          <TechStack />
          <Portfolio />
          <Testimonials />
          <Agency />
          <Standards />
          <Faq />
          <WorkInMotion />
          <Blogs />
        </ScrollReveal>
      </main>
      <Footer />
    </>
  );
}
