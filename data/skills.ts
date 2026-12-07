import { IconType } from "react-icons";
import {
  SiPython,
  SiKotlin,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiDjango,
  SiLaravel,
  SiSpringboot,
  SiJetpackcompose,
  SiMysql,
  SiMongodb,
  SiFigma,
  SiGit,
  SiVercel,
  SiNetlify,
} from "react-icons/si";
import { FaJava, FaDatabase } from "react-icons/fa";
import { GrOracle } from "react-icons/gr";
import {
  LuLayoutTemplate,
  LuNetwork,
  LuRefreshCw,
  LuKanban,
  LuLightbulb,
  LuSettings,
  LuBookOpen,
  LuPresentation,
  LuFlaskConical,
  LuCircleCheck,
  LuBug,
  LuPalette,
} from "react-icons/lu";

export interface SkillItem {
  name: string;
  icon: IconType;
}

export interface SkillGroup {
  id: string;
  title: { es: string; en: string };
  items: SkillItem[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: { es: "Lenguajes", en: "Languages" },
    items: [
      { name: "Java", icon: FaJava },
      { name: "Python", icon: SiPython },
      { name: "Kotlin", icon: SiKotlin },
      { name: "SQL", icon: FaDatabase },
      { name: "JavaScript", icon: SiJavascript },
    ],
  },
  {
    id: "web-mobile",
    title: { es: "Web y móvil", en: "Web & Mobile" },
    items: [
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: SiCss },
      { name: "JavaScript", icon: SiJavascript },
      { name: "React", icon: SiReact },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express", icon: SiExpress },
      { name: "Django", icon: SiDjango },
      { name: "Laravel", icon: SiLaravel },
      { name: "Spring Boot", icon: SiSpringboot },
      { name: "Jetpack Compose", icon: SiJetpackcompose },
    ],
  },
  {
    id: "databases",
    title: { es: "Bases de datos", en: "Databases" },
    items: [
      { name: "MySQL", icon: SiMysql },
      { name: "Oracle SQL Developer", icon: GrOracle },
      { name: "MongoDB", icon: SiMongodb },
    ],
  },
  {
    id: "design",
    title: { es: "Diseño y modelado", en: "Design & Modeling" },
    items: [
      { name: "Figma", icon: SiFigma },
      { name: "UI/UX", icon: LuLayoutTemplate },
      { name: "UML", icon: LuNetwork },
      { name: "Canva", icon: LuPalette },
    ],
  },
  {
    id: "methodologies",
    title: { es: "Metodologías", en: "Methodologies" },
    items: [
      { name: "Scrum", icon: LuRefreshCw },
      { name: "Kanban", icon: LuKanban },
      { name: "Design Thinking", icon: LuLightbulb },
      { name: "ITIL v3", icon: LuSettings },
      { name: "PMBOK", icon: LuBookOpen },
      { name: "Business Model Canvas", icon: LuPresentation },
    ],
  },
  {
    id: "tools",
    title: { es: "Calidad y despliegue", en: "QA & Deployment" },
    items: [
      { name: "Git / GitHub", icon: SiGit },
      { name: "Testing (Unitarias e Integración)", icon: LuFlaskConical },
      { name: "Validaciones", icon: LuCircleCheck },
      { name: "Resolución de bugs", icon: LuBug },
      { name: "Vercel", icon: SiVercel },
      { name: "Netlify", icon: SiNetlify },
    ],
  },
];