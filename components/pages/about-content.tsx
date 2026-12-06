"use client";

import { PortraitPlaceholder } from "@/components/portrait-placeholder";
import { Timeline } from "@/components/sections/timeline";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { getTimeline } from "@/data/timeline";
import { site } from "@/data/site";
import { useTranslation } from "@/lib/i18n";

export function AboutContent() {
  const { locale, t } = useTranslation();
  const values = [1, 2, 3];

  return (
    <>
      <Section className="pb-12">
        <Container>
          <div className="grid gap-10 sm:grid-cols-[1fr_220px] sm:items-start">
            <Reveal>
              <Eyebrow>{t("about.eyebrow")}</Eyebrow>
              <h1 className="mt-3 font-heading text-4xl text-text sm:text-5xl">
                {t("about.title").replace("{name}", site.name.split(" ")[0] ?? site.name)}
              </h1>
              <div className="mt-5 space-y-4 text-text-secondary">
                <p>{t("about.p1")}</p>
                <p>{t("about.p2")}</p>
                <p>{t("about.p3")}</p>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="hidden sm:block">
              <PortraitPlaceholder />
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section className="border-t border-line bg-surface-2/40">
        <Container>
          <Reveal>
            <Eyebrow>{t("about.valuesEyebrow")}</Eyebrow>
            <h2 className="mt-3 font-heading text-3xl text-text sm:text-4xl">{t("about.valuesTitle")}</h2>
          </Reveal>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {values.map((value, index) => (
              <Reveal key={value} delay={index * 0.08}>
                <h3 className="font-heading text-lg text-text">{t("about.value" + value + "Title")}</h3>
                <p className="mt-2 text-sm text-text-secondary">{t("about.value" + value + "Desc")}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="border-t border-line">
        <Container size="narrow">
          <Reveal>
            <Eyebrow>{t("about.timelineEyebrow")}</Eyebrow>
            <h2 className="mt-3 font-heading text-3xl text-text sm:text-4xl">{t("about.timelineTitle")}</h2>
            <p className="mt-3 text-text-secondary">{t("about.timelineDesc")}</p>
          </Reveal>
          <div className="mt-10">
            <Timeline entries={getTimeline(locale)} />
          </div>
        </Container>
      </Section>
    </>
  );
}
