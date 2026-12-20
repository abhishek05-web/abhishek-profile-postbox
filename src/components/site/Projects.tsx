import { ArrowUpRight, Check, ShieldCheck, Target } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import civicfix from "@/assets/project-civicfix.jpg.asset.json";
import exam from "@/assets/project-exam.jpg.asset.json";
import tourism from "@/assets/project-tourism.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { profile, projects } from "@/content/site";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const thumbnails: Record<string, string> = {
  tourism: tourism.url,
  civicfix: civicfix.url,
  exam: exam.url,
};

export function Projects() {
  return (
    <section id="projects" className="relative bg-surface/60 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="My Work"
          title="Projects that turn ideas into something real."
          description="Three projects built to solve everyday problems in travel, civic life and education."
        />

        <div className="mt-16 space-y-10">
          {projects.map((project, i) => (
            <Reveal key={project.id}>
              <article className="glass gradient-border group grid overflow-hidden rounded-3xl lg:grid-cols-2">
                <div
                  className={cn(
                    "relative min-h-64 overflow-hidden lg:min-h-full",
                    i % 2 === 1 && "lg:order-2",
                  )}
                >
                  <img
                    src={thumbnails[project.id]}
                    alt={`Illustration for ${project.name}`}
                    width={1536}
                    height={960}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div aria-hidden className="absolute inset-0 bg-linear-to-t from-background/70 to-transparent" />
                  <span className="text-gradient absolute bottom-4 left-5 font-display text-6xl font-bold opacity-90">
                    {project.index}
                  </span>
                </div>

                <div className="flex flex-col p-6 sm:p-9">
                  <p className="text-sm font-medium uppercase tracking-widest text-cyan">
                    {project.subtitle}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold sm:text-3xl">{project.name}</h3>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{project.description}</p>

                  <ul className="mt-5 space-y-2">
                    {project.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-foreground/90">
                        <Check className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden />
                        {point}
                      </li>
                    ))}
                  </ul>

                  {project.special ? (
                    <div className="bg-soft mt-6 rounded-2xl border border-border p-4">
                      <p className="flex items-center gap-2 font-display text-sm font-semibold">
                        <ShieldCheck className="size-4 text-cyan" aria-hidden />
                        Special feature
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {project.special}
                      </p>
                    </div>
                  ) : null}

                  <p className="mt-6 flex items-start gap-2.5 text-sm">
                    <Target className="mt-0.5 size-4 shrink-0 text-violet" aria-hidden />
                    <span>
                      <span className="font-semibold">Objective: </span>
                      <span className="text-muted-foreground">{project.objective}</span>
                    </span>
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs text-muted-foreground"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button asChild variant="hero" className="rounded-full">
                      <a
                        href={project.demoUrl ?? project.repoUrl ?? profile.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View Project: ${project.name}`}
                      >
                        View Project <ArrowUpRight />
                      </a>
                    </Button>
                    <Button asChild variant="glass" className="rounded-full">
                      <a
                        href={project.repoUrl ?? profile.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`GitHub for ${project.name}`}
                      >
                        <FaGithub aria-hidden /> GitHub
                      </a>
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
