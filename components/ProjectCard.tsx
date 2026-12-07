"use client";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { Project } from "@/data/projects";
import { useApp } from "./Providers";
import DeviceFrame from "./DeviceFrame";

export default function ProjectCard({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  const { lang, tr } = useApp();
  const content = project[lang];

  return (
    <article className="group flex h-full flex-col justify-between rounded-[2rem] border border-[var(--border)] bg-[var(--panel)] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div>
        {!compact && (
          <div className="mb-5">
            <DeviceFrame
              type={project.device}
              label={content.title}
              image={project.image}
              images={project.images}
              alt={content.title}
            />
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-bold text-[var(--accent-ink)]">
            {project.accentLabel[lang]}
          </span>
          <span className="text-xs font-bold text-[var(--ink-muted)]">{content.period}</span>
        </div>

        <h3 className="mt-3 text-xl font-extrabold leading-tight md:text-2xl">
          <Link
            href={`/proyectos/${project.slug}`}
            className="underline-offset-4 group-hover:underline"
          >
            {content.title}
          </Link>
        </h3>

        <p className="mt-1 text-sm font-semibold text-[var(--ink-muted)]">
          {tr.projectsSection.roleLabel} {content.role}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-[var(--ink)]/90">{content.summary}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tecnologías">
          {project.stack.slice(0, compact ? 4 : 6).map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-[var(--border)] bg-[var(--bg)]/80 px-2.5 py-0.5 text-xs font-semibold text-[var(--ink)]"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
        <Link
          href={`/proyectos/${project.slug}`}
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-4 py-2 text-xs font-bold text-[var(--panel)] transition hover:opacity-90"
        >
          <span>{tr.projectsSection.viewCase}</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>

        <div className="flex items-center gap-2">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${tr.projectsSection.demo} - ${content.title}`}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-bold text-[var(--ink)] transition hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Demo</span>
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${tr.projectsSection.code} - ${content.title}`}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-bold text-[var(--ink)] transition hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}