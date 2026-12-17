import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useTranslation } from "@/lib/i18n";
import type { Project } from "@/types";

export function ProjectCover({ project }: { project: Project }) {
  if (project.slug === "lumo") {
    return (
      <div
        role="img"
        aria-label="LUMO social platform visual identity and product concept"
        className="group relative aspect-[16/10] overflow-hidden rounded-xl border border-[#29352f] bg-[#080d0b] text-white"
      >
        <div aria-hidden className="absolute -right-16 -top-24 size-72 rounded-full border border-[#d8ff72]/15" />
        <div aria-hidden className="absolute -right-4 -top-12 size-56 rounded-full border border-[#d8ff72]/10" />
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(216,255,114,0.13),transparent_48%)]" />
        <div className="relative flex h-full flex-col justify-between p-4 sm:p-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="font-heading text-sm font-bold tracking-[0.22em]">LUMO<span className="text-[#d8ff72]">.</span></span>
            <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/45">SOCIAL PLATFORM / 2026</span>
          </div>
          <div className="grid flex-1 grid-cols-[1fr_0.8fr] items-center gap-2 sm:gap-4">
            <div className="relative z-10">
              <p className="font-mono text-[8px] uppercase tracking-[0.22em] text-[#d8ff72] sm:text-[10px]">One space. More connection.</p>
              <h3 className="mt-2 font-heading text-[clamp(25px,4vw,48px)] font-semibold leading-[0.92] tracking-[-0.07em]">Social,<br />in a new<br /><span className="text-[#d8ff72]">light.</span></h3>
              <p className="mt-3 max-w-[220px] text-[9px] leading-4 text-white/50 sm:text-xs sm:leading-5">Posts · Stories · Chat · Communities</p>
            </div>
            <div className="relative mx-auto aspect-[0.82] w-[82%] max-w-[190px] rotate-[5deg] rounded-[22px] border border-white/15 bg-[#111a16]/90 p-2 shadow-[0_22px_55px_rgba(0,0,0,0.55)] transition-transform duration-700 group-hover:rotate-0">
              <div className="flex items-center justify-between rounded-xl bg-[#1a261e] px-2 py-2">
                <span className="font-heading text-[9px] font-bold tracking-widest">LUMO</span>
                <span className="size-2 rounded-full bg-[#d8ff72]" />
              </div>
              <div className="mt-2 grid grid-cols-3 gap-1.5">
                <div className="aspect-square rounded-full border border-[#d8ff72]/60 bg-[#d8ff72]/15" />
                <div className="aspect-square rounded-full border border-white/20 bg-white/5" />
                <div className="aspect-square rounded-full border border-white/20 bg-white/5" />
              </div>
              <div className="mt-2 space-y-1.5 rounded-xl bg-[#1a261e] p-2">
                <div className="h-2 w-2/5 rounded-full bg-white/70" />
                <div className="aspect-[1.25] rounded-lg bg-[linear-gradient(135deg,#263b2a,#8da75b_55%,#d8ff72)]" />
                <div className="h-1.5 w-3/4 rounded-full bg-white/20" />
                <div className="h-1.5 w-1/2 rounded-full bg-white/10" />
              </div>
              <div className="mt-2 flex justify-around rounded-lg bg-[#1a261e] py-2">
                <span className="size-2 rounded-full bg-[#d8ff72]" />
                <span className="size-2 rounded-full bg-white/25" />
                <span className="size-2 rounded-full bg-white/25" />
                <span className="size-2 rounded-full bg-white/25" />
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[8px] uppercase tracking-[0.15em] text-white/40">
            <span>Product direction / concept</span><span className="text-[#d8ff72]">01 — 03</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.slug === "neft") {
    return (
      <div
        role="img"
        aria-label="NEFT petroleum, Earth and energy intelligence platform visual"
        className="group relative aspect-[16/10] overflow-hidden rounded-xl border border-[#31515a] bg-[#07171d] text-[#f2eadb]"
      >
        <div aria-hidden className="absolute -right-16 -top-20 size-80 rounded-full border border-[#87b8b2]/20" />
        <div aria-hidden className="absolute -right-7 -top-9 size-64 rounded-full border border-[#87b8b2]/20" />
        <div aria-hidden className="absolute -right-1 top-2 size-52 rounded-full border border-[#d79a62]/25" />
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_76%_48%,rgba(91,157,155,0.23),transparent_48%)]" />
        <svg aria-hidden viewBox="0 0 340 340" className="absolute -right-2 top-1/2 w-[53%] -translate-y-1/2 text-[#9cc5bd]/50 transition-transform duration-700 group-hover:rotate-6">
          <circle cx="170" cy="170" r="118" fill="none" stroke="currentColor" strokeWidth="1" />
          <ellipse cx="170" cy="170" rx="54" ry="118" fill="none" stroke="currentColor" strokeWidth="1" />
          <ellipse cx="170" cy="170" rx="118" ry="42" fill="none" stroke="currentColor" strokeWidth="1" />
          <path d="M58 132 C112 158 226 158 282 132 M58 208 C112 182 226 182 282 208" fill="none" stroke="currentColor" strokeWidth="1" />
          <path d="M170 52 C136 99 136 241 170 288 M170 52 C204 99 204 241 170 288" fill="none" stroke="currentColor" strokeWidth="1" />
          <circle cx="250" cy="99" r="5" fill="#e2a36d" />
          <circle cx="92" cy="226" r="4" fill="#e2a36d" />
        </svg>
        <div className="relative flex h-full flex-col justify-between p-4 sm:p-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="font-heading text-sm font-bold tracking-[0.22em]">NEFT<span className="text-[#e2a36d]">.</span></span>
            <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/45">EARTH / ENERGY / INDUSTRY</span>
          </div>
          <div className="relative z-10 max-w-[66%]">
            <p className="font-mono text-[8px] uppercase tracking-[0.22em] text-[#e2a36d] sm:text-[10px]">Connected resource intelligence</p>
            <h3 className="mt-2 font-heading text-[clamp(24px,4vw,46px)] font-semibold leading-[0.94] tracking-[-0.07em]">Explore<br />the <span className="text-[#a8d0c6]">systems</span><br />shaping Earth.</h3>
            <p className="mt-3 max-w-[220px] text-[9px] leading-4 text-white/55 sm:text-xs sm:leading-5">Petroleum knowledge · Market history · Earth atlas</p>
          </div>
          <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-3 font-mono text-[8px] uppercase tracking-[0.15em] text-white/55 sm:gap-4">
            <span><b className="text-[#e2a36d]">21</b> PORTALS</span><span><b className="text-[#e2a36d]">44</b> TOPICS</span><span><b className="text-[#e2a36d]">08</b> LANGUAGES</span>
          </div>
        </div>
      </div>
    );
  }
  if (project.slug === "market") {
    return (
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[#e9cda9] bg-[#fff7ed]">
        <Image
          src={(process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/images/market/afzal-home.webp"}
          alt="Afzal Market original homepage screenshot"
          fill
          sizes="(max-width: 640px) 92vw, 600px"
          className="object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[#d4d0c7] bg-[#f2f0eb]">
      <Image
        src={(process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/images/barber/barber-home.webp"}
        alt="Shuhrat Ismatillayev original barber portfolio homepage screenshot"
        fill
        sizes="(max-width: 640px) 92vw, 600px"
        className="object-cover object-top"
      />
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
  const destination = project.demoUrl ?? "/projects/" + project.slug;
  const external = Boolean(project.demoUrl);

  return (
    <a
      href={destination}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={project.title}
      className="block h-full rounded-card outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      <Card interactive className="group flex h-full flex-col">
        <div className="mb-5">
          <ProjectCover project={project} />
        </div>

        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-mono text-xs text-text-muted">{project.year}</p>
            <h3 className="mt-1 font-heading text-xl text-text">{project.title}</h3>
          </div>
          <Badge tone={statusTone} dot className="border-white/45 bg-white/65 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/[0.06]">{t(statusKey)}</Badge>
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
          <span className="inline-flex items-center gap-1 text-sm font-medium text-text transition-colors group-hover:text-teal">
            {t("projects.liveDemo")} <ArrowUpRight className="size-3.5" aria-hidden />
          </span>
        </div>
      </Card>
    </a>
  );
}
