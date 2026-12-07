"use client";
import { projects } from "@/data/projects";
import { useApp } from "../Providers";
import ProjectCard from "../ProjectCard";

export default function ProjectsPanel() {
  const { tr } = useApp();
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id="proyectos" aria-labelledby="projects-heading" className="scroll-mt-24">
      <div className="mb-6 flex flex-col justify-between gap-2 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-widest text-[var(--accent)]">
            {tr.projectsSection.eyebrow}
          </p>
          <h2 id="projects-heading" className="mt-1 text-3xl font-extrabold md:text-4xl">
            {tr.projectsSection.title}
          </h2>
        </div>
        <p className="max-w-md text-sm text-[var(--ink-muted)]">{tr.projectsSection.subtitle}</p>
      </div>

      {/* 3 Proyectos destacados principales */}
      <div className="grid gap-6 md:grid-cols-3">
        {featured.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {/* Otros proyectos académicos */}
      {others.length > 0 && (
        <div className="mt-10">
          <h3 className="mb-4 font-script text-3xl text-[var(--ink)]">
            {tr.projectsSection.moreTitle}
          </h3>
          <div className="grid gap-6 md:grid-cols-2">
            {others.map((project) => (
              <ProjectCard key={project.slug} project={project} compact />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
