"use client";

import Image from "next/image";
import { useState } from "react";

const categories = ["All Project", "Mobile App", "Website Designing", "Web Development"] as const;
type Category = (typeof categories)[number];

type Project = {
  title: string;
  category: Exclude<Category, "All Project">;
  // Put the file in public/assets/img/portfolio/ and set its path here,
  // e.g. "/assets/img/portfolio/tcgscan.png". Leave empty to show a placeholder.
  image?: string;
};

const img = (file: string) => `/assets/img/portfolio/${file}`;

// Layout repeats every 5 items: 3 small cards, then 2 wide cards.
const projects: Project[] = [
  { title: "Pet AI Coach", category: "Mobile App", image: img("pet-ai.png") },
  { title: "TradEdge", category: "Mobile App", image: img("tradedge.jpeg") },
  { title: "GoRun Fitness", category: "Mobile App", image: img("gorun-fitness.webp") },
  { title: "Velin", category: "Website Designing", image: img("velin.jpeg") },
  { title: "Heiston Bulk Mobile LCD", category: "Web Development", image: img("heiston.png") },
  { title: "Click To Integrate", category: "Web Development", image: img("click-to-integrate.webp") },
  { title: "Global Select", category: "Web Development", image: img("global-select.webp") },
  { title: "I Have The Power", category: "Website Designing", image: img("i-have-the-power.jpeg") },
  { title: "Sunraysia Supplements", category: "Website Designing", image: img("sunraysia.png") },
];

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

        {/* Filter tabs */}
        <div className="mt-11 flex flex-wrap justify-center gap-3 md:gap-5" role="tablist">
          {categories.map((cat) => {
            const isActive = cat === active;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(cat)}
                className={`rounded-lg px-5 py-3 text-base transition-colors md:text-xl ${
                  isActive
                    ? "btn-gradient font-semibold text-white"
                    : "bg-[#eceef0] text-black hover:bg-[#e0e3e6]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Grid: rows of 3 small cards, then 2 wide cards, repeating */}
        <div className="mt-11 grid grid-cols-1 gap-5 md:grid-cols-6">
          {visible.map((project, i) => {
            const wide = i % 5 >= 3;
            return (
              <article
                key={project.title}
                className={`group relative overflow-hidden rounded-2xl bg-[#e9ecef] ${
                  wide ? "md:col-span-3 aspect-[630/350]" : "md:col-span-2 aspect-[413/287]"
                }`}
              >
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center p-6 text-center text-lg font-medium text-black/40">
                    {project.title}
                  </div>
                )}

                {/* Title bar on hover */}
                <div className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/70 to-transparent p-5 text-white transition-transform duration-300 group-hover:translate-y-0">
                  <p className="text-sm text-accent">{project.category}</p>
                  <h3 className="text-xl font-medium">{project.title}</h3>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
