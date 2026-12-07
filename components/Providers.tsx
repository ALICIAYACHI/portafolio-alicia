"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Lang, t } from "@/data/i18n";

type Theme = "light" | "dark";
type Ctx = { lang: Lang; theme: Theme; setLang: (l: Lang) => void; setTheme: (t: Theme) => void; tr: (typeof t)[Lang] };

const AppCtx = createContext<Ctx | null>(null);
export const useApp = () => {
  const c = useContext(AppCtx);
  if (!c) throw new Error("useApp debe usarse dentro de Providers");
  return c;
};

export default function Providers({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("es");
  const [theme, setThemeState] = useState<Theme>("light");

  useEffect(() => {
    try {
      const l = localStorage.getItem("lang") as Lang | null;
      const th = localStorage.getItem("theme") as Theme | null;
      if (l === "es" || l === "en") setLangState(l);
      if (th === "light" || th === "dark") setThemeState(th);
      else if (window.matchMedia("(prefers-color-scheme: dark)").matches) setThemeState("dark");
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = lang;
  }, [theme, lang]);

  const setLang = (l: Lang) => { setLangState(l); try { localStorage.setItem("lang", l); } catch {} };
  const setTheme = (th: Theme) => { setThemeState(th); try { localStorage.setItem("theme", th); } catch {} };

  return <AppCtx.Provider value={{ lang, theme, setLang, setTheme, tr: t[lang] }}>{children}</AppCtx.Provider>;
}
