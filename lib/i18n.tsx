"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import { translate, type Locale } from "@/lib/messages";

export type { Locale } from "@/lib/messages";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);
const listeners = new Set<() => void>();
let currentLocale: Locale = "uz";
let storageInitialized = false;

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getClientSnapshot(): Locale {
  if (typeof window !== "undefined" && !storageInitialized) {
    const stored = window.localStorage.getItem("portfolio-locale");
    if (stored === "uz" || stored === "en" || stored === "ru") {
      currentLocale = stored;
    }
    storageInitialized = true;
  }
  return currentLocale;
}

function getServerSnapshot(): Locale {
  return "uz";
}

function updateLocale(nextLocale: Locale) {
  currentLocale = nextLocale;
  storageInitialized = true;

  if (typeof window !== "undefined") {
    window.localStorage.setItem("portfolio-locale", nextLocale);
  }

  listeners.forEach((listener) => listener());
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((nextLocale: Locale) => updateLocale(nextLocale), []);
  const t = useCallback((key: string) => translate(locale, key), [locale]);
  const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useTranslation() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useTranslation must be used inside LocaleProvider");
  return context;
}
