"use client";

import { ArrowLeft, ArrowUpRight, Check, Github, Layers3, Sparkles } from "lucide-react";
import Link from "next/link";

import { ProjectCard, ProjectCover } from "@/components/project-card";
import { NeftProjectShowcase } from "@/components/neft-project-showcase";
import { ProjectScreensGallery } from "@/components/project-screens-gallery";
import { ProjectEngineeringNotes } from "@/components/project-engineering-notes";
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
  const related = getProjects(locale).filter((item) => item.slug !== slug);

  if (!project) {
    return (
      <Section>
        <Container size="wide">
          <h1 className="font-heading text-3xl text-text">{t("notFound.title")}</h1>
          <Button href="/projects" className="mt-6">{t("projects.backAll")}</Button>
        </Container>
      </Section>
    );
  }

  const statusKey = project.status === "live"
    ? "projects.statusLive"
    : project.status === "archived"
      ? "projects.statusArchived"
      : "projects.statusProgress";
  const categoryKey = project.category === "landing-page"
    ? "projects.landing"
    : project.category === "tool"
      ? "projects.tools"
      : project.category === "experiment"
        ? "projects.experiments"
        : "projects.webApps";

  const facts = [
    { label: t("projects.yearLabel"), value: String(project.year) },
    { label: t("projects.typeLabel"), value: t(categoryKey) },
    { label: t("projects.roleLabel"), value: project.role },
    { label: t("projects.statusLabel"), value: t(statusKey) },
  ];

  return (
    <>
      <Section className="relative isolate overflow-hidden pb-10 pt-10 sm:pb-14 sm:pt-16">
        <div aria-hidden className="pointer-events-none absolute -left-48 top-20 -z-10 size-[34rem] rounded-full bg-teal/10 blur-[130px]" />
        <div aria-hidden className="pointer-events-none absolute -right-40 bottom-0 -z-10 size-[30rem] rounded-full bg-gold/10 blur-[120px]" />
        <Container size="wide">
          <Reveal>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-2 font-mono text-xs text-text-secondary transition-colors hover:border-line-strong hover:text-text"
            >
              <ArrowLeft className="size-3.5" aria-hidden />
              {t("projects.backAll")}
            </Link>

            <div className="mt-9 grid items-center gap-9 xl:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] xl:gap-14">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="teal">{t(categoryKey)}</Badge>
                  <Badge tone="neutral">{project.year}</Badge>
                  <Badge tone={project.status === "live" ? "success" : "neutral"} dot>{t(statusKey)}</Badge>
                </div>

                <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.24em] text-teal sm:text-xs">
                  {project.slug.toUpperCase()} <span className="px-2 text-text-muted">/</span> {t("projects.caseStudyTag")}
                </p>
                <h1 className="mt-4 max-w-3xl font-heading text-[clamp(3.7rem,8vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.075em] text-text">
                  {project.title}
                  <span className="text-teal">.</span>
                </h1>
                <p className="mt-6 max-w-xl text-base leading-8 text-text-secondary sm:text-lg">
                  {project.summary}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  {project.demoUrl && (
                    <Button href={project.demoUrl} rightIcon={<ArrowUpRight className="size-4" />} external>
                      Open project
                    </Button>
                  )}
                  {project.repoUrl && (
                    <Button href={project.repoUrl} variant="secondary" leftIcon={<Github className="size-4" />} external>
                      {t("projects.source")}
                    </Button>
                  )}
                </div>
              </div>

              <div className="relative min-w-0">
                <div aria-hidden className="absolute -inset-3 rounded-[2.4rem] border border-line/70 bg-surface/35 shadow-[0_35px_100px_rgba(0,0,0,0.12)] sm:-inset-5" />
                <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-2 shadow-[0_28px_90px_rgba(0,0,0,0.18)] sm:rounded-[2.35rem] sm:p-3">
                  <ProjectCover project={project} />
                </div>
                <div className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-[#080d0b]/75 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.15em] text-white/70 shadow-lg backdrop-blur-xl sm:bottom-6 sm:left-6">
                  Selected work <span className="mx-2 text-[#d8ff72]">/</span> {project.year}
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {facts.map((fact, index) => (
              <Reveal key={fact.label} delay={index * 0.04}>
                <div className="h-full rounded-2xl border border-line bg-surface/75 px-4 py-4 shadow-sm sm:px-5 sm:py-5">
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-text-muted">{fact.label}</p>
                  <p className="mt-2 text-sm font-semibold leading-6 text-text sm:text-base">{fact.value}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {project.slug === "lumo" && <ProjectScreensGallery slug="lumo" />}
      {project.slug === "market" && <ProjectScreensGallery slug="market" />}
      {project.slug === "barber" && <ProjectScreensGallery slug="barber" />}
      {project.slug === "neft" && <NeftProjectShowcase />}

      {project.slug === "neft" && (
        <Section className="pt-0 pb-14 sm:pb-20">
          <Container size="wide">
            <Reveal>
              <div className="border-b border-line pb-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-teal">NEFT / PLATFORM OVERVIEW</p>
                <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-text sm:text-3xl">{t("project.neft.scaleLabel")}</h2>
              </div>
            </Reveal>
            <div className="mt-5 grid grid-cols-3 gap-3">
              {[
                { value: "21", label: t("project.neft.stat1") },
                { value: "44", label: t("project.neft.stat2") },
                { value: "08", label: t("project.neft.stat3") },
              ].map((item, index) => (
                <Reveal key={item.label} delay={index * 0.05}>
                  <div className="h-full rounded-2xl border border-line bg-surface px-3 py-5 sm:px-5 sm:py-6">
                    <p className="font-heading text-3xl font-semibold tracking-tight text-text sm:text-4xl">{item.value}</p>
                    <p className="mt-2 text-xs leading-5 text-text-secondary sm:text-sm">{item.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>
      )}
      <Section className="border-t border-line">
        <Container size="wide">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl border border-teal/20 bg-teal-soft text-teal">
                <Layers3 className="size-5" aria-hidden />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-teal">{t("projects.foundationTag")}</p>
                <h2 className="mt-1 font-heading text-2xl font-semibold tracking-tight text-text sm:text-3xl">
                  {t("projects.overview")}
                </h2>
              </div>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Reveal>
              <article className="h-full rounded-3xl border border-line bg-surface p-6 sm:p-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">{t("projects.contextTag")}</p>
                <h3 className="mt-5 font-heading text-xl font-semibold text-text">{t("projects.problem")}</h3>
                <p className="mt-3 text-sm leading-7 text-text-secondary">{project.problem}</p>
              </article>
            </Reveal>
            <Reveal delay={0.06}>
              <article className="h-full rounded-3xl border border-line bg-surface p-6 sm:p-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">{t("projects.approachTag")}</p>
                <h3 className="mt-5 font-heading text-xl font-semibold text-text">{t("projects.approach")}</h3>
                <p className="mt-3 text-sm leading-7 text-text-secondary">{project.solution}</p>
              </article>
            </Reveal>
          </div>
        </Container>
      </Section>


      <Section className="pt-0">
        <Container size="wide">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl border border-teal/20 bg-teal-soft text-teal">
                <Sparkles className="size-5" aria-hidden />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-teal">{t("projects.capabilitiesTag")}</p>
                <h2 className="mt-1 font-heading text-2xl font-semibold tracking-tight text-text sm:text-3xl">
                  {t("projects.features")}
                </h2>
              </div>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {project.features.map((feature, index) => (
              <Reveal key={feature} delay={index * 0.04}>
                <div className="flex h-full gap-4 rounded-2xl border border-line bg-surface p-5 sm:p-6">
                  <span className="font-mono text-xs text-teal">0{index + 1}</span>
                  <p className="text-sm leading-7 text-text-secondary">{feature}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>


      {project.slug === "lumo" && <ProjectEngineeringNotes slug="lumo" />}
      {project.slug === "neft" && <ProjectEngineeringNotes slug="neft" />}
      {project.slug === "market" && <ProjectEngineeringNotes slug="market" />}
      {project.slug === "barber" && <ProjectEngineeringNotes slug="barber" />}

      <Section className="border-y border-line bg-surface/40">
        <Container size="wide">
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
            <Reveal>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-teal">{t("projects.buildNotesTag")}</p>
              <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight text-text sm:text-3xl">
                {t("projects.stack")}
              </h2>
              {project.stack.length > 0 ? (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li key={tech} className="rounded-full border border-line bg-surface px-3 py-2 font-mono text-xs text-text-secondary">
                      {tech}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-sm leading-7 text-text-secondary">{project.role}</p>
              )}
            </Reveal>
            <div className="grid gap-6 sm:grid-cols-2">
              <Reveal>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-text">{t("projects.lessons")}</h3>
                  <ul className="mt-4 space-y-3">
                    {project.lessons.map((lesson) => (
                      <li key={lesson} className="flex gap-3 text-sm leading-6 text-text-secondary">
                        <Check className="mt-1 size-4 shrink-0 text-teal" aria-hidden />
                        {lesson}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={0.06}>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-text">{t("projects.next")}</h3>
                  <ul className="mt-4 space-y-3">
                    {project.improvements.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-6 text-text-secondary">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {related.length > 0 && (
        <Section>
          <Container>
            <Reveal>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-teal">{t("projects.moreWorkTag")}</p>
              <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-text sm:text-3xl">{t("projects.more")}</h2>
            </Reveal>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item, index) => (
                <Reveal key={item.slug} delay={index * 0.06}>
                  <ProjectCard project={item} />
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>
      )}
    </>
  );
}
