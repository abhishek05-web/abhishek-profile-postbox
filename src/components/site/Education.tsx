import { BrainCircuit, CalendarDays, GraduationCap, School } from "lucide-react";

import { education } from "@/content/site";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

// A small decorative neural-network drawing.
function NeuralNet() {
  const layers = [
    [30, 70, 110],
    [15, 50, 85, 120],
    [30, 70, 110],
    [70],
  ];
  const x = (i: number) => 20 + i * 60;
  return (
    <svg viewBox="0 0 220 135" aria-hidden className="h-full w-full">
      {layers.slice(0, -1).flatMap((layer, i) =>
        layer.flatMap((y1) =>
          (layers[i + 1] ?? []).map((y2) => (
            <line
              key={`${i}-${y1}-${y2}`}
              x1={x(i)}
              y1={y1}
              x2={x(i + 1)}
              y2={y2}
              className="stroke-primary/40"
              strokeWidth="0.8"
            />
          )),
        ),
      )}
      {layers.flatMap((layer, i) =>
        layer.map((y) => (
          <circle
            key={`${i}-${y}`}
            cx={x(i)}
            cy={y}
            r="5"
            className={i % 2 === 0 ? "fill-cyan" : "fill-violet"}
          />
        )),
      )}
    </svg>
  );
}

export function Education() {
  return (
    <section id="education" className="relative bg-surface/60 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="Education" title="Learning the foundations of intelligent systems." />

        <div className="relative mx-auto mt-14 max-w-4xl pl-10 sm:pl-14">
          <div aria-hidden className="bg-brand absolute top-2 bottom-2 left-3 w-px sm:left-5" />
          <Reveal>
            <span
              aria-hidden
              className="bg-brand absolute top-8 left-0 flex size-7 items-center justify-center rounded-full shadow-glow sm:left-2"
            >
              <span className="size-2.5 rounded-full bg-background" />
            </span>

            <article className="glass gradient-border overflow-hidden rounded-3xl">
              <div className="grid gap-0 md:grid-cols-[1.3fr_0.7fr]">
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-sm text-muted-foreground">
                      <CalendarDays className="size-4" aria-hidden />
                      {education.duration}
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full bg-success/15 px-3 py-1 text-sm font-medium text-success">
                      <span className="size-2 rounded-full bg-success" aria-hidden />
                      {education.status}
                    </span>
                  </div>

                  <h3 className="mt-5 flex items-start gap-3 text-2xl font-bold sm:text-3xl">
                    <GraduationCap className="mt-1 size-7 shrink-0 text-cyan" aria-hidden />
                    {education.degree}
                  </h3>
                  <p className="mt-4 flex items-start gap-3 text-base text-muted-foreground sm:text-lg">
                    <School className="mt-0.5 size-5 shrink-0" aria-hidden />
                    {education.institution}
                  </p>
                </div>

                <div className="bg-soft relative flex flex-col justify-between gap-4 border-t border-border p-6 sm:p-8 md:border-t-0 md:border-l">
                  <div className="h-28">
                    <NeuralNet />
                  </div>
                  <div>
                    <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-cyan">
                      <BrainCircuit className="size-4" aria-hidden />
                      Specialization
                    </p>
                    <p className="text-gradient mt-2 font-display text-xl font-bold sm:text-2xl">
                      {education.specialization}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
