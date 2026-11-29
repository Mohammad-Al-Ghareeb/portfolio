"use client";

import { useI18n } from "@/lib/i18n";

export function SiteFooter() {
  const { t, locale } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-center sm:flex-row sm:px-8 sm:text-start">
        <p className="text-sm text-muted">
          © {year} {locale === "ar" ? "محمد الغريب" : "Mohammad Al Ghareeb"} · {t.footer.rights}
        </p>
        <p className="text-xs text-muted/80">{t.footer.built}</p>
      </div>
    </footer>
  );
}
