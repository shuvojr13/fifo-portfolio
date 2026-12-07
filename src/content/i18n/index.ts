"use client";

import { useMemo } from "react";
import { usePreferences, type Locale } from "@/lib/preferences";
import { bn } from "./bn";
import { en } from "./en";
import type { Messages } from "./types";

const catalogs: Record<Locale, Messages> = { bn, en };

export function getMessages(locale: Locale): Messages {
  return catalogs[locale] ?? bn;
}

export function useMessages(): Messages {
  const { locale } = usePreferences();
  return useMemo(() => getMessages(locale), [locale]);
}

export type { Messages };
export { bn, en };
