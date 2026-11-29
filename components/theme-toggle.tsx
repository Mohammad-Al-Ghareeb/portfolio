"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "./ui/icons";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative grid h-9 w-9 place-items-center rounded-full border border-border bg-surface/70 text-foreground transition hover:border-accent/50 hover:text-accent"
    >
      <SunIcon className={`h-[18px] w-[18px] transition-all duration-300 ${isDark ? "scale-0 opacity-0" : "scale-100 opacity-100"}`} />
      <MoonIcon
        className={`absolute h-[18px] w-[18px] transition-all duration-300 ${isDark ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}
      />
    </button>
  );
}
