"use client";
import { Code2, Database, Globe, Layers, PenTool, CheckCircle2 } from "lucide-react";
import { skillGroups } from "@/data/skills";
import { useApp } from "../Providers";

const iconMap: Record<string, JSX.Element> = {
  languages: <Code2 className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />,
  "web-mobile": <Globe className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />,
  databases: <Database className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />,
  design: <PenTool className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />,
  methodologies: <Layers className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />,
  tools: <CheckCircle2 className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />,
};

export default function SkillsPanel() {
  const { lang, tr } = useApp();

  return (
    <section id="habilidades" aria-labelledby="skills-heading" className="scroll-mt-24">
      <div className="mb-6">
        <p className="text-xs font-extrabold uppercase tracking-widest text-[var(--accent)]">
          {tr.skillsSection.eyebrow}
        </p>
        <h2 id="skills-heading" className="mt-1 text-3xl font-extrabold md:text-4xl">
          {tr.skillsSection.title}
        </h2>
        <p className="mt-1 text-sm text-[var(--ink-muted)]">{tr.skillsSection.subtitle}</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div
            key={group.id}
            className="rounded-[1.8rem] border border-[var(--border)] bg-[var(--panel-soft)] p-6"
          >
            <div className="flex items-center gap-2.5">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--bg)]">
                {iconMap[group.id]}
              </div>
              <h3 className="text-lg font-extrabold">{group.title[lang]}</h3>
            </div>

            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((skill) => {
                const Icon = skill.icon;
                return (
                  <li
                    key={skill.name}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs font-bold text-[var(--ink)] transition hover:border-[var(--accent)]"
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    <span>{skill.name}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}