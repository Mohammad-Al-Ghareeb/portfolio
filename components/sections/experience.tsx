"use client";

import { useI18n } from "@/lib/i18n";
import { Reveal } from "../ui/reveal";
import { SectionHeading } from "../ui/section-heading";

export function Experience() {
  const { t } = useI18n();

  return (
    <section id="experience" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading kicker={t.experience.kicker} title={t.experience.title} />

        <ol className="relative">
          <span
            aria-hidden
            className="absolute inset-y-2 start-[9px] w-px bg-gradient-to-b from-accent/50 via-border to-transparent"
          />

          {t.experience.items.map((job, index) => (
            <li key={`${job.company}-${index}`} className="relative ps-9 pb-6 last:pb-0">
              <span className="absolute start-0 top-6 grid h-[19px] w-[19px] place-items-center rounded-full border border-border bg-background">
                <span className="h-[7px] w-[7px] rounded-full bg-gradient-to-br from-accent to-accent-2" />
              </span>

              <Reveal delay={Math.min(index, 3) * 0.06}>
                <div className="rounded-2xl border border-border bg-surface p-5 transition duration-300 hover:border-accent/40 hover:shadow-soft sm:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-base font-semibold sm:text-lg">{job.company}</h3>
                    <span className="rounded-full border border-border px-2.5 py-0.5 text-[11px] text-muted">
                      {job.type}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-accent">{job.role}</p>

                  <ul className="mt-4 space-y-2">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                        <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-muted/60" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
