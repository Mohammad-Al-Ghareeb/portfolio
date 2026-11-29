"use client";

import { motion, type Variants } from "framer-motion";
import { profile } from "@/lib/content";
import { useI18n } from "@/lib/i18n";
import { ArrowUpRightIcon, MailIcon, MapPinIcon, PhoneIcon } from "../ui/icons";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

export function Hero() {
  const { t } = useI18n();

  return (
    <section className="relative overflow-hidden pt-28 pb-14 sm:pt-36 sm:pb-20">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 opacity-60" />
        <motion.div
          animate={{ x: [0, 60, 0], y: [0, -40, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 end-[-6rem] h-[26rem] w-[26rem] rounded-full bg-accent/25 blur-[110px]"
        />
        <motion.div
          animate={{ x: [0, -50, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-10rem] start-[-6rem] h-[24rem] w-[24rem] rounded-full bg-accent-2/25 blur-[110px]"
        />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr]">
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.span
              variants={item}
              className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              {t.hero.badge}
            </motion.span>

            <motion.p
              variants={item}
              className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-muted"
            >
              {t.hero.eyebrow}
            </motion.p>

            <motion.h1
              variants={item}
              className="mt-3 text-4xl font-bold leading-[1.1] tracking-tight sm:text-6xl"
            >
              {t.hero.name}
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-5 max-w-xl bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-xl font-semibold leading-snug text-transparent sm:text-2xl"
            >
              {t.hero.headline}
            </motion.p>

            <motion.p variants={item} className="mt-5 max-w-xl text-base leading-relaxed text-muted">
              {t.hero.intro}
            </motion.p>

            <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-2 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/20 transition hover:opacity-95"
              >
                {t.hero.primaryCta}
                <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-5 py-3 text-sm font-semibold text-foreground transition hover:border-accent/50 hover:text-accent"
              >
                {t.hero.secondaryCta}
              </a>
            </motion.div>

            <motion.dl variants={item} className="mt-10 grid max-w-xl grid-cols-2 gap-4 sm:grid-cols-4">
              {t.hero.stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-border bg-surface/50 p-3">
                  <dt className="text-xl font-bold text-foreground sm:text-2xl">{stat.value}</dt>
                  <dd className="mt-1 text-[11px] leading-snug text-muted">{stat.label}</dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-sm lg:max-w-none"
          >
            <div className="absolute -inset-5 -z-10 rounded-[2.75rem] bg-gradient-to-br from-accent/20 via-transparent to-accent-2/20 blur-2xl" />

            <div className="gradient-border rounded-[2rem] p-px shadow-soft">
              <div className="rounded-[calc(2rem-1px)] bg-surface p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-accent to-accent-2 text-2xl font-bold text-white">
                    {t.hero.monogram}
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-[11px] text-muted">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    {t.hero.badge}
                  </span>
                </div>

                <div className="mt-6">
                  <h2 className="text-lg font-semibold">{t.hero.role}</h2>
                  <p className="mt-1 text-sm text-muted">{t.hero.cardNote}</p>
                </div>

                <div className="mt-6 space-y-3 border-t border-border pt-5 text-sm">
                  <div className="flex items-center gap-2.5 text-muted">
                    <MapPinIcon className="h-4 w-4 text-accent" />
                    {t.hero.location}
                  </div>
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-2.5 text-muted transition hover:text-foreground"
                  >
                    <MailIcon className="h-4 w-4 text-accent" />
                    <span dir="ltr">{profile.email}</span>
                  </a>
                  <a
                    href={`tel:${profile.phone}`}
                    className="flex items-center gap-2.5 text-muted transition hover:text-foreground"
                  >
                    <PhoneIcon className="h-4 w-4 text-accent" />
                    <span dir="ltr">{profile.phoneLabel}</span>
                  </a>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-5">
                  {["Next.js", "Nest.js", "MongoDB", "TypeScript"].map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-surface-2 px-2.5 py-1 text-[11px] font-medium text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 start-[-0.75rem] rounded-xl border border-border bg-surface px-3 py-2 text-[11px] font-semibold shadow-soft"
            >
              4+ yrs experience
            </motion.div>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-6 end-[-0.75rem] rounded-xl border border-border bg-surface px-3 py-2 text-[11px] font-semibold shadow-soft"
            >
              🥉 Bronze · APC
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
