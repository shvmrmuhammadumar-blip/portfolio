"use client";

import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import Link from "next/link";

import { ProjectCard, ProjectCover } from "@/components/project-card";
import { ProjectGallery } from "@/components/project-gallery";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { getProjectBySlug, getProjects } from "@/data/projects";
import { useTranslation } from "@/lib/i18n";

export function ProjectDetailContent({ slug }: { slug: string }) {
  const { locale, t } = useTranslation();
  const project = getProjectBySlug(slug, locale);
  const related = getProjects(locale).filter((item) => item.slug !== slug).slice(0, 2);

  if (!project) {
    return (
      <Section>
        <Container size="narrow">
          <h1 className="font-heading text-3xl text-text">{t("notFound.title")}</h1>
          <Button href="/projects" className="mt-6">{t("projects.backAll")}</Button>
        </Container>
      </Section>
    );
  }

  const statusKey = project.status === "live" ? "projects.statusLive" : project.status === "archived" ? "projects.statusArchived" : "projects.statusProgress";

  return (
    <>
      <Section className="pb-10">
        <Container size="narrow">
          <Reveal>
            <Link href="/projects" className="inline-flex items-center gap-1.5 font-mono text-sm text-text-secondary hover:text-text">
              <ArrowLeft className="size-3.5" aria-hidden />{t("projects.backAll")}
            </Link>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Badge tone="teal">{t(project.category === "landing-page" ? "projects.landing" : project.category === "tool" ? "projects.tools" : project.category === "experiment" ? "projects.experiments" : "projects.webApps")}</Badge>
              <Badge tone="neutral">{project.year}</Badge>
              <Badge tone="neutral">{project.role}</Badge>
              <Badge tone="success" dot>{t(statusKey)}</Badge>
            </div>
            <h1 className="mt-4 font-heading text-4xl text-text sm:text-5xl">{project.title}</h1>
            <p className="mt-4 text-lg text-text-secondary">{project.summary}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {project.demoUrl && <Button href={project.demoUrl} rightIcon={<ArrowUpRight className="size-4" />} external>{t("projects.liveDemo")}</Button>}
              {project.repoUrl && <Button href={project.repoUrl} variant="secondary" leftIcon={<Github className="size-4" />} external>{t("projects.source")}</Button>}
            </div>
          </Reveal>
        </Container>
      </Section>

      {project.slug !== "lumo" && (
        <Section className="pt-0">
          <Container size="narrow">
            <Reveal>
              <ProjectCover project={project} />
            </Reveal>
          </Container>
        </Section>
      )}

      {project.slug === "lumo" && <ProjectGallery />}

      <Section className="border-t border-line pt-12">
        <Container size="narrow">
          <div className="grid gap-12">
            <Reveal><h2 className="font-heading text-2xl text-text">{t("projects.problem")}</h2><p className="mt-3 text-text-secondary">{project.problem}</p></Reveal>
            <Reveal><h2 className="font-heading text-2xl text-text">{t("projects.approach")}</h2><p className="mt-3 text-text-secondary">{project.solution}</p></Reveal>
            <Reveal>
              <h2 className="font-heading text-2xl text-text">{t("projects.features")}</h2>
              <ul className="mt-3 space-y-2">{project.features.map((feature) => <li key={feature} className="flex gap-2.5 text-text-secondary"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal" aria-hidden />{feature}</li>)}</ul>
            </Reveal>
            <Reveal>
              <h2 className="font-heading text-2xl text-text">{t("projects.stack")}</h2>
              <ul className="mt-3 flex flex-wrap gap-2">{project.stack.map((tech) => <li key={tech} className="rounded-md bg-surface-2 px-2.5 py-1 font-mono text-xs text-text-secondary">{tech}</li>)}</ul>
            </Reveal>
            <Reveal>
              <h2 className="font-heading text-2xl text-text">{t("projects.lessons")}</h2>
              <ul className="mt-3 space-y-2">{project.lessons.map((lesson) => <li key={lesson} className="flex gap-2.5 text-text-secondary"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden />{lesson}</li>)}</ul>
            </Reveal>
            <Reveal>
              <h2 className="font-heading text-2xl text-text">{t("projects.next")}</h2>
              <ul className="mt-3 space-y-2">{project.improvements.map((item) => <li key={item} className="flex gap-2.5 text-text-secondary"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-text-muted" aria-hidden />{item}</li>)}</ul>
            </Reveal>
          </div>
        </Container>
      </Section>

      {related.length > 0 && (
        <Section className="border-t border-line">
          <Container>
            <Reveal><h2 className="font-heading text-2xl text-text">{t("projects.more")}</h2></Reveal>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">{related.map((item) => <ProjectCard key={item.slug} project={item} />)}</div>
          </Container>
        </Section>
      )}
    </>
  );
}
