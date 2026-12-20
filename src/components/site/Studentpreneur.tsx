import { Cpu, Crown, Lightbulb, Rocket, Users } from "lucide-react";

import { Reveal } from "./Reveal";

const orbit = [
  { Icon: Rocket, label: "Entrepreneurship", position: "top-0 left-1/2 -translate-x-1/2" },
  { Icon: Cpu, label: "Technology", position: "top-1/2 right-0 -translate-y-1/2" },
  { Icon: Crown, label: "Leadership", position: "bottom-0 left-1/2 -translate-x-1/2" },
  { Icon: Users, label: "Collaboration", position: "top-1/2 left-0 -translate-y-1/2" },
];

export function Studentpreneur() {
  return (
    <section id="studentpreneur" className="relative overflow-hidden bg-surface/60 py-24 sm:py-32">
      <div aria-hidden className="absolute top-1/2 left-1/2 size-[40rem] -translate-1/2 rounded-full bg-violet/15 blur-[140px]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal>
          <p className="font-display text-sm font-medium uppercase tracking-[0.25em] text-cyan">
            Studentpreneur
          </p>
          <h2 className="mt-3 text-3xl font-bold text-balance sm:text-4xl md:text-5xl">
            Think Like an Innovator. <span className="text-gradient">Build Like an Entrepreneur.</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
            As a studentpreneur, I believe innovation begins with an idea and grows through
            execution. I enjoy exploring opportunities, understanding real-world problems,
            collaborating with people, and developing solutions that create value.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div aria-hidden className="relative mx-auto aspect-square w-full max-w-sm">
            <div className="animate-spin-slow absolute inset-6 rounded-full border border-dashed border-primary/50" />
            <div className="absolute inset-20 rounded-full border border-violet/40" />
            <div className="bg-brand animate-gradient animate-float absolute top-1/2 left-1/2 flex size-28 -translate-1/2 items-center justify-center rounded-full shadow-glow">
              <Lightbulb className="size-12 text-primary-foreground" />
            </div>
            {orbit.map(({ Icon, label, position }) => (
              <div
                key={label}
                className={`glass absolute ${position} flex flex-col items-center gap-1 rounded-2xl px-3 py-2.5`}
              >
                <Icon className="size-6 text-cyan" />
                <span className="text-xs text-muted-foreground">{label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
