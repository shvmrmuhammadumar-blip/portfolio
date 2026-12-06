"use client";

import { ArrowUpRight, FileText, FolderGit2, Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

import { useTranslation } from "@/lib/i18n";
import { getProjects } from "@/data/projects";
import { navItems } from "@/data/nav";
import { useCommandPalette } from "@/components/providers/command-palette-provider";

function navLabelKey(href: string) {
  return href === "/" ? "nav.home" : `nav.${href.slice(1)}`;
}

export function CommandPalette() {
  const { open, setOpen } = useCommandPalette();

  if (!open) return null;

  return <CommandPaletteDialog onClose={() => setOpen(false)} />;
}

function CommandPaletteDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const { locale, t } = useTranslation();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo(() => {
    const pages = navItems.map((item) => ({
      title: t(navLabelKey(item.href)),
      href: item.href,
      description: item.path,
      kind: "page" as const,
    }));

    const projects = getProjects(locale).map((project) => ({
      title: project.title,
      href: `/projects/${project.slug}`,
      description: project.description,
      kind: "project" as const,
    }));

    const normalized = query.trim().toLocaleLowerCase(locale);
    return [...pages, ...projects]
      .filter((item) =>
        !normalized ||
        item.title.toLocaleLowerCase(locale).includes(normalized) ||
        item.description.toLocaleLowerCase(locale).includes(normalized),
      )
      .slice(0, 8);
  }, [locale, query, t]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => window.cancelAnimationFrame(frame);
  }, []);

  function navigate(href: string) {
    onClose();
    router.push(href);
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-ink/65 px-4 pt-[12vh] backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="command-palette-title"
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-2xl"
      >
        <h2 id="command-palette-title" className="sr-only">{t("command.label")}</h2>

        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search className="size-4 shrink-0 text-text-muted" aria-hidden />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("command.placeholder")}
            aria-label={t("command.search")}
            className="h-14 min-w-0 flex-1 bg-transparent text-sm text-text outline-none placeholder:text-text-muted"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={t("a11y.closeMenu")}
            className="inline-flex size-8 items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-surface-2 hover:text-text"
          >
            <X className="size-4" aria-hidden />
          </button>
        </div>

        <div className="max-h-[min(55vh,420px)] overflow-y-auto p-2">
          {items.length > 0 ? (
            <ul className="space-y-1">
              {items.map((item) => {
                const Icon = item.kind === "page" ? FileText : FolderGit2;
                return (
                  <li key={item.href}>
                    <button
                      type="button"
                      onClick={() => navigate(item.href)}
                      className="group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors hover:bg-surface-2 focus-visible:bg-surface-2 focus-visible:outline-none"
                    >
                      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-2 text-text-muted group-hover:text-teal">
                        <Icon className="size-4" aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-text">{item.title}</span>
                        <span className="mt-0.5 block truncate font-mono text-xs text-text-muted">{item.description}</span>
                      </span>
                      <ArrowUpRight className="size-4 shrink-0 text-text-muted opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="px-4 py-10 text-center text-sm text-text-secondary">{t("command.none")}</p>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-line bg-surface-2/60 px-4 py-2.5 font-mono text-[11px] text-text-muted">
          <span>{t("command.search")}</span>
          <span className="rounded border border-line px-1.5 py-0.5">ESC</span>
        </div>
      </section>
    </div>
  );
}
