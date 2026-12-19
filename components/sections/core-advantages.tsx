"use client";

import { Gauge, Layers3, Smartphone, Workflow } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { useTranslation } from "@/lib/i18n";

const copy = {
  uz: {
    eyebrow: "NEGA MEN BILAN ISHLASH?",
    title: "Faqat ko‘rinish emas — puxta ishlangan yechim",
    description: "Har bir qaror loyiha maqsadi, foydalanish qulayligi va keyinchalik rivojlantirish imkoniyatini hisobga oladi.",
    items: [
      ["Responsive yondashuv", "Interfeys telefon, planshet va desktop ekranlariga mos rejalashtiriladi."],
      ["Tartibli kod bazasi", "Komponentlar va loyiha tuzilmasi keyingi o‘zgartirishlar uchun tushunarli saqlanadi."],
      ["Vazifaga mos texnologiya", "Kerakli texnologiyalar loyiha hajmi va funksiyalariga qarab tanlanadi."],
      ["Aniq aloqa va jarayon", "Bosqichlar, ochiq savollar va keyingi qadamlar kelishib boriladi."],
    ],
  },
  en: {
    eyebrow: "WHY WORK WITH ME",
    title: "More than a visual refresh — a considered solution",
    description: "Each decision considers the project goal, ease of use and the ability to maintain and extend the result.",
    items: [
      ["Responsive by design", "Layouts are planned for phone, tablet and desktop screens from the start."],
      ["Structured code", "Components and project structure stay clear and manageable as the work grows."],
      ["Tools matched to the task", "The stack is chosen around the project's scope and functional needs."],
      ["Clear communication", "Milestones, open questions and next steps are discussed throughout the process."],
    ],
  },
  ru: {
    eyebrow: "ПОЧЕМУ СО МНОЙ",
    title: "Не только внешний вид, но и продуманное решение",
    description: "Каждое решение учитывает цель проекта, удобство использования и возможность дальнейшего развития.",
    items: [
      ["Адаптивный подход", "Интерфейс с самого начала проектируется для телефона, планшета и компьютера."],
      ["Структурированный код", "Компоненты и структура проекта остаются понятными для дальнейших изменений."],
      ["Технологии под задачу", "Стек подбирается с учётом масштаба проекта и необходимых функций."],
      ["Понятная коммуникация", "Этапы, вопросы и дальнейшие действия согласуются по ходу работы."],
    ],
  },
} as const;

const icons = [Smartphone, Layers3, Gauge, Workflow];

export function CoreAdvantages() {
  const { locale } = useTranslation();
  const t = copy[locale] ?? copy.en;

  return (
    <Section>
      <Container>
        <Reveal>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 className="mt-3 max-w-2xl font-heading text-3xl font-semibold tracking-tight text-text sm:text-4xl">{t.title}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-text-secondary sm:text-base">{t.description}</p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map(([title, description], index) => {
            const Icon = icons[index] ?? Smartphone;
            return (
              <Reveal key={title} delay={index * 0.08}>
                <article className="flex h-full gap-4 rounded-2xl border border-line bg-surface/70 p-5 shadow-soft sm:p-6">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-teal/20 bg-teal/10 text-teal">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-text">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-text-secondary">{description}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
