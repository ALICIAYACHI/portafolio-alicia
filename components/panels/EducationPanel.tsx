"use client";
import { GraduationCap } from "lucide-react";
import { useApp } from "../Providers";

export default function EducationPanel() {
  const { tr } = useApp();

  return (
    <section
      id="educacion"
      aria-labelledby="education-heading"
      className="rounded-[2.2rem] border border-[var(--border)] bg-[var(--panel-soft)] p-7 md:p-9"
    >
      <p className="text-xs font-extrabold uppercase tracking-widest text-[var(--accent)]">
        {tr.educationSection.eyebrow}
      </p>
      <h2 id="education-heading" className="mt-1 text-2xl font-extrabold md:text-3xl">
        {tr.educationSection.title}
      </h2>

      <div className="mt-6 space-y-4">
        {tr.educationSection.items.map((edu) => (
          <article
            key={edu.degree}
            className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/85 p-5"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <h3 className="text-base font-extrabold">{edu.degree}</h3>
              </div>
              <span className="shrink-0 rounded-full bg-[var(--panel)] px-2.5 py-0.5 text-xs font-bold text-[var(--ink)]">
                {edu.period}
              </span>
            </div>
            <p className="mt-1 text-xs font-bold text-[var(--ink-muted)]">{edu.institution}</p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]/90">{edu.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
