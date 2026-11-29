"use client";

import { useI18n } from "@/lib/i18n";
import { Reveal } from "../ui/reveal";
import { SectionHeading } from "../ui/section-heading";

export function Skills() {
  const { t } = useI18n();

  return (
    <section id="skills" className="scroll-mt-24 border-y border-border bg-surface/30 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading kicker={t.skills.kicker} title={t.skills.title} />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.skills.groups.map((group, index) => (
            <Reveal key={group.title} delay={(index % 3) * 0.08}>
              <div className="group h-full rounded-2xl border border-border bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-soft">
                <div className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-gradient-to-br from-accent to-accent-2" />
                  <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-foreground">
                    {group.title}
                  </h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-border bg-surface-2/60 px-3 py-1 text-[13px] text-muted transition group-hover:border-border"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
