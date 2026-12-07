export interface SkillGroup {
  id: string;
  title: { es: string; en: string };
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: { es: "Lenguajes", en: "Languages" },
    items: ["Java", "Python", "Kotlin", "SQL", "JavaScript"],
  },
  {
    id: "web-mobile",
    title: { es: "Web y móvil", en: "Web & Mobile" },
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Node.js",
      "Express",
      "Django",
      "Laravel",
      "Spring Boot",
      "Jetpack Compose",
    ],
  },
  {
    id: "databases",
    title: { es: "Bases de datos", en: "Databases" },
    items: ["MySQL", "Oracle SQL Developer", "MongoDB"],
  },
  {
    id: "design",
    title: { es: "Diseño y modelado", en: "Design & Modeling" },
    items: ["Figma", "UI/UX", "UML", "Canva"],
  },
  {
    id: "methodologies",
    title: { es: "Metodologías", en: "Methodologies" },
    items: ["Scrum", "Kanban", "Design Thinking", "ITIL v3", "PMBOK", "Business Model Canvas"],
  },
  {
    id: "tools",
    title: { es: "Calidad y despliegue", en: "QA & Deployment" },
    items: [
      "Git / GitHub",
      "Testing (Unitarias e Integración)",
      "Validaciones",
      "Resolución de bugs",
      "Vercel",
      "Netlify",
    ],
  },
];
