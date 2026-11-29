"use client";

import { useI18n } from "@/lib/i18n";
import { Reveal } from "../ui/reveal";
import { SectionHeading } from "../ui/section-heading";

export function About() {
  const { t } = useI18n();

  return (
    <section id="about" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading kicker={t.about.kicker} title={t.about.title} />

        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
          <div className="space-y-5">
            {t.about.paragraphs.map((paragraph, index) => (
              <Reveal key={index} delay={index * 0.08}>
                <p className="text-base leading-relaxed text-muted sm:text-[1.05rem]">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15}>
            <div className="card rounded-2xl p-6">
              <dl className="divide-y divide-border">
                {t.about.facts.map((fact) => (
                  <div key={fact.label} className="flex items-baseline justify-between gap-4 py-3 first:pt-0 last:pb-0">
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                      {fact.label}
                    </dt>
                    <dd className="text-end text-sm font-medium">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
