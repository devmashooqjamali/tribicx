"use client";

import { useState } from "react";
import { projects, type Category } from "../lib/projects";
import CategoryTabs from "./CategoryTabs";
import ProjectCard from "./ProjectCard";

const INITIAL_COUNT = 6;

// Order of the cards on this page, following the Figma layout.
const order = [
  "Heiston Bulk Mobile LCD",
  "Pet AI Coach",
  "TradEdge",
  "Click To Integrate",
  "Global Select",
  "GoRun Fitness",
];
const rank = (title: string) => {
  const i = order.indexOf(title);
  return i === -1 ? order.length : i;
};
const sorted = [...projects].sort((a, b) => rank(a.title) - rank(b.title));

export default function SelectedProjects() {
  const [active, setActive] = useState<Category>("All Project");
  const [showAll, setShowAll] = useState(false);

  const matching =
    active === "All Project" ? sorted : sorted.filter((p) => p.category === active);
  const visible = showAll ? matching : matching.slice(0, INITIAL_COUNT);

  return (
    <section className="bg-white text-black">
      <div className="container-x py-12 lg:py-16">
        {/* Heading */}
        <div className="mx-auto max-w-[780px] text-center">
          <p className="rise rise-down text-lg text-[#0d7a76] md:text-2xl">
            Tribicx <span className="font-bold">Project</span>
          </p>
          <h1 className="rise rise-1 mt-5 text-3xl leading-tight sm:text-4xl lg:text-5xl">
            <span className="font-medium">Selected</span> Projects
          </h1>
          <p className="rise rise-2 mt-6 text-base leading-relaxed text-black/80">
            Here are some of my recent projects where I focused on creating
            intuitive, user-friendly, and impactful digital experiences that not
            only look visually appealing but also deliver smooth functionality
            and real value to users and businesses.
          </p>
        </div>

        <CategoryTabs active={active} onChange={setActive} />

        <div className="mt-11 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-y-10">
          {visible.map((project, i) => {
            // A last card without a neighbour is centred at the normal card width.
            const alone = i === visible.length - 1 && i % 2 === 0;
            return (
              <ProjectCard
                key={project.title}
                project={project}
                className={`aspect-[632/437] ${
                  alone ? "md:col-span-2 md:w-[calc(50%-10px)] md:justify-self-center" : ""
                }`}
              />
            );
          })}
        </div>

        {visible.length < matching.length && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="rounded-lg border border-[#0d7a76] px-8 py-3 text-base font-medium btn-outline"
            >
              View all Project
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
