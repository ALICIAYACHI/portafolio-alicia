"use client";
import Link from "next/link";
import { Moon, Sun, Globe } from "lucide-react";
import { useApp } from "./Providers";

export default function Navbar() {
  const { tr, lang, setLang, theme, setTheme } = useApp();

  const links = [
    { href: "/#proyectos", label: tr.nav.projects },
    { href: "/#habilidades", label: tr.nav.skills },
    { href: "/#experiencia", label: tr.nav.experience },
    { href: "/#contacto", label: tr.nav.contact },
  ];

  const btn =
    "inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--panel)] px-3.5 text-sm font-semibold text-[var(--ink)] transition hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]";

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-[var(--bg)]/85">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:font-bold focus:text-[var(--accent-ink)]"
      >
        {tr.ui.skip}
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <Link href="/#inicio" className="font-script text-3xl leading-none tracking-wide">
          Alicia Yachi
        </Link>

        <nav aria-label="Principal" className="hidden gap-7 text-[0.95rem] font-semibold md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="underline-offset-8 hover:underline">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className={btn}
            onClick={() => setLang(lang === "es" ? "en" : "es")}
            aria-label={tr.ui.lang}
          >
            <Globe className="h-4 w-4" aria-hidden="true" />
            <span>{lang === "es" ? "EN" : "ES"}</span>
          </button>

          <button
            type="button"
            className={btn}
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            aria-label={tr.ui.theme}
          >
            {theme === "light" ? (
              <>
                <Moon className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">{tr.ui.dark}</span>
              </>
            ) : (
              <>
                <Sun className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">{tr.ui.light}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
