"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Github,
  Instagram,
  Mail,
  Phone,
  Send,
  X,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useState } from "react";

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

type SocialIcon = (typeof socialLinks)[number]["icon"];

const socialDetails: Record<SocialIcon, { value: string; action: "open" | "email" | "call" }> = {
  github: { value: "@shvmrmuhammadumar-blip", action: "open" },
  instagram: { value: "@sh_umarov_10", action: "open" },
  telegram: { value: "@Shermukhammadov_M", action: "open" },
  mail: { value: site.email, action: "email" },
  phone: { value: site.phoneDisplay, action: "call" },
};

const modalCopy = {
  uz: {
    eyebrow: "ALOQA / IJTIMOIY TARMOQLAR",
    title: "Bog‘lanamiz.",
    description: {
      github: "Loyihalar va kodlarim bilan tanishing.",
      instagram: "Instagram sahifamga o‘ting.",
      telegram: "Telegram orqali bevosita yozing.",
      mail: "Elektron pochta orqali xabar yuboring.",
      phone: "Telefon orqali bog‘laning.",
    },
    open: "Profilni ochish",
    email: "Xat yozish",
    call: "Qo‘ng‘iroq qilish",
    copy: "Manzilni nusxalash",
    copied: "Nusxalandi",
    copyError: "Nusxalab bo‘lmadi",
    close: "Oynani yopish",
    label: "ALOQA MANZILI",
  },
  en: {
    eyebrow: "CONNECT / SOCIAL",
    title: "Let's connect.",
    description: {
      github: "Explore my projects and code.",
      instagram: "Visit my Instagram profile.",
      telegram: "Send me a direct message on Telegram.",
      mail: "Send me a message by email.",
      phone: "Get in touch by phone.",
    },
    open: "Open profile",
    email: "Send an email",
    call: "Call now",
    copy: "Copy details",
    copied: "Copied",
    copyError: "Could not copy",
    close: "Close dialog",
    label: "CONTACT ADDRESS",
  },
  ru: {
    eyebrow: "СВЯЗЬ / СОЦИАЛЬНЫЕ СЕТИ",
    title: "Будем на связи.",
    description: {
      github: "Посмотрите мои проекты и код.",
      instagram: "Перейдите в мой профиль Instagram.",
      telegram: "Напишите мне напрямую в Telegram.",
      mail: "Отправьте мне сообщение по почте.",
      phone: "Свяжитесь со мной по телефону.",
    },
    open: "Открыть профиль",
    email: "Написать письмо",
    call: "Позвонить",
    copy: "Скопировать данные",
    copied: "Скопировано",
    copyError: "Не удалось скопировать",
    close: "Закрыть окно",
    label: "КОНТАКТНЫЙ АДРЕС",
  },
} as const;

function navLabelKey(href: string) {
  return href === "/" ? "nav.home" : `nav.${href.slice(1)}`;
}

