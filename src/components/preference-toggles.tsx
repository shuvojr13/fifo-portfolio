"use client";

import { Moon, Sun } from "lucide-react";
import { cn } from "cn";
import { useMessages } from "@/content/i18n";
import { usePreferences, type Locale } from "@/lib/preferences";

export function PreferenceToggles({
  inverted = false,
}: {
  inverted?: boolean;
}) {
  const { locale, setLocale, theme, toggleTheme } = usePreferences();
  const t = useMessages();

  return (
    <div className="flex items-center gap-2">
      <div
        role="group"
        aria-label={t.language.label}
        className={cn(
          "inline-flex items-center rounded-full border p-0.5 text-xs font-medium",
          inverted
            ? "border-white/15 bg-white/5 text-white/70"
            : "border-outline-variant/40 bg-surface-container-low text-on-surface-variant",
        )}
      >
        {(["bn", "en"] as const).map((code: Locale) => {
          const active = locale === code;
          return (
            <button
              key={code}
              type="button"
              onClick={() => setLocale(code)}
              aria-pressed={active}
              className={cn(
                "rounded-full px-2.5 py-1.5 transition-colors",
                active
                  ? inverted
                    ? "bg-white/15 text-white"
                    : "bg-surface-container-lowest text-on-surface shadow-sm"
                  : inverted
                    ? "hover:text-white"
                    : "hover:text-on-surface",
              )}
            >
              {code === "bn" ? t.language.bn : t.language.en}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={toggleTheme}
        aria-label={theme === "dark" ? t.theme.toLight : t.theme.toDark}
        className={cn(
          "inline-flex size-9 items-center justify-center rounded-full border transition-colors",
          inverted
            ? "border-white/15 bg-white/5 text-white/80 hover:bg-white/10 hover:text-white"
            : "border-outline-variant/40 bg-surface-container-low text-on-surface-variant hover:text-on-surface",
        )}
      >
        {theme === "dark" ? (
          <Sun className="size-4" strokeWidth={1.75} />
        ) : (
          <Moon className="size-4" strokeWidth={1.75} />
        )}
      </button>
    </div>
  );
}
