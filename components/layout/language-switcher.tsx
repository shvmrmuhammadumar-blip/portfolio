"use client";

import { useTranslation, type Locale } from "@/lib/i18n";

const languages: { code: Locale; label: string }[] = [
  { code: "uz", label: "UZ" },
  { code: "en", label: "EN" },
  { code: "ru", label: "RU" },
];

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useTranslation();

  return (
    <div
      className="inline-flex items-center rounded-[10px] border border-line bg-surface-2/70 p-0.5"
      role="group"
      aria-label={t("a11y.language")}
    >
      {languages.map((language) => (
        <button
          key={language.code}
          type="button"
          onClick={() => setLocale(language.code)}
          aria-pressed={locale === language.code}
          className={`min-w-8 rounded-md px-2 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
            locale === language.code
              ? "bg-teal text-ink shadow-sm"
              : "text-text-muted hover:text-text"
          }`}
        >
          {language.label}
        </button>
      ))}
    </div>
  );
}
