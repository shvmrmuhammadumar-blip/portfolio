"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Code2, Handshake, PanelsTopLeft, UserRound, Wrench, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Container } from "@/components/ui/container";
import { useTranslation } from "@/lib/i18n";

type ServiceId = "landing" | "portfolio" | "webapp" | "improve" | "collab";

const copy = {
  uz: {
    eyebrow: "YANGI LOYIHA / HAMKORLIK",
    title: "Birgalikda nimadir foydali yarataylik.",
    description: "Buyurtma yoki hamkorlik yo‘nalishini tanlang. Tafsilotlarni Telegram orqali kelishamiz.",
    open: "Buyurtma berish",
    close: "Oynani yopish",
    modalEyebrow: "LOYIHA SO‘ROVI",
    modalTitle: "Qanday yordam kerak?",
    modalDescription: "Mos yo‘nalishni tanlang — Telegram orqali bevosita bog‘lanishingiz mumkin.",
    services: {
      landing: ["Landing page", "Mahsulot, xizmat yoki aksiya uchun zamonaviy bir sahifali sayt."],
      portfolio: ["Shaxsiy portfolio", "Mutaxassis, ijodkor yoki freelancer uchun ishlar va tajribani namoyish etuvchi sayt."],
      webapp: ["Web-ilova", "Interaktiv interfeyslar va kerakli funksiyalar."],
      improve: ["Saytni yaxshilash", "Mavjud sayt dizayni, mobil moslashuvi va xatolarini tuzatish."],
      collab: ["Hamkorlik / boshqa taklif", "Birgalikdagi loyiha, texnik yordam yoki boshqa g‘oya."],
    },
    telegram: "Telegramda murojaat qilish",
    note: "Narx va muddat loyiha vazifalari aniqlangach kelishiladi.",
    handle: "@Shermukhammadov_M",
  },
  en: {
    eyebrow: "NEW PROJECT / COLLABORATION",
    title: "Let's build something useful together.",
    description: "Choose a project or collaboration path. We can discuss the details on Telegram.",
    open: "Start a project",
    close: "Close dialog",
    modalEyebrow: "PROJECT INQUIRY",
    modalTitle: "What do you need help with?",
    modalDescription: "Choose a direction, then contact me directly on Telegram.",
    services: {
      landing: ["Landing page", "A modern one-page website for a product, service or campaign."],
      portfolio: ["Personal portfolio", "A website to present the work and experience of a specialist, creator or freelancer."],
      webapp: ["Web application", "Interactive interfaces and practical product features."],
      improve: ["Improve an existing site", "Design refinement, responsive fixes and bug fixing."],
      collab: ["Collaboration / other", "A joint project, technical support or another idea."],
    },
    telegram: "Contact me on Telegram",
    note: "Scope, price and delivery time are agreed after the project is understood.",
    handle: "@Shermukhammadov_M",
  },
  ru: {
    eyebrow: "НОВЫЙ ПРОЕКТ / СОТРУДНИЧЕСТВО",
    title: "Давайте вместе создадим что-то полезное.",
    description: "Выберите направление заказа или сотрудничества. Детали обсудим в Telegram.",
    open: "Обсудить проект",
    close: "Закрыть окно",
    modalEyebrow: "ЗАПРОС ПО ПРОЕКТУ",
    modalTitle: "С чем нужна помощь?",
    modalDescription: "Выберите направление и свяжитесь со мной напрямую в Telegram.",
    services: {
      landing: ["Landing page", "Современный одностраничный сайт для продукта, услуги или предложения."],
      portfolio: ["Личное портфолио", "Сайт для презентации работ и опыта специалиста, автора или фрилансера."],
      webapp: ["Веб-приложение", "Интерактивные интерфейсы и полезные функции продукта."],
      improve: ["Улучшение сайта", "Доработка дизайна, адаптивности и исправление ошибок."],
      collab: ["Сотрудничество / другое", "Совместный проект, техническая помощь или другая идея."],
    },
    telegram: "Написать в Telegram",
    note: "Стоимость и сроки обсуждаются после уточнения задач проекта.",
    handle: "@Shermukhammadov_M",
  },
} as const;

