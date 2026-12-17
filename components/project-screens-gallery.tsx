"use client";

import Image from "next/image";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { useTranslation } from "@/lib/i18n";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

type GallerySlug = "lumo" | "market" | "barber" | "neft";

type GalleryItem = {
  src: string;
  altKey: string;
  captionKey: string;
  layout: "desktop" | "mobile";
  aspectRatio: string;
};

const galleries: Record<GallerySlug, { titleKey: string; descriptionKey: string; items: GalleryItem[] }> = {
  lumo: {
    titleKey: "project.lumo.galleryTitle",
    descriptionKey: "project.lumo.galleryDescription",
    items: [
      {
        src: "/images/lumo/live-desktop.webp",
        altKey: "project.lumo.galleryLive",
        captionKey: "project.lumo.galleryLive",
        layout: "desktop",
        aspectRatio: "1917 / 1198",
      },
      {
        src: "/images/lumo/market-desktop.webp",
        altKey: "project.lumo.galleryMarket",
        captionKey: "project.lumo.galleryMarket",
        layout: "desktop",
        aspectRatio: "1917 / 1198",
      },
      {
        src: "/images/lumo/chat-mobile.webp",
        altKey: "project.lumo.galleryChat",
        captionKey: "project.lumo.galleryChat",
        layout: "mobile",
        aspectRatio: "412 / 873",
      },
      {
        src: "/images/lumo/modules-mobile.webp",
        altKey: "project.lumo.galleryModules",
        captionKey: "project.lumo.galleryModules",
        layout: "mobile",
        aspectRatio: "412 / 873",
      },
    ],
  },
  market: {
    titleKey: "project.market.galleryTitle",
    descriptionKey: "project.market.galleryDescription",
    items: [
      {
        src: "/images/market/afzal-home.webp",
        altKey: "project.market.galleryHome",
        captionKey: "project.market.galleryHome",
        layout: "desktop",
        aspectRatio: "1440 / 1100",
      },
      {
        src: "/images/market/afzal-catalog.webp",
        altKey: "project.market.galleryCatalog",
        captionKey: "project.market.galleryCatalog",
        layout: "desktop",
        aspectRatio: "1440 / 1100",
      },
      {
        src: "/images/market/afzal-cart.webp",
        altKey: "project.market.galleryCart",
        captionKey: "project.market.galleryCart",
        layout: "mobile",
        aspectRatio: "420 / 877",
      },
      {
        src: "/images/market/afzal-saved.webp",
        altKey: "project.market.gallerySaved",
        captionKey: "project.market.gallerySaved",
        layout: "mobile",
        aspectRatio: "420 / 878",
      },
    ],
  },
  barber: {
    titleKey: "project.barber.galleryTitle",
    descriptionKey: "project.barber.galleryDescription",
    items: [
      {
        src: "/images/barber/barber-home.webp",
        altKey: "project.barber.galleryHome",
        captionKey: "project.barber.galleryHome",
        layout: "desktop",
        aspectRatio: "1917 / 1198",
      },
      {
        src: "/images/barber/barber-achievement.webp",
        altKey: "project.barber.galleryAchievement",
        captionKey: "project.barber.galleryAchievement",
        layout: "desktop",
        aspectRatio: "1917 / 1198",
      },
      {
        src: "/images/barber/barber-classes-mobile.webp",
        altKey: "project.barber.galleryClasses",
        captionKey: "project.barber.galleryClasses",
        layout: "mobile",
        aspectRatio: "421 / 1002",
      },
      {
        src: "/images/barber/barber-contact-mobile.webp",
        altKey: "project.barber.galleryContact",
        captionKey: "project.barber.galleryContact",
        layout: "mobile",
        aspectRatio: "423 / 882",
      },
    ],
  },

  neft: {
    titleKey: "project.neft.galleryTitle",
    descriptionKey: "project.neft.galleryDescription",
    items: [
      {
        src: "/images/neft/neft-gallery-01-home.png",
        altKey: "project.neft.galleryHome",
        captionKey: "project.neft.galleryHome",
        layout: "desktop",
        aspectRatio: "1917 / 1198",
      },
      {
        src: "/images/neft/neft-gallery-02-market.png",
        altKey: "project.neft.galleryMarket",
        captionKey: "project.neft.galleryMarket",
        layout: "desktop",
        aspectRatio: "1917 / 1198",
      },
      {
        src: "/images/neft/neft-gallery-03-history.png",
        altKey: "project.neft.galleryHistory",
        captionKey: "project.neft.galleryHistory",
        layout: "mobile",
        aspectRatio: "380 / 881",
      },
      {
        src: "/images/neft/neft-gallery-04-earth.png",
        altKey: "project.neft.galleryEarth",
        captionKey: "project.neft.galleryEarth",
        layout: "mobile",
        aspectRatio: "432 / 872",
      },
    ],
  },
};

