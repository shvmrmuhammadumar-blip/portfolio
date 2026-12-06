"use client";

import { ArrowUp, Github, Instagram, Mail, Phone, Send } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { navItems } from "@/data/nav";
import { site, socialLinks } from "@/data/site";
import { useTranslation } from "@/lib/i18n";

const icons = {
  github: Github,
  instagram: Instagram,
  telegram: Send,
  mail: Mail,
  phone: Phone,
};

function navLabelKey(href: string) {
  return href === "/" ? "nav.home" : `nav.${href.slice(1)}`;
}

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-8 py-12 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-3">
          <Link className="font-mono text-sm text-text" href="/">
            {"<"}{site.name.split(" ")[0]}{" />"}
          </Link>
          <p className="max-w-xs text-sm text-text-secondary">{t("hero.role")}</p>
          <div className="flex gap-2 pt-1">
            {socialLinks.map((link) => {
              const Icon = icons[link.icon as keyof typeof icons];
              if (!Icon) return null;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={link.label}
                  className="inline-flex size-9 items-center justify-center rounded-[10px] border border-line text-text-secondary transition-colors hover:border-line-strong hover:text-text"
                >
                  <Icon className="size-4" aria-hidden />
                </a>
              );
            })}
          </div>
        </div>

        <nav aria-label={t("a11y.footerNav")}>
          <ul className="grid grid-cols-2 gap-2 text-sm text-text-secondary sm:grid-cols-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-text">
                  {t(navLabelKey(item.href))}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      <div className="border-t border-line bg-surface-2">
        <Container className="flex min-h-10 items-center justify-between gap-4 py-2 font-mono text-xs text-text-muted">
          <span className="flex min-w-0 items-center gap-1.5">
            <span className={`size-1.5 shrink-0 rounded-full ${site.available ? "bg-success" : "bg-text-muted"}`} aria-hidden />
            <span>{t(site.available ? "common.available" : "common.unavailable")}</span>
          </span>
          <div className="flex items-center gap-4">
            <span className="hidden whitespace-nowrap sm:inline">{t("common.builtWith")} · © {new Date().getFullYear()}</span>
            <a href="#top" className="flex shrink-0 items-center gap-1 whitespace-nowrap text-text-secondary hover:text-text">
              {t("common.backTop")} <ArrowUp className="size-3" aria-hidden />
            </a>
          </div>
        </Container>
      </div>
    </footer>
  );
}
