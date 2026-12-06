import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useTranslation } from "@/lib/i18n";
import type { Project } from "@/types";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function ProjectCover({ project }: { project: Project }) {
  if (project.slug === "lumo") {
    return (
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-[#090c11]">
        <Image
          src={basePath + "/images/lumo/market-desktop.webp"}
          alt="LUMO Market desktop interface"
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.025]"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-4 pb-3 pt-10">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/85">LUMO / PRODUCT INTERFACE</span>
        </div>
      </div>
    );
  }

  if (project.slug === "market") {
    return (
      <div
        role="img"
        aria-label="Concept preview for the Chinoz Market commerce project"
        className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[#e9cda9] bg-[#ffe3c3] text-[#191817]"
      >
        <div aria-hidden className="absolute -right-12 -top-20 size-64 rounded-full border-[34px] border-[#e5002b]/10" />
        <div className="relative flex h-full flex-col p-3 sm:p-4">
          <div className="flex items-center justify-between border-b border-[#191817]/15 pb-3">
            <span className="font-heading text-xs font-bold tracking-[-0.06em]">CHINOZ MARKET<span className="text-[#e5002b]">.</span></span>
            <span className="font-mono text-[7px] uppercase tracking-[0.16em] text-[#191817]/55">Curated goods / 01</span>
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-[1.1fr_0.9fr] items-center gap-2">
            <div className="relative z-10">
              <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-[#e5002b]">Find your next favorite</p>
              <p className="mt-1.5 font-heading text-[clamp(16px,1.7vw,23px)] font-semibold leading-[0.98] tracking-[-0.06em]">Good things.<br />Made simple.</p>
              <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#e5002b] px-2 py-1 font-mono text-[7px] font-semibold uppercase tracking-[0.1em] text-white">Explore collection <span aria-hidden>↗</span></span>
            </div>
            <div className="relative flex h-[82%] items-center justify-center">
              <div className="absolute right-2 top-2 h-[82%] w-[74%] rotate-[9deg] rounded-[18px] bg-[#e5002b]/15" />
              <div className="relative flex aspect-[4/5] w-[78%] rotate-[-5deg] items-end overflow-hidden rounded-[16px] border border-black/10 bg-gradient-to-br from-[#f8f1e8] via-[#d8bda1] to-[#9e7962] p-3 shadow-xl">
                <div className="absolute left-[18%] top-[12%] size-[58%] rounded-full border-[18px] border-[#191817]/10" />
                <span className="relative font-mono text-[8px] uppercase tracking-[0.15em] text-[#191817]/75">Everyday objects</span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-[#191817]/15 pt-1.5 font-mono text-[7px] uppercase tracking-[0.12em] text-[#191817]/55">
            <span>Visual direction / concept</span><span>01 — 03</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label="Concept preview for the Barber business website"
      className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[#4b4a40] bg-[#151815] text-[#f4efe4]"
    >
      <div aria-hidden className="absolute -right-16 -top-20 size-72 rounded-full border border-[#d2b477]/20" />
      <div aria-hidden className="absolute -right-7 -top-8 size-52 rounded-full border border-[#d2b477]/15" />
      <div className="relative flex h-full flex-col p-3 sm:p-4">
        <div className="flex items-center justify-between border-b border-white/15 pb-3">
          <span className="font-heading text-xs font-semibold tracking-[0.18em]">BARBER STUDIO</span>
          <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#d2b477]">Barber studio</span>
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-[1.2fr_0.8fr] items-center gap-2">
          <div>
            <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-[#d2b477]">Craft / precision / style</p>
            <p className="mt-1.5 font-heading text-[clamp(16px,1.7vw,23px)] font-medium leading-[0.98] tracking-[-0.055em]">Sharp cuts.<br /><span className="text-[#d2b477]">Quiet</span> confidence.</p>
            <span className="mt-2 inline-flex rounded-full border border-[#d2b477]/60 px-2 py-1 font-mono text-[7px] uppercase tracking-[0.12em] text-[#e8d7b5]">Book an appointment</span>
          </div>
          <div className="relative flex h-full items-center justify-center">
            <div className="relative flex aspect-[4/5] w-[78%] items-center justify-center overflow-hidden rounded-t-full border border-[#d2b477]/35 bg-[radial-gradient(ellipse_at_50%_35%,#65533b_0%,#292b25_48%,#101310_100%)]">
              <div className="absolute bottom-0 h-[65%] w-[68%] rounded-t-[48%] bg-[#0b0d0c]" />
              <div className="absolute top-[18%] size-[34%] rounded-full bg-[#b89a70]/65" />
              <span className="absolute bottom-3 font-mono text-[8px] uppercase tracking-[0.2em] text-[#e8d7b5]">Est. 2026</span>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-white/15 pt-2 font-mono text-[8px] uppercase tracking-[0.15em] text-white/40">
          <span>Visual direction / concept</span><span>02 — 03</span>
        </div>
      </div>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const { t } = useTranslation();
  const statusKey =
    project.status === "live"
      ? "projects.statusLive"
      : project.status === "archived"
        ? "projects.statusArchived"
        : "projects.statusProgress";
  const statusTone = project.status === "live" ? "success" : project.status === "archived" ? "neutral" : "teal";

  return (
    <Card interactive className="group flex h-full flex-col">
      <div className="mb-5">
        <ProjectCover project={project} />
      </div>

      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-text-muted">{project.year}</p>
          <h3 className="mt-1 font-heading text-xl text-text">{project.title}</h3>
        </div>
        <Badge tone={statusTone} dot>{t(statusKey)}</Badge>
      </div>

      <p className="mt-3 flex-1 text-sm text-text-secondary">{project.description}</p>

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <li key={tech}>
            <span className="rounded-md bg-surface-2 px-2 py-1 font-mono text-[11px] text-text-secondary">{tech}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
        <Link href={"/projects/" + project.slug} className="inline-flex items-center gap-1 text-sm font-medium text-text transition-colors group-hover:text-teal">
          {t("projects.caseStudy")} <ArrowUpRight className="size-3.5" aria-hidden />
        </Link>
      </div>
    </Card>
  );
}
