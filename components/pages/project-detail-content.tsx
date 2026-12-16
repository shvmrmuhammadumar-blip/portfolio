"use client";

import { ArrowLeft, ArrowUpRight, Check, Github, Layers3, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ProjectCard, ProjectCover } from "@/components/project-card";
import { ProjectNarrativeImage } from "@/components/project-narrative-image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { getProjectBySlug, getProjects } from "@/data/projects";
import { useTranslation } from "@/lib/i18n";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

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
      <Section className="pb-8 sm:pb-12">
        <Container size="narrow">
          <Reveal>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-2 font-mono text-xs text-text-secondary transition-colors hover:border-line-strong hover:text-text"
            >
              <ArrowLeft className="size-3.5" aria-hidden />
              {t("projects.backAll")}
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-2">
              <Badge tone="teal">{t(categoryKey)}</Badge>
              <Badge tone="neutral">{project.year}</Badge>
              <Badge tone={project.status === "live" ? "success" : "neutral"} dot>{t(statusKey)}</Badge>
            </div>

            <div className="mt-5 grid gap-7 lg:grid-cols-[minmax(0,1fr)_230px] lg:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-teal">
                  {project.slug.toUpperCase()} <span className="px-2 text-text-muted">/</span> {t("projects.caseStudyTag")}
                </p>
                <h1 className="mt-3 font-heading text-5xl font-semibold tracking-[-0.065em] text-text sm:text-6xl lg:text-7xl">
                  {project.title}
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-8 text-text-secondary sm:text-lg">
                  {project.summary}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 lg:justify-end">
                {project.demoUrl && (
                  <Button href={project.demoUrl} rightIcon={<ArrowUpRight className="size-4" />} external>
                    {t("projects.liveDemo")}
                  </Button>
                )}
                {project.repoUrl && (
                  <Button href={project.repoUrl} variant="secondary" leftIcon={<Github className="size-4" />} external>
                    {t("projects.source")}
                  </Button>
                )}
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section className="pt-0 pb-14 sm:pb-20">
        <Container size="narrow">
          <Reveal>
            <div className="overflow-hidden rounded-[26px] border border-line bg-surface p-2 shadow-[0_28px_90px_rgba(0,0,0,0.16)] sm:rounded-[32px] sm:p-3">
              <ProjectCover project={project} />
            </div>
          </Reveal>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {facts.map((fact, index) => (
              <Reveal key={fact.label} delay={index * 0.04}>
                <div className="h-full rounded-2xl border border-line bg-surface/70 px-4 py-4 sm:px-5">
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-text-muted">{fact.label}</p>
                  <p className="mt-2 text-sm font-medium leading-5 text-text">{fact.value}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {project.slug === "market" && <ProjectNarrativeImage project="market" story="catalog" imageSide="left" />}
      {project.slug === "barber" && <ProjectNarrativeImage project="barber" story="achievement" imageSide="left" />}

      {project.slug === "lumo" && (
        <Section className="pt-0 pb-14 sm:pb-20">
          <Container size="narrow">
            <Reveal>
              <div className="grid gap-3 border-b border-line pb-6 sm:grid-cols-[0.7fr_1.3fr] sm:items-end">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-teal">LUMO / PRODUCT INTERFACE</p>
                <div>
                  <h2 className="font-heading text-2xl font-semibold tracking-tight text-text sm:text-3xl">
                    {t("project.lumo.galleryTitle")}
                  </h2>
                  <p className="mt-2 max-w-xl text-sm leading-7 text-text-secondary">
                    {t("project.lumo.galleryDescription")}
                  </p>
                </div>
              </div>
            </Reveal>
            <div className="mt-7 grid gap-5 md:grid-cols-[1.4fr_0.6fr] md:items-center">
              <Reveal>
                <figure className="overflow-hidden rounded-3xl border border-line bg-[#080d0b] p-2 shadow-soft">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                    <Image
                      src={basePath + "/images/lumo/live-desktop.webp"}
                      alt="LUMO live rooms desktop interface"
                      fill
                      sizes="(max-width: 768px) 92vw, 720px"
                      className="object-contain"
                    />
                  </div>
                  <figcaption className="px-3 py-3 font-mono text-[9px] uppercase tracking-[0.16em] text-white/55">
                    01 / {t("project.lumo.galleryLive")}
                  </figcaption>
                </figure>
              </Reveal>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-2">
                <Reveal>
                  <figure className="overflow-hidden rounded-3xl border border-line bg-surface p-1.5 shadow-soft">
                    <div className="relative aspect-[412/873] overflow-hidden rounded-[20px] bg-black">
                      <Image
                        src={basePath + "/images/lumo/chat-mobile.webp"}
                        alt="LUMO mobile chat interface"
                        fill
                        sizes="(max-width: 768px) 42vw, 150px"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="px-1 py-2 text-center font-mono text-[8px] uppercase tracking-[0.12em] text-text-muted">
                      02 / {t("project.lumo.galleryChat")}
                    </figcaption>
                  </figure>
                </Reveal>
                <Reveal delay={0.06}>
                  <figure className="overflow-hidden rounded-3xl border border-line bg-surface p-1.5 shadow-soft">
                    <div className="relative aspect-[412/873] overflow-hidden rounded-[20px] bg-black">
                      <Image
                        src={basePath + "/images/lumo/modules-mobile.webp"}
                        alt="LUMO mobile modules interface"
                        fill
                        sizes="(max-width: 768px) 42vw, 150px"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="px-1 py-2 text-center font-mono text-[8px] uppercase tracking-[0.12em] text-text-muted">
                      03 / {t("project.lumo.galleryModules")}
                    </figcaption>
                  </figure>
                </Reveal>
              </div>
            </div>
          </Container>
        </Section>
      )}

      {project.slug === "neft" && (
        <Section className="pt-0 pb-10 sm:pb-14">
          <Container size="narrow">
            <Reveal>
              <figure className="overflow-hidden rounded-3xl border border-line bg-[#07171d] p-1.5 shadow-soft sm:p-2">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                  <Image
                    src={basePath + "/images/neft/neft-home.png"}
                    alt="NEFT global petroleum intelligence homepage interface"
                    fill
                    sizes="(max-width: 768px) 92vw, 980px"
                    className="object-cover object-top"
                  />
                </div>
                <figcaption className="flex items-center justify-between px-3 py-3 font-mono text-[9px] uppercase tracking-[0.16em] text-white/55">
                  <span>NEFT / PLATFORM INTERFACE</span><span>01 ? 01</span>
                </figcaption>
              </figure>
            </Reveal>
          </Container>
        </Section>
      )}

      {project.slug === "neft" && (
        <Section className="pt-0 pb-14 sm:pb-20">
          <Container size="narrow">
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
        <Container size="narrow">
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

      {project.slug === "market" && <ProjectNarrativeImage project="market" story="cart" imageSide="right" />}
      {project.slug === "barber" && <ProjectNarrativeImage project="barber" story="classes" imageSide="right" />}

      <Section className="pt-0">
        <Container size="narrow">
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

      {project.slug === "market" && <ProjectNarrativeImage project="market" story="saved" imageSide="left" />}
      {project.slug === "barber" && <ProjectNarrativeImage project="barber" story="contact" imageSide="left" />}

      <Section className="border-y border-line bg-surface/40">
        <Container size="narrow">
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
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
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
