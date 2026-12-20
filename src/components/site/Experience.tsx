import { Check, Quote, Trophy, Users } from "lucide-react";

import { experience } from "@/content/site";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const icons = [Users, Trophy];

export function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Hackathons & Experience"
          title="Experience, Challenges & Learning"
          description="I'm a fresher actively exploring the technology industry and building practical experience, one challenge at a time."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {experience.map((item, i) => {
            const Icon = icons[i] ?? Users;
            return (
              <Reveal key={item.title} delay={i * 120} className="h-full">
                <article className="glass gradient-border h-full rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1 sm:p-8">
                  <span className="bg-brand flex size-14 items-center justify-center rounded-2xl text-primary-foreground shadow-glow">
                    <Icon className="size-7" aria-hidden />
                  </span>
                  <h3 className="mt-6 text-2xl font-bold">{item.title}</h3>
                  <ul className="mt-5 space-y-3">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-muted-foreground">
                        <Check className="mt-1 size-4 shrink-0 text-cyan" aria-hidden />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10">
          <figure className="bg-soft relative overflow-hidden rounded-3xl border border-border px-6 py-10 text-center sm:px-12">
            <Quote aria-hidden className="mx-auto size-8 text-cyan" />
            <blockquote className="mx-auto mt-4 max-w-3xl font-display text-2xl font-semibold text-balance sm:text-3xl">
              "Every challenge is an opportunity to learn, innovate, and improve."
            </blockquote>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
