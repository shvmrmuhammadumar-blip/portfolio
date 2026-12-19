"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useTranslation } from "@/lib/i18n";
import type { Project } from "@/types";

type ProjectCoverAsset = {
  src: string;
  alt: string;
  address: string;
};

const coverAssets: Record<string, ProjectCoverAsset> = {
  lumo: {
    src: "/images/lumo/live-desktop.webp",
    alt: "LUMO social platform desktop interface",
    address: "LUMO / SOCIAL PLATFORM",
  },
  neft: {
    src: "/images/neft/neft-gallery-01-home.png",
    alt: "NEFT petroleum and Earth resources platform homepage",
    address: "NEFT / ENERGY INTELLIGENCE",
  },
  market: {
    src: "/images/market/afzal-home.webp",
    alt: "AFZAL Market ecommerce storefront homepage",
    address: "AFZAL / ONLINE MARKET",
  },
  barber: {
    src: "/images/barber/barber-home.webp",
    alt: "SHUHRAT Barber portfolio website homepage",
    address: "SHUHRAT / BARBER PORTFOLIO",
  },
};

function assetPath(path: string) {
  return (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + path;
}

export function ProjectCover({ project }: { project: Project }) {
  const { locale } = useTranslation();
  const previewLabel =
    locale === "uz" ? "LOYIHA KO‘RINISHI" : locale === "ru" ? "ПРЕЗЕНТАЦИЯ" : "PROJECT PREVIEW";
  const cover = coverAssets[project.slug] ?? {
    src: "/images/muhammadumar-portrait.webp",
    alt: project.title + " project preview",
    address: project.title.toUpperCase() + " / PROJECT PREVIEW",
  };

  return (
    <div
      role="img"
      aria-label={cover.alt}
      className="project-cover group relative isolate aspect-[16/10] overflow-hidden rounded-xl border border-[#294238]/30 bg-[#0b1511] text-white shadow-[0_18px_48px_rgba(0,0,0,0.18)] transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1 hover:border-[#83b99c]/45 hover:shadow-[0_26px_62px_rgba(0,0,0,0.28)] active:scale-[0.99]"
    >
      <div className="flex h-10 items-center gap-2 border-b border-white/10 bg-[#111b17] px-3 sm:px-4">
        <span className="flex shrink-0 gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-[#df8b72]" />
          <span className="size-2 rounded-full bg-[#d9b86f]" />
          <span className="size-2 rounded-full bg-[#7eae87]" />
        </span>
        <span className="ml-2 min-w-0 flex-1 truncate font-mono text-[9px] tracking-[0.1em] text-white/55 sm:text-[10px]">
          {cover.address.toLowerCase()}
        </span>
        <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-white/35">
          {previewLabel}
        </span>
      </div>
      <div className="relative h-[calc(100%-2.5rem)] overflow-hidden bg-[#101914]">
        <Image
          src={assetPath(cover.src)}
          alt={cover.alt}
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 600px"
          quality={90}
          loading="lazy"
          className="object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07110c]/35 via-transparent to-white/[0.035]"
        />
      </div>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const { locale, t } = useTranslation();

  const statusKey =
    project.status === "live"
      ? "projects.statusLive"
      : project.status === "archived"
        ? "projects.statusArchived"
        : "projects.statusProgress";
  const categoryKey =
    project.category === "landing-page"
      ? "projects.landing"
      : project.category === "tool"
        ? "projects.tools"
        : project.category === "experiment"
          ? "projects.experiments"
          : "projects.webApps";
  const statusTone = project.status === "live" ? "success" : project.status === "archived" ? "neutral" : "teal";
  const technologies = project.stack.slice(0, 4);
  const extraTechnologyCount = Math.max(0, project.stack.length - technologies.length);

  return (
    <article className="h-full min-w-0">
      <Card className="group flex h-full min-h-[34rem] flex-col border-line bg-surface p-4 shadow-soft transition-[border-color,box-shadow] duration-300 hover:border-line-strong hover:shadow-[0_24px_58px_rgba(0,0,0,0.22)] sm:p-5">
        <div className="mb-5">
          <ProjectCover project={project} />
        </div>

        <div className="flex min-h-7 items-center justify-between gap-3">
          <span className="min-w-0 truncate font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
            {String(project.year)} <span className="px-1.5 text-teal">/</span> {t(categoryKey)}
          </span>
          <Badge
            tone={statusTone}
            dot
            className="shrink-0 border-white/45 bg-white/65 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/[0.06]"
          >
            {t(statusKey)}
          </Badge>
        </div>

        <h3 className="mt-3 min-h-8 font-heading text-2xl font-semibold tracking-tight text-text sm:text-[1.65rem]">
          {project.title}
        </h3>

        <p className="mt-3 min-h-[4.5rem] line-clamp-3 text-sm leading-6 text-text-secondary">
          {project.description}
        </p>

        <div className="mt-4 min-h-[4.25rem]">
          <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.16em] text-text-muted">
            {locale === "uz" ? "TEXNOLOGIYALAR" : locale === "ru" ? "ТЕХНОЛОГИИ" : "TECH STACK"}
          </p>
          <ul className="flex flex-wrap content-start gap-1.5">
            {technologies.map((tech) => (
              <li key={tech}>
                <span className="inline-flex min-h-6 items-center rounded-md border border-line bg-surface-2 px-2 py-1 font-mono text-[10px] text-text-secondary">
                  {tech}
                </span>
              </li>
            ))}
            {extraTechnologyCount > 0 && (
              <li>
                <span className="inline-flex min-h-6 items-center rounded-md border border-line bg-surface-2 px-2 py-1 font-mono text-[10px] text-text-muted">
                  +{extraTechnologyCount}
                </span>
              </li>
            )}
          </ul>
        </div>

        <div className="mt-auto flex min-h-14 items-center justify-between border-t border-line pt-4">
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-text-muted">
            {locale === "uz" ? "LOYIHA TAFSILOTLARI" : locale === "ru" ? "О ПРОЕКТЕ" : "CASE STUDY"}
          </span>
          <Link
            href={"/projects/" + project.slug}
            className="project-case-link inline-flex min-h-10 items-center gap-2 rounded-full border border-line px-3.5 text-xs font-semibold text-text transition-[color,background,border-color,transform] duration-200 hover:translate-x-0.5 hover:border-teal/50 hover:bg-teal-soft hover:text-teal active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal"
          >
            {t("projects.caseStudy")} <ArrowUpRight className="size-3.5" aria-hidden />
          </Link>
        </div>
      </Card>
    </article>
  );
}
