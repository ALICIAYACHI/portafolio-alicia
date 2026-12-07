"use client";
import Reveal from "./Reveal";
import AboutPanel from "./panels/AboutPanel";
import ProjectsPanel from "./panels/ProjectsPanel";
import SkillsPanel from "./panels/SkillsPanel";
import TimelinePanel from "./panels/TimelinePanel";
import EducationPanel from "./panels/EducationPanel";
import ContactPanel from "./panels/ContactPanel";

export default function BentoGrid() {
  return (
    <div className="mx-auto mt-10 max-w-6xl space-y-12 px-4">
      <Reveal>
        <AboutPanel />
      </Reveal>

      <Reveal>
        <ProjectsPanel />
      </Reveal>

      <Reveal>
        <SkillsPanel />
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal>
          <TimelinePanel />
        </Reveal>
        <Reveal delay={0.08}>
          <EducationPanel />
        </Reveal>
      </div>

      <Reveal>
        <ContactPanel />
      </Reveal>
    </div>
  );
}
