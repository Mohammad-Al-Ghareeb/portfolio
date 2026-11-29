"use client";

import { motion } from "framer-motion";
import { profile } from "@/lib/content";
import { useI18n } from "@/lib/i18n";
import { ArrowUpRightIcon, MailIcon, PhoneIcon } from "../ui/icons";
import { Reveal } from "../ui/reveal";

export function Contact() {
  const { t } = useI18n();

  return (
    <section id="contact" className="scroll-mt-24 pb-16 pt-4 sm:pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-surface px-6 py-12 text-center sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute inset-0 -z-0">
              <motion.div
                animate={{ x: [0, 40, 0], y: [0, -20, 0] }}
                transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-24 start-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-accent/20 blur-[90px]"
              />
              <motion.div
                animate={{ x: [0, -30, 0], y: [0, 25, 0] }}
                transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-24 end-0 h-56 w-56 rounded-full bg-accent-2/20 blur-[90px]"
              />
            </div>

            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                {t.contact.kicker}
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{t.contact.title}</h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted">
                {t.contact.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-2 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/20 transition hover:opacity-95"
                >
                  <MailIcon className="h-4 w-4" />
                  {t.contact.emailLabel}
                </a>
                <a
                  href={`tel:${profile.phone}`}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-5 py-3 text-sm font-semibold transition hover:border-accent/50 hover:text-accent"
                >
                  <PhoneIcon className="h-4 w-4" />
                  <span dir="ltr">{profile.phoneLabel}</span>
                </a>
              </div>

              <p className="mt-3 text-sm text-muted">
                <a href={`mailto:${profile.email}`} dir="ltr" className="hover:text-foreground">
                  {profile.email}
                </a>
              </p>

              <div className="mt-10 border-t border-border pt-6">
                <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                  {t.contact.socialsLabel}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {t.contact.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-sm text-muted transition hover:border-accent/50 hover:text-accent"
                    >
                      {social.label}
                      <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
