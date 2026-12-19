"use client";

import { ClipboardList, Code2, MessageCircle, Rocket, SearchCheck } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { useTranslation } from "@/lib/i18n";

const copy = {
  uz: {
    eyebrow: "ISH JARAYONI",
    title: "G‘oyadan tayyor mahsulotgacha",
    description: "Har bir loyiha tushunarli bosqichlar asosida yuritiladi — vazifa aniqlanadi, reja tuziladi, ishlab chiqiladi va tekshiriladi.",
    steps: [
      ["01", "Brief va maqsad", "Sizning g‘oyangiz, auditoriyangiz va asosiy vazifalarni aniqlaymiz."],
      ["02", "Reja va struktura", "Sahifalar, foydalanuvchi oqimi va kerakli funksiyalarni rejalashtiramiz."],
      ["03", "Dizayn va ishlab chiqish", "Mos vizual yo‘nalishni tanlab, responsive interfeys va funksiyalarni quraman."],
      ["04", "Tekshiruv va topshirish", "Turli ekranlarda sinovdan o‘tkazib, yakuniy tuzatishlar bilan topshiraman."],
    ],
  },
  en: {
    eyebrow: "WORKFLOW",
    title: "From idea to a finished product",
    description: "Every project follows a clear process: understand the brief, plan the experience, build it and verify the result.",
    steps: [
      ["01", "Brief & goals", "We clarify your idea, target audience and the outcome the project should achieve."],
      ["02", "Plan & structure", "I map the pages, user flow and the features needed for the scope."],
      ["03", "Design & build", "I shape the visual direction and implement a responsive interface and functionality."],
      ["04", "Test & handoff", "I check key screen sizes, refine the details and prepare the finished work."],
    ],
  },
  ru: {
    eyebrow: "ПРОЦЕСС РАБОТЫ",
    title: "От идеи до готового продукта",
    description: "Каждый проект проходит понятные этапы: обсуждение задачи, планирование, разработка и проверка результата.",
    steps: [
      ["01", "Задача и цели", "Уточняем идею, целевую аудиторию и результат, которого должен достичь проект."],
      ["02", "План и структура", "Продумываем страницы, пользовательский путь и необходимые функции."],
      ["03", "Дизайн и разработка", "Выбираю визуальное направление и создаю адаптивный интерфейс с нужной логикой."],
      ["04", "Проверка и передача", "Проверяю основные размеры экранов, дорабатываю детали и передаю результат."],
    ],
  },
} as const;

const icons = [MessageCircle, ClipboardList, Code2, SearchCheck];

export function Workflow() {
  const { locale } = useTranslation();
  const t = copy[locale] ?? copy.en;

  return (
    <Section id="workflow" className="bg-surface-2/35">
      <Container>
        <Reveal>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 className="mt-3 max-w-2xl font-heading text-3xl font-semibold tracking-tight text-text sm:text-4xl">{t.title}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-text-secondary sm:text-base">{t.description}</p>
        </Reveal>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {t.steps.map(([number, title, description], index) => {
            const Icon = icons[index] ?? MessageCircle;
            return (
              <Reveal key={number} delay={index * 0.08}>
                <article className="group relative h-full overflow-hidden rounded-2xl border border-line bg-surface/75 p-5 shadow-soft transition-transform duration-300 hover:-translate-y-1">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs tracking-[0.18em] text-teal">{number}</span>
                    <span className="inline-flex size-10 items-center justify-center rounded-xl border border-line bg-surface-2 text-teal transition-colors group-hover:border-teal/30 group-hover:bg-teal/10">
                      <Icon className="size-4" aria-hidden />
                    </span>
                  </div>
                  <h3 className="mt-8 font-heading text-lg font-semibold text-text">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-text-secondary">{description}</p>
                  <div aria-hidden className="mt-6 h-px w-full bg-gradient-to-r from-teal/35 via-line to-transparent" />
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