const serviceIcons = {
  landing: PanelsTopLeft,
  portfolio: UserRound,
  webapp: Code2,
  improve: Wrench,
  collab: Handshake,
};

export function ProjectInquiry() {
  const { locale } = useTranslation();
  const t = copy[locale] ?? copy.en;
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<ServiceId>("landing");

  useEffect(() => {
    if (!open) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const selectedService = t.services[selected];

  return (
    <>
      <section className="px-5 py-7 sm:px-8 sm:py-9">
        <Container size="narrow">
          <div className="relative isolate overflow-hidden rounded-2xl border border-white/60 bg-white/55 px-5 py-5 shadow-[0_12px_42px_rgba(15,23,42,0.06)] backdrop-blur-xl dark:border-white/10 dark:bg-[#151b24]/55 sm:px-7">
            <div aria-hidden className="pointer-events-none absolute -right-16 -top-24 size-48 rounded-full bg-teal/10 blur-3xl" />
            <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-teal">{t.eyebrow}</p>
                <h2 className="mt-1.5 font-heading text-xl font-semibold tracking-tight text-text sm:text-2xl">{t.title}</h2>
                <p className="mt-1.5 max-w-xl text-sm leading-6 text-text-secondary">{t.description}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full border border-teal/30 bg-teal px-4 py-2.5 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(18,143,134,0.16)] transition-all hover:-translate-y-0.5 hover:bg-teal/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal sm:self-center"
              >
                {t.open}
                <ArrowUpRight className="size-4" aria-hidden />
              </button>
            </div>
          </div>
        </Container>
      </section>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[120] flex items-center justify-center overflow-y-auto bg-[#070a0f]/55 px-4 py-8 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setOpen(false);
            }}
          >
            <motion.section
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-inquiry-title"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative my-auto w-full max-w-2xl overflow-hidden rounded-[26px] border border-white/20 bg-white/90 p-5 shadow-[0_30px_100px_rgba(0,0,0,0.28)] backdrop-blur-2xl sm:rounded-[30px] sm:p-8 dark:bg-[#111720]/92"
            >
              <div aria-hidden className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full bg-teal/10 blur-3xl" />
              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-teal">{t.modalEyebrow}</p>
                    <h2 id="project-inquiry-title" className="mt-2 font-heading text-2xl font-semibold tracking-tight text-text sm:text-3xl">{t.modalTitle}</h2>
                    <p className="mt-2 text-sm leading-6 text-text-secondary">{t.modalDescription}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label={t.close}
                    className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line bg-surface/75 text-text-secondary transition-colors hover:bg-surface-2 hover:text-text"
                  >
                    <X className="size-4" aria-hidden />
                  </button>
                </div>

                <div className="mt-6 grid gap-2 sm:grid-cols-2">
                  {(Object.keys(t.services) as ServiceId[]).map((serviceId) => {
                    const Icon = serviceIcons[serviceId];
                    const service = t.services[serviceId];
                    const active = selected === serviceId;
                    return (
                      <button
                        key={serviceId}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelected(serviceId)}
                        className={`flex min-h-[92px] items-start gap-3 rounded-2xl border p-3.5 text-left transition-colors ${active
                          ? "border-teal/45 bg-teal/10 shadow-[inset_0_0_0_1px_rgba(18,143,134,0.12)]"
                          : "border-line bg-surface/65 hover:border-line-strong hover:bg-surface"}`}
                      >
                        <span className={`mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-xl border ${active ? "border-teal/25 bg-teal/10 text-teal" : "border-line bg-surface-2 text-text-muted"}`}>
                          <Icon className="size-4" aria-hidden />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-text">{service[0]}</span>
                          <span className="mt-1 block text-xs leading-5 text-text-secondary">{service[1]}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-white/15 bg-white/55 p-4 dark:bg-white/[0.04] sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-text">{selectedService[0]}</p>
                    <p className="mt-1 text-xs leading-5 text-text-secondary">{t.note}</p>
                    <p className="mt-2 font-mono text-[11px] text-teal">{t.handle}</p>
                  </div>
                  <a
                    href="https://t.me/Shermukhammadov_M"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-teal px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal/90"
                  >
                    {t.telegram}
                    <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                </div>
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
