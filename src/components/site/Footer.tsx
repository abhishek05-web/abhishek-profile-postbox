import { navLinks, profile } from "@/content/site";

import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="relative border-t border-border py-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_auto]">
          <div>
            <p className="font-display text-2xl font-bold">{profile.name}</p>
            <p className="mt-2 text-sm text-muted-foreground">
              AI & Machine Learning Student · Aspiring Software Developer · Studentpreneur
            </p>
            <p className="text-gradient mt-5 font-display text-lg font-semibold">
              {profile.tagline}
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              Quick links
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm transition-colors hover:text-cyan">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              Get in touch
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-4 block text-sm transition-colors hover:text-cyan"
            >
              {profile.email}
            </a>
            <SocialLinks className="mt-4" />
          </div>
        </div>

        <p className="mt-12 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          © 2026 {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
