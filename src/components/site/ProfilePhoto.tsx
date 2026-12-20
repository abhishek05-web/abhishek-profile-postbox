import { UserRound } from "lucide-react";

import { profile } from "@/content/site";
import { cn } from "@/lib/utils";

// Shows the real profile picture once one is set; until then a clearly marked placeholder.
export function ProfilePhoto({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <div className={cn("gradient-border overflow-hidden rounded-[2rem] bg-surface", className)}>
      {profile.photoUrl ? (
        <img
          src={profile.photoUrl}
          alt={`Portrait of ${profile.name}`}
          className="h-full w-full object-cover"
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
        />
      ) : (
        <div
          role="img"
          aria-label="Profile photo placeholder"
          className="bg-soft flex h-full w-full flex-col items-center justify-center gap-4 p-6 text-center"
        >
          <span className="flex size-24 items-center justify-center rounded-full border border-dashed border-cyan/60 text-cyan">
            <UserRound className="size-12" aria-hidden />
          </span>
          <span className="font-display text-lg font-semibold">Profile photo</span>
          <span className="rounded-full border border-border px-3 py-1 text-xs uppercase tracking-widest text-muted-foreground">
            Placeholder · coming soon
          </span>
        </div>
      )}
    </div>
  );
}
