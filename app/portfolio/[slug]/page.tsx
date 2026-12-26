import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import CallToAction from "../../components/CallToAction";
import Faq from "../../components/Faq";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import ScrollReveal from "../../components/ScrollReveal";
import CheckList from "../../components/project/CheckList";
import { getMockups, Mockup, MockupGallery, MockupMarquee } from "../../components/project/Shots";
import { getDetails, projects } from "../../lib/projects";

// Nearly everything here depends on the project in the address, so there is no shared shell to show first.
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

const findProject = async (params: Props["params"]) => {
  const { slug } = await params;
  return projects.find((project) => project.slug === slug);
};

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await findProject(params);
  return project ? { title: `${project.title} | Tribicx`, description: project.summary } : {};
}

const heading = "text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl";
const paragraph = "mt-5 text-base leading-relaxed text-black/80";

export default async function ProjectPage({ params }: Props) {
  const project = await findProject(params);
  if (!project) notFound();

  const { title, kind, platform, image, headline, summary } = project;
  const details = getDetails(project);
  const mockups = getMockups(project);
  // The main picture opens the page, the second one sits next to the overview and the rest form the gallery
  const overviewImage = mockups[1] ?? image;
  const galleryImages = mockups.slice(2);
  // Mockup scenes have room to crop to a fixed size, plain screenshots would lose their content
  const crop = !project.fit || project.fit === "cover";

  return (
    <>
      <Navbar theme="light" />
      <main className="bg-white text-black">
        {/* Intro */}
        <section className="container-x pb-12 pt-10 lg:pt-20">
          <Link
            href="/portfolio"
            aria-label={`${title}, back to all projects`}
            className="rise rise-down inline-flex items-center gap-2 text-base font-medium text-[#0d7a76] hover:underline"
          >
            <ArrowLeft size={18} aria-hidden="true" /> {title}
          </Link>
          <h1 className="rise rise-1 mt-4 max-w-[760px] text-4xl font-medium leading-[1.15] sm:text-5xl lg:text-[64px]">
            {headline}
          </h1>
          <p className="rise rise-2 mt-5 max-w-[700px] text-base leading-relaxed text-black/80">{summary}</p>
        </section>
        <div className="rise rise-3 container-x">
          <Mockup src={image} alt={`${title} mockup`} preload sizes="(min-width: 1440px) 1320px, 100vw" />
        </div>

        <ScrollReveal auto>
          {/* Overview */}
          <section className="container-x grid items-center gap-10 py-16 lg:grid-cols-[1fr_600px] lg:gap-20 lg:py-20">
            <div>
              <h2 className={heading}>Project Overview</h2>
              <p className={paragraph}>{details.overview}</p>
            </div>
            <Mockup
              src={overviewImage}
              alt=""
              sizes="(min-width: 1024px) 600px, 100vw"
              className={crop ? "aspect-square" : ""}
            />
          </section>

          {/* Experience */}
          <section className="pb-12 lg:pb-16">
            <div className="container-x grid items-end gap-8 lg:grid-cols-2 lg:gap-20">
              <div>
                <h2 className={heading}>
                  Enhancing {{ app: "Mobile App", website: "Website", software: "Software" }[platform]} Experience
                </h2>
                <p className={paragraph}>{details.experience}</p>
              </div>
              <div>
                <p className="text-base text-black/70">Project type</p>
                <p className="mt-3 inline-block rounded-lg border border-[#0d7a76]/40 px-6 py-4 text-xl font-medium">
                  {kind}
                </p>
              </div>
            </div>
            {galleryImages.length > 0 && (
              <div className="container-x mt-12">
                <MockupGallery srcs={galleryImages} title={title} crop={crop} />
              </div>
            )}
          </section>

          {/* Challenge */}
          <section className="container-x py-12 lg:py-16">
            <h2 className={heading}>Our Challenge</h2>
            <p className={`${paragraph} max-w-[620px]`}>{details.challenge}</p>
          </section>

          {/* Engagement */}
          <section className="py-12 lg:py-16">
            <div className="container-x mx-auto max-w-[1020px] text-center">
              <p className="text-lg font-medium text-[#0d7a76] md:text-2xl">The Impact</p>
              <h2 className={`mt-4 ${heading}`}>Improved Customer Engagement</h2>
              <p className={paragraph}>{details.engagement}</p>
            </div>
            <div className="mt-12">
              <MockupMarquee srcs={mockups} />
            </div>
          </section>

          {/* Design, solution and results */}
          <section className="container-x py-12 lg:py-16">
            <h2 className={`${heading} max-w-[820px]`}>Delivering Brand Trust Through Design</h2>
            <p className={`${paragraph} max-w-[800px]`}>{details.design}</p>
            <CheckList items={details.designPoints} className="mt-8" />

            <h2 className={`mt-16 lg:mt-20 ${heading}`}>Solution</h2>
            <p className={`${paragraph} max-w-[700px]`}>{details.solution}</p>
            <CheckList items={details.solutionPoints} className="mt-8" />

            <h2 className={`mt-16 lg:mt-20 ${heading}`}>Project Results</h2>
            <CheckList items={details.results} className="mt-9 max-w-[1100px] sm:grid-cols-2" />
          </section>

          {/* CallToAction has no top padding of its own */}
          <div className="pt-12 lg:pt-16">
            <CallToAction />
          </div>
          <Faq />
        </ScrollReveal>
      </main>
      <Footer />
    </>
  );
}
