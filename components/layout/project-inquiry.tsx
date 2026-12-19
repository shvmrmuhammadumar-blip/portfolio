"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Handshake,
  PanelsTopLeft,
  Phone,
  Send,
  UserRound,
  Wrench,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

import { Container } from "@/components/ui/container";
import { useTranslation } from "@/lib/i18n";
import { site } from "@/data/site";

type ServiceId = "landing" | "portfolio" | "webapp" | "improve" | "collab";
type InquiryValues = {
  fullName: string;
  phone: string;
  projectDescription: string;
  service: "website_project" | "collaboration" | "other";
  privacyConsent: boolean;
  website: string;
};

const emptyValues: InquiryValues = {
  fullName: "",
  phone: "",
  projectDescription: "",
  service: "website_project",
  privacyConsent: false,
  website: "",
};

const copy = {
  uz: {
    eyebrow: "YANGI LOYIHA / HAMKORLIK",
    title: "Birgalikda nimadir foydali yarataylik.",
    description: "Loyiha haqida qisqacha yozing. So‘rovingiz LUMO buyurtmalar paneliga yuboriladi.",
    open: "Buyurtma berish",
    close: "Oynani yopish",
    modalEyebrow: "LOYIHA SO‘ROVI",
    modalTitle: "Qanday yordam kerak?",
    modalDescription: "Quyidagi yo‘nalishlar xizmatlar haqida ma’lumot beradi. O‘zingizga kerakli vazifani forma orqali tushuntiring.",
    servicesTitle: "Nimalarni ishlab bera olaman?",
    services: {
      landing: ["Landing page", "Mahsulot, xizmat yoki aksiya uchun zamonaviy bir sahifali sayt."],
      portfolio: ["Shaxsiy portfolio", "Mutaxassis, ijodkor yoki freelancer uchun ishlar va tajribani namoyish etuvchi sayt."],
      webapp: ["Web-ilova", "Interaktiv interfeyslar va kerakli funksiyalarga ega web-ilova."],
      improve: ["Saytni yaxshilash", "Mavjud sayt dizayni, mobil moslashuvi va xatolarini tuzatish."],
      collab: ["Hamkorlik / boshqa taklif", "Birgalikdagi loyiha, texnik yordam yoki boshqa g‘oya."],
    },
    formTitle: "Loyiha tafsilotlari",
    serviceLabel: "Murojaat yo‘nalishi",
    serviceOptions: { website_project: "Sayt / web-ilova", collaboration: "Hamkorlik", other: "Boshqa taklif" },
    privacyConsent: "Ma’lumotlarimni loyiha so‘rovi bo‘yicha bog‘lanish uchun qayta ishlashga roziman.",
    invalidConsent: "So‘rov yuborish uchun rozilik belgilang.",
    name: "Ism va familiya",
    namePlaceholder: "Masalan, Ali Valiyev",
    phone: "Telefon raqami",
    phonePlaceholder: "+998 90 123 45 67",
    projectDescriptionLabel: "Qanday sayt yoki ilova kerak?",
    descriptionPlaceholder: "Loyiha maqsadi, kerakli sahifalar va funksiyalar haqida yozing...",
    submit: "So‘rovni yuborish",
    submitting: "Yuborilmoqda...",
    required: "Barcha maydonlarni to‘ldiring.",
    invalidName: "Ism va familiyangizni kiriting.",
    invalidPhone: "Telefon raqamini to‘g‘ri kiriting.",
    invalidDescription: "Loyiha haqida kamida 20 ta belgi yozing.",
    successTitle: "So‘rov muvaffaqiyatli yuborildi",
    successDescription: "Buyurtmangiz LUMO Orders paneliga saqlandi. Tez orada siz bilan bog‘lanaman.",
    sendAnother: "Yana so‘rov yuborish",
    error: "So‘rovni yuborib bo‘lmadi. Birozdan so‘ng qayta urinib ko‘ring yoki Telegram orqali bog‘laning.",
    missingConfig: "Buyurtma xizmati hali sozlanmagan. Telegram yoki telefon orqali bog‘laning.",
    note: "Narx va muddat loyiha vazifalari aniqlangach kelishiladi.",
    direct: "Bevosita bog‘lanish",
    telegram: "Telegramda yozish",
    phoneLabel: "Qo‘ng‘iroq qilish",
  },
  en: {
    eyebrow: "NEW PROJECT / COLLABORATION",
    title: "Let's build something useful together.",
    description: "Tell me briefly about your project. Your request will be sent to the LUMO orders dashboard.",
    open: "Start a project",
    close: "Close dialog",
    modalEyebrow: "PROJECT INQUIRY",
    modalTitle: "What do you need help with?",
    modalDescription: "These are informational service areas. Describe what you need in the form below.",
    servicesTitle: "What I can build for you",
    services: {
      landing: ["Landing page", "A modern one-page website for a product, service or campaign."],
      portfolio: ["Personal portfolio", "A website to present the work and experience of a specialist, creator or freelancer."],
      webapp: ["Web application", "An interactive web app with the interfaces and features your product needs."],
      improve: ["Improve an existing site", "Design refinement, responsive fixes and bug fixing."],
      collab: ["Collaboration / other", "A joint project, technical support or another idea."],
    },
    formTitle: "Project details",
    serviceLabel: "Inquiry type",
    serviceOptions: { website_project: "Website / web app", collaboration: "Collaboration", other: "Other request" },
    privacyConsent: "I agree that my details may be used to contact me about this project request.",
    invalidConsent: "Please confirm consent before sending your request.",
    name: "Full name",
    namePlaceholder: "First and last name",
    phone: "Phone number",
    phonePlaceholder: "+998 90 123 45 67",
    projectDescriptionLabel: "What website or app do you need?",
    descriptionPlaceholder: "Describe the goal, pages and features you have in mind...",
    submit: "Send project request",
    submitting: "Sending...",
    required: "Please complete all fields.",
    invalidName: "Enter both your first and last name.",
    invalidPhone: "Enter a valid phone number.",
    invalidDescription: "Please write at least 20 characters about your project.",
    successTitle: "Request sent successfully",
    successDescription: "Your request has been saved to the LUMO Orders dashboard. I will contact you soon.",
    sendAnother: "Send another request",
    error: "We couldn't send your request. Please try again or contact me on Telegram.",
    missingConfig: "The request service is not configured yet. Please contact me by Telegram or phone.",
    note: "Scope, price and delivery time are agreed after the project is understood.",
    direct: "Contact me directly",
    telegram: "Message on Telegram",
    phoneLabel: "Call me",
  },
  ru: {
    eyebrow: "НОВЫЙ ПРОЕКТ / СОТРУДНИЧЕСТВО",
    title: "Давайте вместе создадим что-то полезное.",
    description: "Кратко опишите проект. Запрос будет отправлен в панель заказов LUMO.",
    open: "Обсудить проект",
    close: "Закрыть окно",
    modalEyebrow: "ЗАПРОС ПО ПРОЕКТУ",
    modalTitle: "С чем нужна помощь?",
    modalDescription: "Ниже перечислены направления услуг. Опишите свою задачу в форме.",
    servicesTitle: "Что я могу разработать",
    services: {
      landing: ["Landing page", "Современный одностраничный сайт для продукта, услуги или предложения."],
      portfolio: ["Личное портфолио", "Сайт для презентации работ и опыта специалиста, автора или фрилансера."],
      webapp: ["Веб-приложение", "Интерактивное веб-приложение с нужными интерфейсами и функциями."],
      improve: ["Улучшение сайта", "Доработка дизайна, адаптивности и исправление ошибок."],
      collab: ["Сотрудничество / другое", "Совместный проект, техническая помощь или другая идея."],
    },
    formTitle: "Детали проекта",
    serviceLabel: "Тип обращения",
    serviceOptions: { website_project: "Сайт / веб-приложение", collaboration: "Сотрудничество", other: "Другое предложение" },
    privacyConsent: "Я согласен на обработку моих данных для связи по этому запросу.",
    invalidConsent: "Подтвердите согласие перед отправкой запроса.",
    name: "Имя и фамилия",
    namePlaceholder: "Например, Иван Иванов",
    phone: "Номер телефона",
    phonePlaceholder: "+998 90 123 45 67",
    projectDescriptionLabel: "Какой сайт или приложение вам нужно?",
    descriptionPlaceholder: "Опишите цель проекта, страницы и необходимые функции...",
    submit: "Отправить запрос",
    submitting: "Отправка...",
    required: "Заполните все поля.",
    invalidName: "Укажите имя и фамилию.",
    invalidPhone: "Введите корректный номер телефона.",
    invalidDescription: "Опишите проект минимум в 20 символах.",
    successTitle: "Запрос успешно отправлен",
    successDescription: "Запрос сохранён в панели заказов LUMO. Я скоро свяжусь с вами.",
    sendAnother: "Отправить ещё один запрос",
    error: "Не удалось отправить запрос. Попробуйте ещё раз или напишите мне в Telegram.",
    missingConfig: "Сервис заявок ещё не настроен. Свяжитесь со мной по телефону или в Telegram.",
    note: "Стоимость и сроки обсуждаются после уточнения задач проекта.",
    direct: "Прямая связь",
    telegram: "Написать в Telegram",
    phoneLabel: "Позвонить",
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
  const [values, setValues] = useState<InquiryValues>(emptyValues);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!open) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const onChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
    if (status === "error") setStatus("idle");
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");

    const fullName = values.fullName.trim();
    const phoneNumber = values.phone.trim();
    const projectDescription = values.projectDescription.trim();
    if (!fullName || !phoneNumber || !projectDescription) {
      setStatus("error");
      setErrorMessage(t.required);
      return;
    }
    if (fullName.split(/\s+/).filter(Boolean).length < 2 || fullName.length > 120) {
      setStatus("error");
      setErrorMessage(t.invalidName);
      return;
    }
    if (phoneNumber.replace(/\D/g, "").length < 7 || phoneNumber.replace(/\D/g, "").length > 15 || phoneNumber.length > 32) {
      setStatus("error");
      setErrorMessage(t.invalidPhone);
      return;
    }
    if (projectDescription.length < 20 || projectDescription.length > 3000) {
      setStatus("error");
      setErrorMessage(t.invalidDescription);
      return;
    }

    if (!values.privacyConsent) {
      setStatus("error");
      setErrorMessage(t.invalidConsent);
      return;
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_LUMO_SUPABASE_URL;
    const publishableKey = process.env.NEXT_PUBLIC_LUMO_SUPABASE_PUBLISHABLE_KEY;
    if (!supabaseUrl || !publishableKey) {
      setStatus("error");
      setErrorMessage(t.missingConfig);
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch(
        supabaseUrl.replace(/\/$/, "") + "/functions/v1/create-portfolio-inquiry",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: publishableKey,
          },
          body: JSON.stringify({
            fullName,
            phone: phoneNumber,
            projectDescription,
            service: values.service,
            locale,
            privacyConsent: values.privacyConsent,
            website: values.website,
            source: "portfolio",
          }),
        },
      );
      const result = await response.json().catch(() => null) as { success?: boolean; error?: string } | null;
      if (!response.ok || !result?.success) {
        throw new Error(result?.error || "Request failed");
      }
      setValues(emptyValues);
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage(t.error);
    }
  };

  const services = Object.entries(t.services) as [ServiceId, readonly [string, string]][];
  const fieldClass = "w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-text outline-none transition-colors placeholder:text-text-muted/75 focus:border-teal";

  return (
    <>
      <section className="px-5 py-10 sm:px-8 sm:py-14">
        <Container size="narrow">
          <div className="relative isolate overflow-hidden rounded-2xl border border-white/60 bg-white/55 px-5 py-6 shadow-[0_12px_42px_rgba(15,23,42,0.06)] backdrop-blur-xl dark:border-white/10 dark:bg-[#151b24]/55 sm:px-8 sm:py-8">
            <div aria-hidden className="pointer-events-none absolute -right-16 -top-24 size-48 rounded-full bg-teal/10 blur-3xl" />
            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-teal">{t.eyebrow}</p>
                <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-text sm:text-3xl">{t.title}</h2>
                <p className="mt-2 max-w-xl text-sm leading-6 text-text-secondary">{t.description}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full border border-teal/30 bg-teal px-5 py-3 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(0,0,0,0.12)] transition-all hover:-translate-y-0.5 hover:bg-teal/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal sm:self-center"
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
            className="fixed inset-0 z-[120] flex items-center justify-center overflow-y-auto bg-[#070a0f]/65 px-3 py-5 backdrop-blur-md sm:px-5 sm:py-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget && status !== "submitting") setOpen(false);
            }}
          >
            <motion.section
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-inquiry-title"
              initial={{ opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.985 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative my-auto w-full max-w-3xl overflow-hidden rounded-[26px] border border-white/20 bg-white/95 p-5 shadow-[0_30px_100px_rgba(0,0,0,0.32)] backdrop-blur-2xl sm:rounded-[30px] sm:p-8 dark:bg-[#111720]/96"
            >
              <div aria-hidden className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full bg-teal/10 blur-3xl" />
              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-teal">{t.modalEyebrow}</p>
                    <h2 id="project-inquiry-title" className="mt-2 font-heading text-2xl font-semibold tracking-tight text-text sm:text-3xl">{t.modalTitle}</h2>
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-text-secondary">{t.modalDescription}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label={t.close}
                    disabled={status === "submitting"}
                    className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line bg-surface/75 text-text-secondary transition-colors hover:bg-surface-2 hover:text-text disabled:opacity-40"
                  >
                    <X className="size-4" aria-hidden />
                  </button>
                </div>

                <div className="mt-6">
                  <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.17em] text-text-muted">{t.servicesTitle}</p>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {services.map(([serviceId, service]) => {
                      const Icon = serviceIcons[serviceId];
                      return (
                        <article
                          key={serviceId}
                          className="flex min-h-[90px] items-start gap-3 rounded-2xl border border-line bg-surface/65 p-3.5"
                        >
                          <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-2 text-teal">
                            <Icon className="size-4" aria-hidden />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold text-text">{service[0]}</span>
                            <span className="mt-1 block text-xs leading-5 text-text-secondary">{service[1]}</span>
                          </span>
                        </article>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-line bg-surface/65 p-4 sm:p-5">
                  {status === "success" ? (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex flex-col items-center gap-3 py-5 text-center"
                      aria-live="polite"
                    >
                      <CheckCircle2 className="size-11 text-success" aria-hidden />
                      <h3 className="font-heading text-xl font-semibold text-text">{t.successTitle}</h3>
                      <p className="max-w-md text-sm leading-6 text-text-secondary">{t.successDescription}</p>
                      <button
                        type="button"
                        onClick={() => setStatus("idle")}
                        className="mt-2 rounded-full border border-line px-4 py-2.5 text-sm font-semibold text-text transition-colors hover:bg-surface-2"
                      >
                        {t.sendAnother}
                      </button>
                    </motion.div>
                  ) : (
                    <>
                      <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.17em] text-text-muted">{t.formTitle}</p>
                      <form onSubmit={onSubmit} className="space-y-4" noValidate>
                        <input
                          type="text"
                          name="website"
                          value={values.website}
                          onChange={onChange}
                          tabIndex={-1}
                          autoComplete="off"
                          aria-hidden="true"
                          className="absolute -left-[10000px] h-px w-px opacity-0"
                        />
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label htmlFor="inquiry-full-name" className="mb-1.5 block text-sm font-medium text-text">{t.name}</label>
                            <input
                              id="inquiry-full-name"
                              name="fullName"
                              type="text"
                              value={values.fullName}
                              onChange={onChange}
                              autoComplete="name"
                              maxLength={120}
                              required
                              placeholder={t.namePlaceholder}
                              className={fieldClass}
                            />
                          </div>
                          <div>
                            <label htmlFor="inquiry-phone" className="mb-1.5 block text-sm font-medium text-text">{t.phone}</label>
                            <input
                              id="inquiry-phone"
                              name="phone"
                              type="tel"
                              value={values.phone}
                              onChange={onChange}
                              autoComplete="tel"
                              inputMode="tel"
                              maxLength={32}
                              required
                              placeholder={t.phonePlaceholder}
                              className={fieldClass}
                            />
                          </div>
                        </div>
                        <div>
                          <label htmlFor="inquiry-service" className="mb-1.5 block text-sm font-medium text-text">{t.serviceLabel}</label>
                          <select
                            id="inquiry-service"
                            name="service"
                            value={values.service}
                            onChange={onChange}
                            className={fieldClass}
                          >
                            {Object.entries(t.serviceOptions).map(([value, label]) => (
                              <option key={value} value={value}>{label}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label htmlFor="inquiry-description" className="mb-1.5 block text-sm font-medium text-text">{t.projectDescriptionLabel}</label>
                          <textarea
                            id="inquiry-description"
                            name="projectDescription"
                            value={values.projectDescription}
                            onChange={onChange}
                            rows={4}
                            minLength={20}
                            maxLength={3000}
                            required
                            placeholder={t.descriptionPlaceholder}
                            className={fieldClass + " min-h-28 resize-y"}
                          />
                        </div>

                        <label className="flex items-start gap-3 rounded-xl border border-line bg-surface/55 px-3.5 py-3 text-xs leading-5 text-text-secondary">
                          <input
                            type="checkbox"
                            name="privacyConsent"
                            checked={values.privacyConsent}
                            onChange={(event) => {
                              setValues((current) => ({ ...current, privacyConsent: event.target.checked }));
                              if (status === "error") setStatus("idle");
                            }}
                            className="mt-0.5 size-4 shrink-0 accent-teal"
                          />
                          <span>{t.privacyConsent}</span>
                        </label>

                        <AnimatePresence>
                          {status === "error" && (
                            <motion.p
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0 }}
                              className="text-sm text-danger"
                              role="alert"
                            >
                              {errorMessage || t.error}
                            </motion.p>
                          )}
                        </AnimatePresence>

                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                          <p className="max-w-md text-xs leading-5 text-text-muted">{t.note}</p>
                          <button
                            type="submit"
                            disabled={status === "submitting"}
                            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-teal px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition-all hover:-translate-y-0.5 hover:bg-teal/90 disabled:cursor-wait disabled:opacity-60"
                          >
                            <Send className="size-4" aria-hidden />
                            {status === "submitting" ? t.submitting : t.submit}
                          </button>
                        </div>
                      </form>
                    </>
                  )}
                </div>

                <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-line bg-surface/55 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">{t.direct}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2">
                      <a href="https://t.me/Shermukhammadov_M" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-teal hover:underline">
                        <Send className="size-4" aria-hidden /> @Shermukhammadov_M
                      </a>
                      <a href={"tel:" + site.phone} className="inline-flex items-center gap-2 text-sm font-semibold text-text hover:text-teal">
                        <Phone className="size-4" aria-hidden /> {site.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <a href="https://t.me/Shermukhammadov_M" target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full border border-line px-4 py-2.5 text-xs font-semibold text-text transition-colors hover:bg-surface-2 sm:self-center">
                    {t.telegram}
                    <ArrowUpRight className="size-3.5" aria-hidden />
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
