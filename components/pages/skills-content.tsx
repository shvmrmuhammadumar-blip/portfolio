"use client";

import { SkillCard } from "@/components/skill-card";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { getSkillGroups } from "@/data/skills";
import { useTranslation } from "@/lib/i18n";

export function SkillsContent() {
  const { locale, t } = useTranslation();
  const skillGroups = getSkillGroups(locale);

  return (
    <Section>
      <Container>
        <Reveal>
          <Eyebrow>{t("skills.eyebrow")}</Eyebrow>
          <h1 className="mt-3 font-heading text-4xl text-text sm:text-5xl">{t("skills.title")}</h1>
          <p className="mt-4 max-w-xl text-text-secondary">{t("skills.desc")}</p>
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <Reveal key={group.id} delay={Math.min(index, 4) * 0.06}>
              <SkillCard group={group} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
