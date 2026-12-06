"use client";

import Image from "next/image";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { useTranslation } from "@/lib/i18n";

const screenshots = [
  {
    src: "/images/lumo/market-desktop.webp",
    titleKey: "project.lumo.galleryMarket",
    alt: "LUMO Market desktop interface",
    mobile: false,
  },
  {
    src: "/images/lumo/live-desktop.webp",
    titleKey: "project.lumo.galleryLive",
    alt: "LUMO Live desktop interface",
    mobile: false,
  },
  {
    src: "/images/lumo/chat-mobile.webp",
    titleKey: "project.lumo.galleryChat",
    alt: "LUMO mobile chat interface",
    mobile: true,
  },
  {
    src: "/images/lumo/modules-mobile.webp",
    titleKey: "project.lumo.galleryModules",
    alt: "LUMO mobile modules interface",
    mobile: true,
  },
];

export function ProjectGallery() {
  const { t } = useTranslation();
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  return (
    <Section className="border-t border-line">
      <Container>
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal">LUMO / interface</p>
          <h2 className="mt-3 font-heading text-2xl text-text sm:text-3xl">
            {t("project.lumo.galleryTitle")}
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-text-secondary sm:text-base">
            {t("project.lumo.galleryDescription")}
          </p>
        </Reveal>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {screenshots.map((screenshot, index) => (
            <Reveal key={screenshot.src} delay={index * 0.06}>
              <figure className="min-w-0">
                {screenshot.mobile ? (
                  <div className="flex justify-center overflow-hidden rounded-2xl border border-line bg-[#090c11] p-4 sm:p-5">
                    <div className="relative aspect-[9/16] w-full max-w-[230px] overflow-hidden rounded-xl bg-black shadow-2xl">
                      <Image
                        src={basePath + screenshot.src}
                        alt={screenshot.alt}
                        fill
                        sizes="(max-width: 640px) 75vw, 230px"
                        className="object-contain"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-[#090c11] shadow-soft">
                    <Image
                      src={basePath + screenshot.src}
                      alt={screenshot.alt}
                      fill
                      sizes="(max-width: 640px) 92vw, 50vw"
                      className="object-cover object-top"
                    />
                  </div>
                )}
                <figcaption className="mt-3 text-sm font-medium text-text">
                  {t(screenshot.titleKey)}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
