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
  className = "",
  sizes,
}: {
  src: string;
  alt: string;
  label: string;
  className?: string;
  sizes: string;
}) {
  return (
    <div className={"overflow-hidden rounded-[18px] border border-white/10 bg-[#080b10] shadow-[0_28px_80px_rgba(0,0,0,0.48)] " + className}>
      <div className="flex h-9 items-center gap-2 border-b border-white/[0.07] bg-[#111720] px-3">
        <span className="size-2 rounded-full bg-[#f16e65]/80" />
        <span className="size-2 rounded-full bg-[#e5b65d]/80" />
        <span className="size-2 rounded-full bg-[#5fbd88]/80" />
        <span className="ml-3 truncate font-mono text-[9px] tracking-wide text-white/45">{label}</span>
        <span className="ml-auto font-mono text-[9px] text-white/25">LUMO</span>
      </div>
      <div className="relative aspect-[1.69] bg-[#080b10]">
        <Image
          src={basePath + src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

function PhoneFrame({
  src,
  alt,
  label,
  className = "",
}: {
  src: string;
  alt: string;
  label: string;
  className?: string;
}) {
  return (
    <figure className={"min-w-0 " + className}>
      <div className="rounded-[2rem] border border-[#525e6d]/70 bg-gradient-to-br from-[#46515f] via-[#171e28] to-[#080b10] p-[5px] shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
        <div className="relative aspect-[412/873] overflow-hidden rounded-[1.65rem] bg-black">
          <Image
            src={basePath + src}
            alt={alt}
            fill
            sizes="(max-width: 1024px) 42vw, 200px"
            className="object-cover"
          />
        </div>
      </div>
      <figcaption className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.13em] text-white/50 sm:text-xs">
        {label}
      </figcaption>
    </figure>
  );
}

export function ProjectGallery() {
  const { t } = useTranslation();

  return (
    <Section className="relative isolate overflow-hidden border-y border-white/[0.07] bg-[#080b10] py-20 text-white sm:py-24">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-20 -z-10 size-[520px] rounded-full bg-teal/10 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -right-40 bottom-0 -z-10 size-[520px] rounded-full bg-[#6b819e]/10 blur-[130px]" />

      <Container>
        <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-teal">
              Selected interface / 2026
            </p>
            <h2 className="mt-4 font-heading text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-5xl">
              {t("project.lumo.galleryTitle")}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[#a6b0bd] sm:text-base">
              {t("project.lumo.galleryDescription")}
            </p>
          </div>
          <p className="shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
            01 — 04 <span className="mx-2 text-teal/80">/</span> Product screens
          </p>
        </Reveal>

        <div className="relative mt-12 overflow-hidden rounded-[26px] border border-white/[0.09] bg-[radial-gradient(ellipse_at_50%_35%,rgba(70,91,112,0.2),transparent_62%),linear-gradient(145deg,#151c26_0%,#0d121a_52%,#090d13_100%)] p-4 sm:rounded-[34px] sm:p-7 lg:h-[720px] lg:p-8">
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.18] [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:42px_42px]" />

          <div className="relative grid items-start gap-9 lg:block lg:h-full">
            <Reveal className="relative z-10 lg:absolute lg:left-0 lg:top-0 lg:w-[72%]">
              <BrowserFrame
                src="/images/lumo/market-desktop.webp"
                alt="LUMO Market desktop interface"
                label="market.lumo / collection"
                sizes="(max-width: 1024px) 92vw, 780px"
              />
              <p className="mt-3 pl-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                <span className="mr-2 text-teal">01</span> {t("project.lumo.galleryMarket")}
              </p>
            </Reveal>

            <Reveal className="relative z-20 lg:absolute lg:bottom-0 lg:left-[4%] lg:w-[52%]">
              <BrowserFrame
                src="/images/lumo/live-desktop.webp"
                alt="LUMO Live desktop interface"
                label="lumo / live rooms"
                sizes="(max-width: 1024px) 92vw, 580px"
              />
              <p className="mt-3 pl-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                <span className="mr-2 text-teal">02</span> {t("project.lumo.galleryLive")}
              </p>
            </Reveal>

            <div className="relative z-30 grid grid-cols-2 items-start gap-5 px-3 pb-3 pt-1 sm:mx-auto sm:max-w-[470px] lg:contents">
              <Reveal className="relative lg:absolute lg:right-[20%] lg:top-[22%] lg:w-[18%]">
                <PhoneFrame
                  src="/images/lumo/chat-mobile.webp"
                  alt="LUMO mobile chat interface"
                  label={"03 / " + t("project.lumo.galleryChat")}
                />
              </Reveal>
              <Reveal className="relative mt-8 lg:absolute lg:right-[1%] lg:top-[31%] lg:mt-0 lg:w-[18%]">
                <PhoneFrame
                  src="/images/lumo/modules-mobile.webp"
                  alt="LUMO mobile modules interface"
                  label={"04 / " + t("project.lumo.galleryModules")}
                />
              </Reveal>
            </div>
          </div>

          <div aria-hidden className="pointer-events-none absolute bottom-5 right-7 hidden font-mono text-[9px] uppercase tracking-[0.2em] text-white/20 lg:block">
            LUMO ecosystem · interface study
          </div>
        </div>
      </Container>
    </Section>
  );
}
