"use client";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Github, CheckCircle2, Lightbulb } from "lucide-react";
import { Project } from "@/data/projects";
import { useApp } from "./Providers";
import DeviceFrame from "./DeviceFrame";

export default function ProjectDetailClient({ project }: { project: Project }) {
  const { lang, tr } = useApp();
  const content = project[lang];

  return (
    <article className="space-y-8">
      <Link
        href="/#proyectos"
        className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--panel)] px-4 py-2 text-sm font-bold text-[var(--ink)] transition hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>{tr.projectDetail.back}</span>
      </Link>

      {/* Cabecera del caso de estudio */}
      <header className="rounded-[2.2rem] border border-[var(--border)] bg-[var(--panel)] p-7 md:p-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-[var(--accent)] px-3.5 py-1 text-xs font-bold text-[var(--accent-ink)]">
            {project.accentLabel[lang]}
          </span>
          <span className="rounded-full bg-[var(--bg)] px-3.5 py-1 text-xs font-bold text-[var(--ink)]">
            {content.period}
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold md:text-5xl">{content.title}</h1>
        <p className="mt-2 text-lg font-semibold text-[var(--ink-muted)]">{content.subtitle}</p>
        <p className="mt-3 text-sm font-bold text-[var(--ink)]">
          {tr.projectsSection.roleLabel} {content.role}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-bold text-[var(--accent-ink)] transition hover:-translate-y-0.5"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>{tr.projectDetail.demo}</span>
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-sm font-bold text-[var(--panel)] transition hover:-translate-y-0.5"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>{tr.projectDetail.code}</span>
            </a>
          )}
        </div>
      </header>

      {/* Vista previa del dispositivo con carrusel */}
      <div>
        <DeviceFrame
          type={project.device}
          label={content.title}
          image={project.image}
          images={project.images}
          alt={content.title}
          large
        />
      </div>

      {/* Contexto, Problema y Solución */}
      <div className="grid gap-5 md:grid-cols-3">
        <section className="rounded-3xl border border-[var(--border)] bg-[var(--panel-soft)] p-6">
          <h2 className="text-lg font-extrabold">{tr.projectDetail.context}</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]/90">{content.context}</p>
        </section>

        <section className="rounded-3xl border border-[var(--border)] bg-[var(--panel-soft)] p-6">
          <h2 className="text-lg font-extrabold">{tr.projectDetail.problem}</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]/90">{content.problem}</p>
        </section>

        <section className="rounded-3xl border border-[var(--border)] bg-[var(--panel-soft)] p-6">
          <h2 className="text-lg font-extrabold">{tr.projectDetail.solution}</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]/90">{content.solution}</p>
        </section>
      </div>

      {/* Mi participación */}
      <section className="rounded-3xl border border-[var(--border)] bg-[var(--panel)] p-7">
        <h2 className="text-xl font-extrabold">{tr.projectDetail.participation}</h2>
        <ul className="mt-4 space-y-2.5">
          {content.participation.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Tecnologías */}
      <section className="rounded-3xl border border-[var(--border)] bg-[var(--panel-soft)] p-7">
        <h2 className="text-xl font-extrabold">{tr.projectDetail.technologies}</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3.5 py-1.5 text-xs font-bold text-[var(--ink)]"
            >
              {tech}
            </li>
          ))}
        </ul>
      </section>

      {/* Resultados y Aprendizajes */}
      <div className="grid gap-5 md:grid-cols-2">
        <section className="rounded-3xl border border-[var(--border)] bg-[var(--panel-soft)] p-6">
          <h2 className="text-lg font-extrabold">{tr.projectDetail.results}</h2>
          <ul className="mt-3 space-y-2">
            {content.results.map((res) => (
              <li key={res} className="flex items-start gap-2 text-sm leading-relaxed">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>{res}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-3xl border border-[var(--border)] bg-[var(--panel-soft)] p-6">
          <h2 className="text-lg font-extrabold">{tr.projectDetail.learnings}</h2>
          <ul className="mt-3 space-y-2">
            {content.learnings.map((learn) => (
              <li key={learn} className="flex items-start gap-2 text-sm leading-relaxed">
                <Lightbulb
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>{learn}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}