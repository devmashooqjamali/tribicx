import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import CallToAction from "../../components/CallToAction";
import Faq from "../../components/Faq";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import ScrollReveal from "../../components/ScrollReveal";
import PointList from "../../components/project/PointList";
import { getMockups, isTall, Mockup, MockupMarquee } from "../../components/project/Shots";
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

  const { title, kind, platform, image, wideCrop, headline, summary } = project;
  const details = getDetails(project);
  const mockups = getMockups(project);
  // The main picture opens the page, the second one sits next to the overview and all of them run in the moving rows
  const overviewImage = mockups[1] ?? image;
  // Mockup scenes have room to crop to a fixed size, plain screenshots would lose their content
  const crop = !project.fit || project.fit === "cover";
  const designImage = crop ? mockups[2] : undefined;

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
          <Mockup
            src={image}
            alt={`${title} mockup`}
            preload
            sizes="(min-width: 1440px) 1320px, 100vw"
            className={wideCrop || (crop && isTall(image)) ? "aspect-video" : ""}
            style={wideCrop ? { objectPosition: `50% ${wideCrop}` } : undefined}
          />
        </div>

        <ScrollReveal auto>
          {/* Overview */}
          <section
            className={`container-x grid items-center gap-10 py-12 lg:gap-20 lg:py-16 ${
              crop ? "lg:grid-cols-[1fr_480px]" : "lg:grid-cols-[1fr_600px]"
            }`}
          >
            <div>
              <h2 className={heading}>Project Overview</h2>
              <p className={`${paragraph} lg:text-lg lg:leading-relaxed`}>{details.overview}</p>
              {details.overviewMore && (
                <p className={`${paragraph} lg:text-lg lg:leading-relaxed`}>{details.overviewMore}</p>
              )}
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
            <div className="mt-12">
              <MockupMarquee srcs={mockups} />
            </div>
          </section>

          {/* Challenge: heading on the left, a large statement on the right */}
          <section className="container-x py-12 lg:py-20">
            <div className="grid gap-5 border-t border-black/15 pt-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:pt-14">
              <h2 className={heading}>Our Challenge</h2>
              <p className="text-xl leading-relaxed text-black/80 lg:text-[28px] lg:leading-[1.5]">{details.challenge}</p>
            </div>
          </section>

          {/* Design: next to a mockup, or in two columns of text when the project has no picture to spare */}
          <section className="container-x pb-16 lg:pb-24">
            <div className={`grid gap-10 lg:gap-20 ${designImage ? "items-center lg:grid-cols-2 xl:grid-cols-[560px_1fr]" : "items-start lg:grid-cols-2"}`}>
              {designImage && (
                <Mockup
                  src={designImage}
                  alt={`${title} design`}
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="aspect-square"
                />
              )}
              <div>
                <h2 className={heading}>Delivering Brand Trust Through Design</h2>
                <p className={`${paragraph} lg:text-lg lg:leading-relaxed`}>{details.design}</p>
                {designImage && <PointList items={details.designPoints} className="mt-8" />}
              </div>
              {!designImage && <PointList items={details.designPoints} />}
            </div>
          </section>

          {/* Solution */}
          <section className="bg-[#071a1a] text-white">
            <div className="container-x grid gap-10 py-16 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:py-24">
              <div>
                <h2 className={heading}>Solution</h2>
                <p className="mt-5 text-base leading-relaxed text-white/75 lg:text-lg lg:leading-relaxed">
                  {details.solution}
                </p>
              </div>
              <PointList items={details.solutionPoints} dark />
            </div>
          </section>

          {/* Results */}
          <section className="container-x py-16 lg:py-24">
            <h2 className={heading}>Project Results</h2>
            <ul className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
              {details.results.map((result) => (
                <li key={result} className="border-t border-black/15 py-6 text-lg font-medium leading-snug lg:min-h-[120px]">
                  {result}
                </li>
              ))}
            </ul>
          </section>

          <CallToAction />
          <Faq />
        </ScrollReveal>
      </main>
      <Footer />
    </>
  );
}