export function ProjectScreensGallery({ slug }: { slug: GallerySlug }) {
  const { t } = useTranslation();
  const gallery = galleries[slug];

  return (
    <Section className="border-y border-line bg-surface py-16 sm:py-20">
      <Container size="wide">
        <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-teal sm:text-xs">
              {slug === "lumo" ? "LUMO / SOCIAL PLATFORM" : slug === "market" ? "AFZAL MARKET / INTERFACE" : slug === "barber" ? "SHUHRAT / BARBER WEBSITE" : "NEFT / PETROLEUM INTELLIGENCE"}
            </p>
            <h2 className="mt-3 font-heading text-3xl font-medium tracking-tight text-text sm:text-4xl">
              {t(gallery.titleKey)}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-text-secondary sm:text-base">
              {t(gallery.descriptionKey)}
            </p>
          </div>
          <p className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
            01 — 04 <span className="mx-2 text-teal">/</span> Screens
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:gap-7 lg:grid-cols-2">
          {gallery.items.map((item, index) => {
            const isMobile = item.layout === "mobile";

            return (
              <Reveal key={item.src} className="min-w-0">
                <figure className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-soft">
                  <div className="flex items-center gap-2 border-b border-line px-4 py-3">
                    <span className="font-mono text-[10px] text-teal">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="truncate font-mono text-[10px] uppercase tracking-[0.13em] text-text-muted">
                      {isMobile ? "MOBILE VIEW" : "DESKTOP VIEW"}
                    </span>
                    <span className="ml-auto flex gap-1.5" aria-hidden="true">
                      <span className="size-1.5 rounded-full bg-line-strong" />
                      <span className="size-1.5 rounded-full bg-line-strong" />
                      <span className="size-1.5 rounded-full bg-line-strong" />
                    </span>
                  </div>

                  <div className={isMobile ? "flex flex-1 justify-center bg-surface-2 px-5 py-6 sm:py-8" : "bg-surface-2 p-2 sm:p-3"}>
                    <div
                      className={
                        isMobile
                          ? "relative w-full max-w-[230px] overflow-hidden rounded-[1.35rem] border-[5px] border-[#232832] bg-[#11151c] shadow-[0_16px_36px_rgba(0,0,0,0.16)]"
                          : "relative w-full overflow-hidden rounded-lg bg-surface"
                      }
                      style={{ aspectRatio: item.aspectRatio }}
                    >
                      <Image
                        src={basePath + item.src}
                        alt={t(item.altKey)}
                        fill
                        sizes={
                          isMobile
                            ? "(max-width: 1024px) 65vw, 230px"
                            : "(max-width: 1024px) 92vw, 46vw"
                        }
                        quality={85}
                        className="object-contain object-top transition-transform duration-500 group-hover:scale-[1.01]"
                      />
                    </div>
                  </div>

                  <figcaption className="flex items-center justify-between gap-4 px-4 py-3.5">
                    <span className="text-sm font-medium text-text">{t(item.captionKey)}</span>
                    <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-text-muted">
                      {isMobile ? "PHONE" : "WEB"}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
