"use client";

import { useState } from "react";
import { projects, type Category } from "../lib/projects";
import CategoryTabs from "./CategoryTabs";
import ProjectCard from "./ProjectCard";

export default function Portfolio() {
  const [active, setActive] = useState<Category>("All Project");

  const visible =
    active === "All Project" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="portfolio" className="bg-white text-black">
      <div className="container-x py-16 lg:py-20">
        {/* Heading */}
        <div className="mx-auto max-w-[830px] text-center">
          <p className="text-lg text-[#0d7a76] md:text-2xl">
            <span className="font-bold">Featured</span> Portfolio
          </p>
          <h2 className="mt-5 text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl">
            We Turn Ideas Into Reality
          </h2>
          <p className="mt-6 text-base leading-relaxed text-black/80">
            At Tribicx, we create powerful and innovative digital solutions
            through web development UI/UX design and custom software
            development. Our focus is on building modern user friendly and high
            performance digital experiences that help businesses grow and stand
            out in today&apos;s competitive market.
          </p>
        </div>

        <CategoryTabs active={active} onChange={setActive} />

        {/* Grid: rows of 3 small cards, then 2 wide cards, repeating */}
        <div className="mt-11 grid grid-cols-1 gap-5 md:grid-cols-6">
          {visible.map((project, i) => {
            const wide = i % 5 >= 3;
            return (
              <ProjectCard
                key={project.title}
                project={project}
                className={wide ? "md:col-span-3 aspect-[630/350]" : "md:col-span-2 aspect-[413/287]"}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
