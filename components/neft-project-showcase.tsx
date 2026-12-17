"use client";

import Image from "next/image";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { useTranslation } from "@/lib/i18n";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const copy = {
  uz: {
    eyebrow: "NEFT / PLATFORM INTERFEYSI",
    title: "Neft sanoati va Yer resurslari — yagona raqamli muhitda.",
    intro: "NEFT mavzular, bozor kuzatuvlari va Yer resurslari atlasini yagona platformada bog‘laydi. Quyida mahsulotning asosiy ekranlari va ularning vazifalari.",
    homeLabel: "01 / ASOSIY SAHIFA",
    homeTitle: "Murakkab sohani bir qarashda anglash.",
    homeBody: "Asosiy sahifa neft sanoati, geologiya, bozor va texnologiya yo‘nalishlarini bitta vizual tizimga jamlaydi.",
    marketLabel: "02 / BOZOR INTELLEKTI",
    marketTitle: "Bozor ma’lumotlari — manbasi bilan.",
    marketBody: "Brent va WTI ko‘rsatkichlari, fyuchers demo kotirovkalari va tarixiy FRED/EIA spot narxlari alohida ko‘rsatilgan. Demo kotirovkalar jonli savdo ma’lumoti emas.",
    historyLabel: "03 / NARXLAR TARIXI",
    historyTitle: "Brent va WTI dinamikasini solishtirish.",
    historyBody: "Mobil ko‘rinishdagi tarixiy grafik ikki benchmarkni vaqt oralig‘i bo‘yicha kuzatish imkonini beradi. Ko‘rsatilgan qator tarixiy kuzatuvlardan iborat.",
    earthLabel: "04 / NEFT EARTH",
    earthTitle: "Global resurslar atlasi konsepti.",
    earthBody: "Bu ekran kelajakdagi interaktiv atlas yo‘nalishini ko‘rsatadi. Hozircha xaritadagi qatlamlar konsept maket, real xarita ma’lumotlari ulanmagan.",
    desktop: "DESKTOP TAJRIBASI",
    mobile: "MOBIL TAJRIBA",
    browserHome: "neft / petroleum intelligence",
    browserMarket: "neft / oil market",
    phoneHistory: "neft / price history",
    phoneEarth: "neft / earth atlas",
    stat1: "MAVZULI PORTAL",
    stat2: "SANOAT MAVZUSI",
    stat3: "TIL",
  },
  en: {
    eyebrow: "NEFT / PLATFORM INTERFACE",
    title: "Petroleum and Earth resources in one connected digital space.",
    intro: "NEFT brings industry topics, market observations and an Earth resources atlas into one platform. Explore the key screens and the role each one plays.",
    homeLabel: "01 / PLATFORM HOME",
    homeTitle: "A complex industry, made easier to explore.",
    homeBody: "The homepage brings petroleum, geology, markets and technology into one clear visual system.",
    marketLabel: "02 / MARKET INTELLIGENCE",
    marketTitle: "Market data with its source in view.",
    marketBody: "Brent and WTI indicators, demo futures quotes and historical FRED/EIA spot prices are presented separately. Demo quotes are not live trading data.",
    historyLabel: "03 / PRICE HISTORY",
    historyTitle: "Compare Brent and WTI over time.",
    historyBody: "The mobile history view makes it easier to inspect both benchmarks across selected time ranges. The displayed series contains historical observations.",
    earthLabel: "04 / NEFT EARTH",
    earthTitle: "A concept for a global resource atlas.",
    earthBody: "This screen shows the planned direction for an interactive atlas. Its map layers are currently illustrative; real map data is not connected yet.",
    desktop: "DESKTOP EXPERIENCE",
    mobile: "MOBILE EXPERIENCE",
    browserHome: "neft / petroleum intelligence",
    browserMarket: "neft / oil market",
    phoneHistory: "neft / price history",
    phoneEarth: "neft / earth atlas",
    stat1: "THEMATIC PORTALS",
    stat2: "INDUSTRY TOPICS",
    stat3: "LANGUAGES",
  },
  ru: {
    eyebrow: "NEFT / ИНТЕРФЕЙС ПЛАТФОРМЫ",
    title: "Нефтяная отрасль и ресурсы Земли в единой цифровой среде.",
    intro: "NEFT объединяет отраслевые темы, рыночные наблюдения и атлас ресурсов Земли. Ниже показаны основные экраны продукта и их назначение.",
    homeLabel: "01 / ГЛАВНАЯ СТРАНИЦА",
    homeTitle: "Сложная отрасль — понятнее с первого экрана.",
    homeBody: "Главная страница объединяет нефтяную отрасль, геологию, рынки и технологии в единую визуальную систему.",
    marketLabel: "02 / РЫНОЧНАЯ АНАЛИТИКА",
    marketTitle: "Рыночные данные с указанием источника.",
    marketBody: "Показатели Brent и WTI, демонстрационные фьючерсные котировки и исторические спотовые цены FRED/EIA представлены отдельно. Демо-котировки не являются данными реальной торговли.",
    historyLabel: "03 / ИСТОРИЯ ЦЕН",
    historyTitle: "Сравнение динамики Brent и WTI.",
    historyBody: "Мобильный экран истории позволяет изучать оба бенчмарка за выбранные периоды. На графике показаны исторические наблюдения.",
    earthLabel: "04 / NEFT EARTH",
    earthTitle: "Концепция глобального атласа ресурсов.",
    earthBody: "Экран показывает планируемое направление интерактивного атласа. Слои карты пока иллюстративные; реальные картографические данные ещё не подключены.",
    desktop: "ДЕСКТОПНАЯ ВЕРСИЯ",
    mobile: "МОБИЛЬНАЯ ВЕРСИЯ",
    browserHome: "neft / petroleum intelligence",
    browserMarket: "neft / oil market",
    phoneHistory: "neft / price history",
    phoneEarth: "neft / earth atlas",
    stat1: "ТЕМАТИЧЕСКИХ ПОРТАЛОВ",
    stat2: "ОТРАСЛЕВЫХ ТЕМ",
    stat3: "ЯЗЫКОВ",
  },
} as const;

