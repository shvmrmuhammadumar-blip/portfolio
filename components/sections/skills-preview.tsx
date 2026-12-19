"use client";

import Link from "next/link";

import { SkillCard } from "@/components/skill-card";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { getSkillGroups } from "@/data/skills";
import { useTranslation } from "@/lib/i18n";

export function SkillsPreview() {
  const { locale, t } = useTranslation();
  const preview = getSkillGroups(locale).slice(0, 4);

  return (
    <Section className="bg-surface-2/40">
      <Container>
        <Reveal>
          <Eyebrow>{t("home.skillsEyebrow")}</Eyebrow>
          <h2 className="mt-3 font-heading text-3xl text-text sm:text-4xl">{t("home.skillsTitle")}</h2>
          <p className="mt-3 max-w-xl text-text-secondary">{t("home.skillsDesc")}</p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {preview.map((group, index) => (
            <Reveal key={group.id} delay={index * 0.08}>
              <SkillCard group={group} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8">
          <Link href="/skills" className="font-mono text-sm text-teal hover:underline">
            {t("home.skillsLink")}
          </Link>
        </Reveal>
      </Container>
    </Section>
  );
}
