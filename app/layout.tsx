import type { Metadata } from "next";
import { Anton, Caveat, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";

const display = Anton({ weight: "400", subsets: ["latin"], variable: "--font-display" });
const script = Caveat({ subsets: ["latin"], variable: "--font-script", weight: ["600", "700"] });
const body = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: {
    default: "Alicia Yachi | Desarrolladora Full-Stack & Mobile",
    template: "%s | Alicia Yachi",
  },
  description:
    "Portafolio de Alicia Noemi Yachi Bada, estudiante de Diseño y Desarrollo de Software en TECSUP (Trujillo, Perú). Proyectos web, móviles y soluciones digitales.",
  keywords: [
    "Alicia Yachi",
    "Desarrolladora de Software",
    "Full-stack",
    "Mobile",
    "React",
    "Next.js",
    "Kotlin",
    "TECSUP",
    "Trujillo",
    "Perú",
  ],
  openGraph: {
    title: "Alicia Yachi | Portafolio de Desarrollo de Software",
    description:
      "Construyo aplicaciones web y móviles completas, desde la idea hasta que un usuario real las usa.",
    type: "website",
    locale: "es_PE",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${display.variable} ${script.variable} ${body.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
