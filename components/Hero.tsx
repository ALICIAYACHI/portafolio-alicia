"use client";
import { useState } from "react";
import { ArrowDownRight, Mail, MapPin } from "lucide-react";
import { useApp } from "./Providers";
import Sparkle from "./Sparkle";
import { profile } from "@/data/profile";

export default function Hero() {
  const { tr } = useApp();
  const [photoOk, setPhotoOk] = useState(true);

  return (
    <section id="inicio" className="mx-auto max-w-6xl px-4 pt-2">
      <div className="relative overflow-hidden rounded-[2.5rem] border border-[var(--border)] bg-[var(--panel)] px-6 pb-10 pt-10 md:px-12 md:pt-12">
        {/* Formas orgánicas de fondo */}
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-marino/15 dark:bg-white/5"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-28 -left-16 h-64 w-64 rounded-full bg-marino/10 dark:bg-white/5"
        />
        <Sparkle className="absolute left-[7%] top-[16%] text-[var(--ink)]" size={28} />
        <Sparkle className="absolute right-[10%] top-[10%] text-[var(--ink)]" size={42} />

        {/* Etiqueta de ubicación */}
        <div className="relative mb-3 flex justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)]/80 px-4 py-1.5 text-xs font-bold tracking-wide text-[var(--ink)]">
            <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            {tr.hero.location}
          </span>
        </div>

        {/* Tipografía editorial gigante + firma manuscrita superpuesta */}
        <div className="relative">
          <h1
            aria-label={`${tr.hero.title} · ${profile.shortName}`}
            className="select-none text-center font-display leading-[0.88] tracking-tight text-[var(--ink)]"
            style={{ fontSize: "clamp(3.8rem, 16.5vw, 13.5rem)" }}
          >
            {tr.hero.title}
          </h1>
          <p
            aria-hidden="true"
            className="write pointer-events-none absolute inset-0 grid -rotate-[4deg] place-items-center font-script leading-none text-[var(--script)]"
            style={{
              fontSize: "clamp(2.8rem, 11vw, 9rem)",
              textShadow: "0 4px 24px rgba(11, 42, 111, 0.45)",
            }}
          >
            {profile.shortName}
          </p>
        </div>

        {/* Rol, propuesta de valor, CTA y foto profesional */}
        <div className="relative mt-8 grid items-end gap-8 md:grid-cols-[1fr_auto]">
          <div className="max-w-xl">
            <p className="text-xl font-extrabold leading-snug md:text-2xl">
              {tr.hero.role} · <span className="text-[var(--accent)]">{tr.hero.stack}</span>
            </p>
            <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)] md:text-lg">
              {tr.hero.pitch}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#proyectos"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3.5 font-bold text-[var(--panel)] transition hover:-translate-y-0.5"
              >
                <span>{tr.hero.projects}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contacto"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 font-bold text-[var(--accent-ink)] transition hover:-translate-y-0.5"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{tr.hero.contact}</span>
              </a>
            </div>
          </div>

          <div className="mx-auto h-64 w-52 overflow-hidden rounded-t-[7rem] rounded-b-3xl border-4 border-[var(--bg)] bg-[var(--panel-soft)] shadow-lg md:mx-0 md:h-72 md:w-56">
            {photoOk ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={profile.photo}
                alt={tr.hero.photoAlt}
                onError={() => setPhotoOk(false)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center p-4 text-center">
                <span className="font-script text-6xl text-[var(--ink)]">AY</span>
                <span className="mt-2 text-xs font-semibold text-[var(--ink-muted)]">
                  /public/foto.jpg
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
