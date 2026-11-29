"use client";

import { useI18n } from "@/lib/i18n";
import { Reveal } from "../ui/reveal";
import { SectionHeading } from "../ui/section-heading";

export function Education() {
  const { t } = useI18n();

  const cards = [
    { ...t.education.degree, icon: "🎓" },
    { ...t.education.award, icon: "🥉" },
  ];

  return (
    <section id="education" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading kicker={t.education.kicker} title={t.education.title} />

        <div className="grid gap-5 md:grid-cols-2">
          {cards.map((card, index) => (
            <Reveal key={card.title} delay={index * 0.08}>
              <div className="flex h-full items-start gap-4 rounded-2xl border border-border bg-surface p-6 transition duration-300 hover:border-accent/40 hover:shadow-soft">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-surface-2 text-xl">
                  {card.icon}
                </span>
                <div>
                  <h3 className="text-base font-semibold leading-snug">{card.title}</h3>
                  <p className="mt-1.5 text-sm text-muted">{card.org}</p>
                  <p className="mt-3 inline-flex rounded-full border border-border px-2.5 py-0.5 text-[11px] text-muted">
                    {card.meta}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-4 rounded-2xl border border-border bg-surface p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">
              {t.education.languages.title}
            </h3>
            <div className="flex flex-wrap gap-6">
              {t.education.languages.items.map((language) => (
                <div key={language.label} className="flex items-center gap-2 text-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-accent to-accent-2" />
                  <span className="font-medium">{language.label}</span>
                  <span className="text-muted">— {language.value}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
