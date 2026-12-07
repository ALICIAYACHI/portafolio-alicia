"use client";
import { useApp } from "../Providers";
import Sparkle from "../Sparkle";

export default function AboutPanel() {
  const { tr } = useApp();

  return (
    <section
      id="sobre-mi"
      aria-labelledby="about-heading"
      className="relative overflow-hidden rounded-[2.2rem] border border-[var(--border)] bg-[var(--panel-soft)] p-7 md:p-10"
    >
      <Sparkle className="absolute right-6 top-6 text-[var(--accent)]" size={26} />
      <p className="text-xs font-extrabold uppercase tracking-widest text-[var(--accent)]">
        {tr.about.eyebrow}
      </p>
      <h2 id="about-heading" className="mt-2 max-w-2xl text-2xl font-extrabold md:text-3xl">
        {tr.about.title}
      </h2>

      <div className="mt-5 grid gap-6 md:grid-cols-[1.5fr_1fr]">
        <div className="space-y-4 text-base leading-relaxed text-[var(--ink)]/95">
          <p>{tr.about.p1}</p>
          <p>{tr.about.p2}</p>
        </div>

        <dl className="grid gap-3 self-start">
          {tr.about.highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/85 px-4 py-3"
            >
              <dt className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                {item.label}
              </dt>
              <dd className="mt-0.5 text-base font-extrabold text-[var(--ink)]">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
