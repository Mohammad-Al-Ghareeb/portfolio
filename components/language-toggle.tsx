"use client";

import { useI18n } from "@/lib/i18n";

export function LanguageToggle() {
  const { locale, setLocale } = useI18n();

  const options = [
    { value: "en" as const, label: "EN" },
    { value: "ar" as const, label: "ع" },
  ];
  //
  return (
    <div
      className="flex items-center gap-0.5 rounded-full border border-border bg-surface/70 p-0.5"
      role="group"
      aria-label="Language"
    >
      {options.map((option) => {
        const active = locale === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => setLocale(option.value)}
            aria-pressed={active}
            className={`min-w-8 rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
              active
                ? "bg-accent text-white shadow-sm"
                : "text-muted hover:text-foreground"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
