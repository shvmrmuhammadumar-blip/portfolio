"use client";

import { ProjectsExplorer } from "@/components/projects-explorer";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { getProjects } from "@/data/projects";
import { useTranslation } from "@/lib/i18n";

export function ProjectsContent() {
  const { locale, t } = useTranslation();

  return (
    <Section>
      <Container>
        <Reveal>
          <Eyebrow>{t("projects.eyebrow")}</Eyebrow>
          <h1 className="mt-3 font-heading text-4xl text-text sm:text-5xl">{t("projects.title")}</h1>
          <p className="mt-4 max-w-xl text-text-secondary">{t("projects.desc")}</p>
        </Reveal>
        <div className="mt-10">
          <ProjectsExplorer projects={getProjects(locale)} />
        </div>
      </Container>
    </Section>
  );
}
