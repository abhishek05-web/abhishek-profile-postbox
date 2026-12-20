import { ArrowRight, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { goals } from "@/content/site";

import { Reveal } from "./Reveal";

export function Goals() {
  return (
    <section id="goals" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="glass gradient-border relative overflow-hidden rounded-[2rem] p-7 sm:p-12">
            <div aria-hidden className="absolute -top-24 -right-24 size-72 rounded-full bg-primary/25 blur-[100px]" />
            <div className="relative grid gap-10 lg:grid-cols-2 lg:gap-14">
              <div>
                <p className="font-display text-sm font-medium uppercase tracking-[0.25em] text-cyan">
                  Opportunities & Career Goals
                </p>
                <h2 className="mt-3 text-3xl font-bold text-balance sm:text-4xl md:text-5xl">
                  Ready to Learn. Ready to Build. <span className="text-gradient">Ready to Grow.</span>
                </h2>
                <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
                  I am currently looking for internship opportunities where I can gain practical
                  experience, explore my capabilities, improve my technical skills, and contribute
                  to real-world projects.
                </p>
                <Button asChild variant="hero" size="xl" className="mt-8">
                  <a href="#contact">
                    Let's Work Together <ArrowRight />
                  </a>
                </Button>
              </div>

              <ul className="grid content-center gap-3">
                {goals.map((goal) => (
                  <li
                    key={goal}
                    className="flex items-center gap-3 rounded-2xl border border-border bg-secondary/50 px-4 py-3.5 transition-colors hover:border-cyan/50"
                  >
                    <Sparkles className="size-5 shrink-0 text-cyan" aria-hidden />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