export function Footer() {
  const { t, locale } = useTranslation();
  const copy = modalCopy[locale] ?? modalCopy.en;
  const dialogId = useId();
  const [activeLabel, setActiveLabel] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");

  const activeLink = socialLinks.find((link) => link.label === activeLabel) ?? null;
  const activeDetail = activeLink ? socialDetails[activeLink.icon] : null;
  const ActiveIcon = activeLink ? icons[activeLink.icon] : null;
  const activeDescription = activeLink ? copy.description[activeLink.icon] : "";

  function closeDialog() {
    setActiveLabel(null);
    setCopyStatus("idle");
  }

  useEffect(() => {
    if (!activeLabel) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeDialog();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeLabel]);

  useEffect(() => {
    if (copyStatus !== "copied") return;
    const timeout = window.setTimeout(() => setCopyStatus("idle"), 1800);
    return () => window.clearTimeout(timeout);
  }, [copyStatus]);

  async function copyContact(value: string) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const temporaryInput = document.createElement("textarea");
        temporaryInput.value = value;
        temporaryInput.setAttribute("readonly", "");
        temporaryInput.style.position = "fixed";
        temporaryInput.style.opacity = "0";
        document.body.appendChild(temporaryInput);
        temporaryInput.select();
        const copied = document.execCommand("copy");
        temporaryInput.remove();
        if (!copied) throw new Error("Clipboard copy failed");
      }
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  }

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
              const isActive = activeLabel === link.label;

              return (
                <button
                  key={link.label}
                  type="button"
                  aria-label={link.label}
                  aria-haspopup="dialog"
                  aria-expanded={isActive}
                  aria-controls={dialogId}
                  onClick={() => {
                    setCopyStatus("idle");
                    setActiveLabel(isActive ? null : link.label);
                  }}
                  className={`inline-flex size-9 items-center justify-center rounded-[10px] border transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal ${
                    isActive
                      ? "border-teal/40 bg-teal/10 text-teal"
                      : "border-line text-text-secondary hover:-translate-y-0.5 hover:border-line-strong hover:bg-surface-2 hover:text-text"
                  }`}
                >
                  <Icon className="size-4" aria-hidden />
                </button>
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

      <AnimatePresence>
        {activeLink && activeDetail && ActiveIcon && (
          <motion.div
            className="fixed inset-0 z-[160] grid place-items-center overflow-y-auto bg-[#05080d]/65 px-4 py-8 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeDialog();
            }}
          >
            <motion.section
              id={dialogId}
              role="dialog"
              aria-modal="true"
              aria-labelledby="social-dialog-title"
              aria-describedby="social-dialog-description"
              initial={{ opacity: 0, y: 22, scale: 0.96, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: 14, scale: 0.97, filter: "blur(6px)" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative my-auto w-full max-w-[470px] overflow-hidden rounded-[30px] border border-white/15 bg-[#111820]/95 p-6 text-white shadow-[0_35px_120px_rgba(0,0,0,0.55)] backdrop-blur-2xl sm:rounded-[34px] sm:p-8"
            >
              <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -right-24 -top-28 size-72 rounded-full bg-teal/20 blur-[90px]" />
                <div className="absolute -bottom-36 -left-24 size-72 rounded-full bg-sky-400/10 blur-[100px]" />
                <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
              </div>

              <div className="relative">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-teal-200/80">
                    {copy.eyebrow}
                  </p>
                  <button
                    type="button"
                    onClick={closeDialog}
                    aria-label={copy.close}
                    className="inline-flex size-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-white/65 transition-colors hover:border-white/20 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                  >
                    <X className="size-4" aria-hidden />
                  </button>
                </div>

                <div className="mt-8 flex flex-col items-center text-center">
                  <div className="relative">
                    <div aria-hidden className="absolute -inset-3 rounded-[28px] bg-teal/15 blur-2xl" />
                    <div className="relative flex size-[76px] items-center justify-center rounded-[24px] border border-white/15 bg-gradient-to-br from-white/[0.15] to-white/[0.035] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_16px_40px_rgba(0,0,0,0.25)]">
                      <ActiveIcon className="size-8 text-white" strokeWidth={1.6} aria-hidden />
                    </div>
                  </div>

                  <h2 id="social-dialog-title" className="mt-6 font-heading text-[30px] font-semibold tracking-tight text-white sm:text-[34px]">
                    {copy.title}
                  </h2>
                  <p id="social-dialog-description" className="mt-2 max-w-xs text-sm leading-6 text-slate-300">
                    {activeDescription}
                  </p>

                  <div className="mt-7 w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.035)]">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-400">
                        {copy.label}
                      </span>
                      <span className="size-1.5 rounded-full bg-teal-300 shadow-[0_0_12px_rgba(94,234,212,0.8)]" aria-hidden />
                    </div>
                    <div className="mt-2 break-all font-mono text-[15px] font-medium tracking-tight text-white sm:text-base">
                      {activeDetail.value}
                    </div>
                  </div>

                  <div className="mt-5 grid w-full grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => void copyContact(activeDetail.value)}
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-3 text-sm font-medium text-white/85 transition-all hover:border-white/25 hover:bg-white/[0.11] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                    >
                      {copyStatus === "copied" ? (
                        <Check className="size-4 text-teal-300" aria-hidden />
                      ) : (
                        <Copy className="size-4" aria-hidden />
                      )}
                      <span className="truncate">
                        {copyStatus === "copied"
                          ? copy.copied
                          : copyStatus === "error"
                            ? copy.copyError
                            : copy.copy}
                      </span>
                    </button>

                    <a
                      href={activeLink.href}
                      target={activeLink.href.startsWith("http") ? "_blank" : undefined}
                      rel={activeLink.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      onClick={closeDialog}
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-teal-200/25 bg-teal-300 px-3 text-sm font-semibold text-[#071411] shadow-[0_8px_26px_rgba(45,212,191,0.18)] transition-all hover:-translate-y-0.5 hover:bg-teal-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                    >
                      <span className="truncate">
                        {activeDetail.action === "email"
                          ? copy.email
                          : activeDetail.action === "call"
                            ? copy.call
                            : copy.open}
                      </span>
                      {activeDetail.action === "open" ? (
                        <ExternalLink className="size-4 shrink-0" aria-hidden />
                      ) : (
                        <ArrowUpRight className="size-4 shrink-0" aria-hidden />
                      )}
                    </a>
                  </div>
                </div>
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
