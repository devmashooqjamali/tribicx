import type { Metadata } from "next";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";
import Navbar from "../components/Navbar";
import SelectedProjects from "../components/SelectedProjects";

export const metadata: Metadata = {
  title: "Portfolio | Tribicx",
  description: "Selected mobile app, website design and web development projects by Tribicx.",
};

export default function PortfolioPage() {
  return (
    <>
      <Navbar theme="light" />
      <main>
        <ScrollReveal auto>
          <SelectedProjects />
        </ScrollReveal>
      </main>
      <Footer />
    </>
  );
}
