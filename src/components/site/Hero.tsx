import { ArrowDown, ArrowRight, BrainCircuit, GraduationCap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { profile } from "@/content/site";

import { ParticleField } from "./ParticleField";
import { ProfilePhoto } from "./ProfilePhoto";
import { SocialLinks } from "./SocialLinks";

export function Hero() {
  const nameWords = profile.name.split(" ");

  return (
    <section id="top" className="relative flex min-h-svh items-center overflow-hidden pt-24 pb-16">
      {/* Animated backdrop */}
      <div aria-hidden className="absolute inset-0">
        <div className="bg-grid absolute inset-0" />
        <div className="animate-float-slow absolute -top-32 -left-24 size-[28rem] rounded-full bg-primary/25 blur-[120px]" />
        <div className="animate-float absolute top-1/3 -right-32 size-[30rem] rounded-full bg-violet/25 blur-[130px]" />
        <div className="animate-float-slow absolute -bottom-40 left-1/3 size-[24rem] rounded-full bg-cyan/15 blur-[120px]" />
        <ParticleField />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p
            className="glass animate-rise inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-sm font-medium"
            style={{ animationDelay: "0ms" }}
          >
            <span className="animate-pulse-dot size-2.5 rounded-full bg-success" aria-hidden />
            {profile.availability}
          </p>

          <p
            className="animate-rise mt-8 font-display text-lg text-muted-foreground"
            style={{ animationDelay: "120ms" }}
          >
            Hello, I'm
          </p>
          <h1 className="mt-2 text-5xl leading-[1.02] font-bold sm:text-7xl lg:text-[5.25rem]">
            {nameWords.map((word, i) => (
              <span
                key={word}
                className="animate-rise mr-[0.25em] inline-block"
                style={{ animationDelay: `${220 + i * 160}ms` }}
              >
                {word}
              </span>
            ))}
          </h1>
          <p
            className="text-gradient animate-rise animate-gradient mt-4 font-display text-2xl font-semibold sm:text-4xl"
            style={{ animationDelay: "560ms" }}
          >
            {profile.headline}
          </p>

          <ul
            className="animate-rise mt-7 flex flex-wrap gap-2"
            style={{ animationDelay: "680ms" }}
          >
            {profile.titles.map((title) => (
              <li
                key={title}
                className="rounded-full border border-border bg-secondary/60 px-3.5 py-1.5 text-sm text-foreground"
              >
                {title}
              </li>
            ))}
          </ul>

          <p
            className="animate-rise mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={{ animationDelay: "780ms" }}
          >
            {profile.intro}
          </p>

          <div
            className="animate-rise mt-9 flex flex-wrap items-center gap-4"
            style={{ animationDelay: "880ms" }}
          >
            <Button asChild variant="hero" size="xl">
              <a href="#projects">
                Explore My Work <ArrowDown />
              </a>
            </Button>
            <Button asChild variant="glass" size="xl">
              <a href="#contact">
                Let's Connect <ArrowRight />
              </a>
            </Button>
            <SocialLinks className="sm:ml-2" />
          </div>
        </div>

        <div
          className="animate-rise relative mx-auto w-full max-w-sm lg:max-w-none"
          style={{ animationDelay: "400ms" }}
        >
          <div
            aria-hidden
            className="bg-brand absolute -inset-6 rounded-[3rem] opacity-25 blur-3xl"
          />
          <ProfilePhoto priority className="relative aspect-[4/5] w-full shadow-glow-violet" />
          <div className="glass animate-float absolute -left-4 top-10 flex items-center gap-3 rounded-2xl px-4 py-3 sm:-left-10">
            <BrainCircuit className="size-6 text-cyan" aria-hidden />
            <div>
              <p className="font-display text-sm font-semibold">AI & ML</p>
              <p className="text-xs text-muted-foreground">Specialization</p>
            </div>
          </div>
          <div className="glass animate-float-slow absolute -right-3 bottom-12 flex items-center gap-3 rounded-2xl px-4 py-3 sm:-right-8">
            <GraduationCap className="size-6 text-violet" aria-hidden />
            <div>
              <p className="font-display text-sm font-semibold">B.Tech</p>
              <p className="text-xs text-muted-foreground">2025–2029</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
