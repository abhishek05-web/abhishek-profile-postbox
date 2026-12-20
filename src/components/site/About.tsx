import { Crown, Lightbulb, Puzzle, Rocket, TrendingUp, Users } from "lucide-react";

import { aboutParagraphs } from "@/content/site";

import { ProfilePhoto } from "./ProfilePhoto";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const qualities = [
  { label: "Innovation and Creativity", Icon: Lightbulb },
  { label: "Problem Solving", Icon: Puzzle },
  { label: "Continuous Learning", Icon: TrendingUp },
  { label: "Team Collaboration", Icon: Users },
  { label: "Leadership", Icon: Crown },
  { label: "Entrepreneurial Mindset", Icon: Rocket },
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal className="relative mx-auto w-full max-w-xs lg:max-w-none">
            <div aria-hidden className="bg-brand absolute -inset-4 rounded-[2.5rem] opacity-20 blur-2xl" />
            <ProfilePhoto className="relative aspect-square w-full" />
          </Reveal>

          <div>
            <SectionHeading align="left" eyebrow="About Me" title="Curious, creative, and driven to build." />
            <Reveal delay={100} className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Reveal>
          </div>
        </div>

        <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {qualities.map(({ label, Icon }, i) => (
            <li key={label}>
              <Reveal delay={i * 70}>
                <div className="glass gradient-border group flex items-center gap-4 rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1">
                  <span className="bg-soft flex size-12 shrink-0 items-center justify-center rounded-xl text-cyan transition-transform duration-300 group-hover:scale-110">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <h3 className="text-lg font-semibold">{label}</h3>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
