"use client";

import { marqueeItems } from "@/lib/content";

export function TechMarquee() {
  return (
    <div className="marquee-mask relative overflow-hidden border-y border-border bg-surface/40 py-4">
      <div className="flex w-max animate-marquee items-center gap-10">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-10" aria-hidden={copy === 1}>
            {marqueeItems.map((tech) => (
              <span key={tech} className="flex items-center gap-10">
                <span className="whitespace-nowrap text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                  {tech}
                </span>
                <span className="h-1 w-1 rounded-full bg-accent/60" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
