import type { ComponentType } from "react";
import { FaJava } from "react-icons/fa";
import { SiC, SiHtml5, SiNodedotjs, SiPython } from "react-icons/si";
import { Crown, Megaphone, MessagesSquare, Users } from "lucide-react";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type Skill = { name: string; Icon: ComponentType<{ className?: string }> };

const groups: { title: string; skills: Skill[] }[] = [
  {
    title: "Programming Languages",
    skills: [
      { name: "C", Icon: SiC },
      { name: "Java", Icon: FaJava },
      { name: "Python", Icon: SiPython },
    ],
  },
  {
    title: "Web Technologies",
    skills: [
      { name: "HTML", Icon: SiHtml5 },
      { name: "Node.js", Icon: SiNodedotjs },
    ],
  },
  {
    title: "Professional and Soft Skills",
    skills: [
      { name: "Teamwork", Icon: Users },
      { name: "Communication", Icon: MessagesSquare },
      { name: "Marketing", Icon: Megaphone },
      { name: "Leadership", Icon: Crown },
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Skills & Expertise"
          title="The tools and strengths I'm building with."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {groups.map((group, i) => (
            <Reveal key={group.title} delay={i * 100} className="h-full">
              <div className="glass gradient-border h-full rounded-3xl p-6 sm:p-7">
                <h3 className="text-xl font-semibold">{group.title}</h3>
                <ul className="mt-6 grid grid-cols-2 gap-3">
                  {group.skills.map(({ name, Icon }) => (
                    <li
                      key={name}
                      className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-secondary/50 px-3 py-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-cyan/50 hover:bg-accent hover:shadow-glow"
                    >
                      <Icon className="size-9 text-cyan transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
                      <span className="font-display text-sm font-medium">{name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
