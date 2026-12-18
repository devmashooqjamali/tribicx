import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import TechStack from "./components/TechStack";
import Portfolio from "./components/Portfolio";
import Testimonials from "./components/Testimonials";
import Agency from "./components/Agency";
import WorkInMotion from "./components/WorkInMotion";
import Blogs from "./components/Blogs";
import CallToAction from "./components/CallToAction";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import ScrollReveal from "./components/ScrollReveal";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ScrollReveal auto>
          <Services />
          <TechStack />
          <Portfolio />
          <Testimonials />
          <Agency />
          <WorkInMotion />
          <Blogs />
          <CallToAction />
          <Faq />
        </ScrollReveal>
      </main>
      <Footer />
    </>
  );
}
