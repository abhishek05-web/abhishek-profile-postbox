import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { Mail } from "lucide-react";

import { profile } from "@/content/site";
import { cn } from "@/lib/utils";

export function SocialLinks({ className, withEmail = false }: { className?: string; withEmail?: boolean }) {
  const items = [
    { label: "LinkedIn", href: profile.linkedin, Icon: FaLinkedinIn },
    { label: "GitHub", href: profile.github, Icon: FaGithub },
    ...(withEmail ? [{ label: "Email", href: `mailto:${profile.email}`, Icon: Mail }] : []),
  ];
  return (
    <ul className={cn("flex items-center gap-3", className)}>
      {items.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            aria-label={label}
            className="glass flex size-11 items-center justify-center rounded-full text-foreground transition-all hover:-translate-y-0.5 hover:border-cyan/60 hover:text-cyan hover:shadow-glow focus-visible:outline-2 focus-visible:outline-ring"
          >
            <Icon className="size-5" aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}