function BrowserShot({ src, alt, address }: { src: string; alt: string; address: string }) {
  return (
    <figure className="overflow-hidden rounded-[22px] border border-white/10 bg-[#f1efe7] shadow-[0_28px_72px_rgba(0,0,0,0.38)]">
      <figcaption className="flex h-10 items-center gap-2 border-b border-black/10 bg-[#111b18] px-3 sm:px-4">
        <span className="flex shrink-0 gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-[#df8b72]" />
          <span className="size-2 rounded-full bg-[#d9b86f]" />
          <span className="size-2 rounded-full bg-[#7eae87]" />
        </span>
        <span className="ml-2 min-w-0 flex-1 truncate font-mono text-[9px] tracking-[0.08em] text-white/55 sm:text-[10px]">
          {address}
        </span>
        <span className="hidden font-mono text-[8px] uppercase tracking-[0.15em] text-white/30 sm:block">
          NEFT / WEB
        </span>
      </figcaption>
      <div className="relative aspect-[1917/1198] overflow-hidden bg-[#f1efe7]">
        <Image
          src={basePath + src}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 92vw, 760px"
          quality={90}
          className="object-contain object-top"
        />
      </div>
    </figure>
  );
}

function PhoneShot({ src, alt, address, ratio }: { src: string; alt: string; address: string; ratio: string }) {
  return (
    <figure className="mx-auto w-full max-w-[174px]">
      <div className="rounded-[2.15rem] border border-[#62796e]/70 bg-gradient-to-br from-[#3b5148] via-[#18251f] to-[#0b1310] p-[6px] shadow-[0_24px_55px_rgba(0,0,0,0.48)]">
        <div className="relative overflow-hidden rounded-[1.72rem] border border-white/10 bg-[#0a1310]" style={{ aspectRatio: ratio }}>
          <Image
            src={basePath + src}
            alt={alt}
            fill
            sizes="(max-width: 640px) 42vw, 174px"
            quality={90}
            className="object-contain object-top"
          />
        </div>
      </div>
      <figcaption className="mt-3 text-center font-mono text-[8px] uppercase tracking-[0.16em] text-white/40 sm:text-[9px]">
        {address}
      </figcaption>
    </figure>
  );
}

