"use client";

import Image from "next/image";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { useTranslation } from "@/lib/i18n";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function BrowserFrame({
  src,
  alt,
  label,
  ratioClassName = "aspect-[1.69]",
  imageClassName = "object-cover object-top",
  sizes,
}: {
  src: string;
  alt: string;
  label: string;
  ratioClassName?: string;
  imageClassName?: string;
  sizes: string;
}) {
  return (
    <div className="overflow-hidden rounded-[18px] border border-white/10 bg-[#080b10] shadow-[0_24px_70px_rgba(0,0,0,0.42)]">
      <div className="flex h-9 items-center gap-2 border-b border-white/[0.07] bg-[#111720] px-3">
        <span className="size-2 rounded-full bg-[#f16e65]/80" />
        <span className="size-2 rounded-full bg-[#e5b65d]/80" />
        <span className="size-2 rounded-full bg-[#5fbd88]/80" />
        <span className="ml-3 truncate font-mono text-[9px] tracking-wide text-white/45">{label}</span>
        <span className="ml-auto font-mono text-[9px] text-white/25">LUMO</span>
      </div>
      <div className={"relative " + ratioClassName + " bg-[#080b10]"}>
        <Image
          src={basePath + src}
          alt={alt}
          fill
          loading="lazy"
          sizes={sizes}
          className={imageClassName}
        />
      </div>
    </div>
  );
}

function PhoneFrame({
  src,
  alt,
  label,
}: {
  src: string;
  alt: string;
  label: string;
}) {
  return (
    <figure className="mx-auto w-full max-w-[190px] min-w-0">
      <div className="rounded-[2rem] border border-[#525e6d]/70 bg-gradient-to-br from-[#46515f] via-[#171e28] to-[#080b10] p-[5px] shadow-[0_28px_65px_rgba(0,0,0,0.5)]">
        <div className="relative aspect-[412/873] overflow-hidden rounded-[1.65rem] bg-black">
          <Image
            src={basePath + src}
            alt={alt}
            fill
            loading="lazy"
            sizes="(max-width: 640px) 40vw, 190px"
            className="object-cover"
          />
        </div>
      </div>
      <figcaption className="mt-3 text-center font-mono text-[9px] uppercase tracking-[0.12em] text-white/45 sm:text-[10px]">
        {label}
      </figcaption>
    </figure>
  );
}

export function ProjectGallery() {
  const { locale, t } = useTranslation();
  const copy = {
    uz: {
      eyebrow: "Tanlangan interfeys / 2026",
      meta: "Mahsulot interfeysi",
      devices: "Desktop + mobil",
      desktop: "Desktop tajribasi",
      liveEyebrow: "04 / Jonli efir",
      liveDescription: "Jonli xonalarni topish, ularga qo‘shilish va efir boshlashni sodda qiladigan interfeys.",
      footer: "LUMO ekotizimi / interfeys ko‘rinishi",
    },
    en: {
      eyebrow: "Selected interface / 2026",
      meta: "Product interface",
      devices: "Desktop + mobile",
      desktop: "Desktop experience",
      liveEyebrow: "04 / Live experience",
      liveDescription: "A focused live-room experience designed to make discovery, joining and hosting feel direct and clear.",
      footer: "LUMO ecosystem / interface study",
    },
    ru: {
      eyebrow: "Избранный интерфейс / 2026",
      meta: "Интерфейс продукта",
      devices: "Десктоп + мобильная версия",
      desktop: "Десктопный интерфейс",
      liveEyebrow: "04 / Прямые эфиры",
      liveDescription: "Интерфейс для поиска комнат, подключения к ним и запуска собственных эфиров.",
      footer: "Экосистема LUMO / обзор интерфейса",
    },
  }[locale];

  return (
    <Section className="relative isolate overflow-hidden border-y border-white/[0.07] bg-[#080b10] py-20 text-white sm:py-24">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-20 -z-10 size-[520px] rounded-full bg-teal/10 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -right-40 bottom-0 -z-10 size-[520px] rounded-full bg-[#6b819e]/10 blur-[130px]" />

      <Container>
        <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-teal">
              {copy.eyebrow}
            </p>
            <h2 className="mt-4 font-heading text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-5xl">
              {t("project.lumo.galleryTitle")}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[#a6b0bd] sm:text-base">
              {t("project.lumo.galleryDescription")}
            </p>
          </div>
          <p className="shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
            {copy.meta} <span className="mx-2 text-teal/80">/</span> {copy.devices}
          </p>
        </Reveal>

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(270px,0.8fr)] lg:gap-8">
          <Reveal className="min-w-0">
            <BrowserFrame
              src="/images/lumo/market-desktop.webp"
              alt="LUMO Market desktop interface"
              label="market.lumo / collection"
              sizes="(max-width: 1024px) 92vw, 900px"
            />
            <div className="mt-4 flex items-center justify-between gap-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">
                <span className="mr-2 text-teal">01</span> {t("project.lumo.galleryMarket")}
              </p>
              <span className="text-[10px] text-white/35">{copy.desktop}</span>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 items-start gap-3 sm:gap-5 lg:pt-8">
            <Reveal>
              <PhoneFrame
                src="/images/lumo/chat-mobile.webp"
                alt="LUMO mobile chat interface"
                label={"02 / " + t("project.lumo.galleryChat")}
              />
            </Reveal>
            <Reveal delay={0.08} className="pt-8 sm:pt-12">
              <PhoneFrame
                src="/images/lumo/modules-mobile.webp"
                alt="LUMO mobile modules interface"
                label={"03 / " + t("project.lumo.galleryModules")}
              />
            </Reveal>
          </div>

          <Reveal className="min-w-0 lg:col-span-2">
            <div className="grid items-center gap-6 overflow-hidden rounded-[26px] border border-white/[0.09] bg-[linear-gradient(120deg,#141b25_0%,#0d121a_65%,#111b20_100%)] p-3 sm:rounded-[30px] sm:p-5 md:grid-cols-[minmax(0,1.05fr)_minmax(220px,0.75fr)] md:gap-8">
              <BrowserFrame
                src="/images/lumo/live-desktop.webp"
                alt="LUMO Live desktop interface"
                label="lumo / live rooms"
                ratioClassName="aspect-square"
                imageClassName="object-contain"
                sizes="(max-width: 768px) 88vw, 620px"
              />
              <div className="px-2 pb-3 md:px-0 md:py-6 md:pr-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-teal">{copy.liveEyebrow}</p>
                <h3 className="mt-3 font-heading text-2xl font-medium tracking-tight text-white sm:text-3xl">
                  {t("project.lumo.galleryLive")}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-7 text-[#a6b0bd]">
                  {copy.liveDescription}
                </p>
                <div className="mt-6 h-px w-full bg-white/10" />
                <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.18em] text-white/35">
                  {copy.footer}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
