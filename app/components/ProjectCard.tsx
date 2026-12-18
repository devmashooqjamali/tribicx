import Image from "next/image";
import Link from "next/link";
import type { Project } from "../lib/projects";

// Size and aspect ratio come from the parent grid through className.
export default function ProjectCard({ project, className = "" }: { project: Project; className?: string }) {
  return (
    <article className={`group relative overflow-hidden rounded-2xl bg-[#e9ecef] ${className}`}>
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

      {/* Title bar on hover; touch screens have no hover, so there it always shows */}
      <div className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/85 via-black/55 to-transparent p-5 pt-14 text-white transition-transform duration-300 group-hover:translate-y-0 [@media(hover:none)]:translate-y-0">
        <p className="text-sm text-accent">{project.category}</p>
        <h3 className="text-xl font-medium">{project.title}</h3>
      </div>

      {/* Covers the whole card, so a click anywhere opens the project */}
      <Link
        href={`/portfolio/${project.slug}`}
        aria-label={`View ${project.title} project`}
        className="absolute inset-0 rounded-2xl focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent"
      />
    </article>
  );
}