export function NeftProjectShowcase() {
  const { locale } = useTranslation();
  const text = copy[locale];

  return (
    <Section className="relative isolate overflow-hidden border-y border-[#28463d] bg-[#071510] py-16 text-white sm:py-24">
      <div aria-hidden className="pointer-events-none absolute -left-48 top-24 -z-10 size-[520px] rounded-full bg-[#4e9a7c]/10 blur-[130px]" />
      <div aria-hidden className="pointer-events-none absolute -right-44 bottom-0 -z-10 size-[560px] rounded-full bg-[#d99a60]/10 blur-[140px]" />
      <Container size="wide">
        <Reveal className="max-w-3xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#e2aa72] sm:text-xs">
            {text.eyebrow}
          </p>
          <h2 className="mt-4 font-heading text-3xl font-semibold leading-[1.05] tracking-[-0.055em] text-white sm:text-4xl lg:text-5xl">
            {text.title}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#aebdb5] sm:text-base sm:leading-8">
            {text.intro}
          </p>
        </Reveal>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(250px,0.55fr)] lg:gap-10">
          <Reveal className="min-w-0">
            <BrowserShot
              src="/images/neft/neft-gallery-01-home.png"
              alt={text.homeTitle}
              address={text.browserHome}
            />
          </Reveal>
          <Reveal delay={0.08}>
            <div className="max-w-md">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#8dbba7]">
                {text.homeLabel}
              </p>
              <h3 className="mt-4 font-heading text-2xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-3xl">
                {text.homeTitle}
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#aebdb5]">
                {text.homeBody}
              </p>
              <div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
                {[
                  { value: "21", label: text.stat1 },
                  { value: "44", label: text.stat2 },
                  { value: "08", label: text.stat3 },
                ].map((item) => (
                  <div key={item.label}>
                    <p className="font-heading text-2xl font-semibold tracking-tight text-[#d7e6a2] sm:text-3xl">
                      {item.value}
                    </p>
                    <p className="mt-1 text-[8px] leading-4 tracking-[0.12em] text-white/40 sm:text-[9px]">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="my-14 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent sm:my-20" />

        <div className="grid items-center gap-8 lg:grid-cols-[minmax(250px,0.62fr)_minmax(0,1.38fr)] lg:gap-12">
          <Reveal>
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#8dbba7]">
              {text.marketLabel}
            </p>
            <h3 className="mt-4 font-heading text-2xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-3xl">
              {text.marketTitle}
            </h3>
            <p className="mt-4 text-sm leading-7 text-[#aebdb5]">
              {text.marketBody}
            </p>
            <p className="mt-6 border-l-2 border-[#d99a60] pl-4 text-xs leading-6 text-white/45">
              {text.desktop}
            </p>
          </Reveal>
          <Reveal delay={0.08} className="min-w-0">
            <BrowserShot
              src="/images/neft/neft-gallery-02-market.png"
              alt={text.marketTitle}
              address={text.browserMarket}
            />
          </Reveal>
        </div>

        <div className="my-14 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent sm:my-20" />

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          <Reveal className="min-w-0">
            <article className="grid h-full items-center gap-6 rounded-[26px] border border-white/[0.09] bg-white/[0.035] p-5 sm:grid-cols-[minmax(0,1fr)_minmax(130px,0.72fr)] sm:p-7">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#8dbba7]">
                  {text.historyLabel}
                </p>
                <h3 className="mt-3 font-heading text-xl font-semibold leading-tight tracking-[-0.035em] text-white sm:text-2xl">
                  {text.historyTitle}
                </h3>
                <p className="mt-3 text-xs leading-6 text-[#aebdb5] sm:text-sm">
                  {text.historyBody}
                </p>
                <p className="mt-5 font-mono text-[8px] uppercase tracking-[0.16em] text-white/30">
                  {text.mobile}
                </p>
              </div>
              <PhoneShot
                src="/images/neft/neft-gallery-03-history.png"
                alt={text.historyTitle}
                address={text.phoneHistory}
                ratio="380 / 881"
              />
            </article>
          </Reveal>

          <Reveal delay={0.08} className="min-w-0">
            <article className="grid h-full items-center gap-6 rounded-[26px] border border-[#7d9f8a]/20 bg-[linear-gradient(145deg,rgba(29,68,54,0.34),rgba(255,255,255,0.025))] p-5 sm:grid-cols-[minmax(0,1fr)_minmax(130px,0.72fr)] sm:p-7">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#d9b77d]">
                  {text.earthLabel}
                </p>
                <h3 className="mt-3 font-heading text-xl font-semibold leading-tight tracking-[-0.035em] text-white sm:text-2xl">
                  {text.earthTitle}
                </h3>
                <p className="mt-3 text-xs leading-6 text-[#aebdb5] sm:text-sm">
                  {text.earthBody}
                </p>
                <p className="mt-5 font-mono text-[8px] uppercase tracking-[0.16em] text-white/30">
                  {text.mobile}
                </p>
              </div>
              <PhoneShot
                src="/images/neft/neft-gallery-04-earth.png"
                alt={text.earthTitle}
                address={text.phoneEarth}
                ratio="432 / 872"
              />
            </article>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
