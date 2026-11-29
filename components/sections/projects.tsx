"use client";

import { useI18n } from "@/lib/i18n";
import { Reveal } from "../ui/reveal";
import { SectionHeading } from "../ui/section-heading";

export function Projects() {
  const { t } = useI18n();

  return (
    <section id="projects" className="scroll-mt-24 border-y border-border bg-surface/30 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading kicker={t.projects.kicker} title={t.projects.title} description={t.projects.subtitle} />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.projects.items.map((project, index) => (
            <Reveal key={project.name} delay={(index % 3) * 0.07}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/45 hover:shadow-soft">
                <span
                  aria-hidden
                  className="pointer-events-none absolute -end-10 -top-10 h-24 w-24 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="flex items-start justify-between gap-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                    {project.kind}
                  </p>
                  <span className="text-[11px] font-medium tabular-nums text-muted/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-3 flex items-center gap-2 text-lg font-semibold">
                  {project.name}
                  {project.graduation ? (
                    <span className="rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 text-[10px] font-medium text-accent">
                      {t.projects.graduation}
                    </span>
                  ) : null}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>

                <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border bg-surface-2/70 px-2 py-0.5 text-[11px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
