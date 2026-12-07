"use client";
import { useApp } from "../Providers";

export default function TimelinePanel() {
  const { tr } = useApp();

  return (
    <section
      id="experiencia"
      aria-labelledby="timeline-heading"
      className="scroll-mt-24 rounded-[2.2rem] border border-[var(--border)] bg-[var(--panel)] p-7 md:p-9"
    >
      <p className="text-xs font-extrabold uppercase tracking-widest text-[var(--accent)]">
        {tr.timelineSection.eyebrow}
      </p>
      <h2 id="timeline-heading" className="mt-1 text-2xl font-extrabold md:text-3xl">
        {tr.timelineSection.title}
      </h2>

      <ol className="relative mt-6 space-y-6 border-l-2 border-[var(--ink)]/25 pl-6">
        {tr.timelineSection.items.map((item) => (
          <li key={item.period + item.title} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-[var(--panel)] bg-[var(--accent)]"
            />
            <span className="inline-block rounded-full bg-[var(--bg)] px-3 py-0.5 text-xs font-extrabold text-[var(--ink)]">
              {item.period}
            </span>
            <h3 className="mt-1.5 text-lg font-extrabold leading-snug">{item.title}</h3>
            <p className="text-xs font-bold text-[var(--ink-muted)]">{item.org}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink)]/90">{item.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
