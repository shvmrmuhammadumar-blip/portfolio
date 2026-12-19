"use client";

import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "@teispace/next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { IconButton } from "@/components/ui/icon-button";
import { useCommandPalette } from "@/components/providers/command-palette-provider";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { navItems } from "@/data/nav";
import { site } from "@/data/site";
import { useTranslation } from "@/lib/i18n";
import { cn } from "@/lib/utils";

function navLabelKey(href: string) {
  return href === "/" ? "nav.home" : `nav.${href.slice(1)}`;
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { setOpen } = useCommandPalette();
  const { resolvedTheme, setTheme } = useTheme();
  const { t } = useTranslation();

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 8);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function toggleTheme() {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }

  function closeMobileMenu() {
    setMobileOpen(false);
  }

  useEffect(() => {
    if (!mobileOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-colors duration-300",
        scrolled ? "border-b border-line bg-ink/80 backdrop-blur-md" : "border-b border-transparent",
      )}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-3 sm:px-8" aria-label={t("a11y.primaryNav")}>
        <Link href="/" className="shrink-0 font-mono text-xs font-medium text-text sm:text-sm">
          {"<"}{site.name.split(" ")[0]}{" />"}
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm transition-colors",
                    active ? "text-teal" : "text-text-secondary hover:text-text",
                  )}
                >
                  {t(navLabelKey(item.href))}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <LanguageSwitcher />
          <IconButton label={t("a11y.search")} onClick={() => setOpen(true)} className="hidden sm:inline-flex">
            <Search className="size-4" aria-hidden />
          </IconButton>
          <IconButton label={t("a11y.theme")} onClick={toggleTheme}>
            <Sun className="hidden size-4 dark:inline" aria-hidden />
            <Moon className="size-4 dark:hidden" aria-hidden />
          </IconButton>
          <IconButton
            label={mobileOpen ? t("a11y.closeMenu") : t("a11y.openMenu")}
            onClick={() => setMobileOpen((value) => !value)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="lg:hidden"
          >
            {mobileOpen ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
          </IconButton>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            id="mobile-navigation"
            className="overflow-hidden border-b border-line bg-ink/85 shadow-[0_16px_40px_rgba(0,0,0,0.08)] backdrop-blur-xl md:hidden dark:bg-[#0a0d12]/75"
          >
            <ul className="flex flex-col px-5 py-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={closeMobileMenu}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={cn(
                      "block rounded-md px-2 py-3 text-sm",
                      pathname === item.href ? "text-teal" : "text-text-secondary",
                    )}
                  >
                    {t(navLabelKey(item.href))}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
