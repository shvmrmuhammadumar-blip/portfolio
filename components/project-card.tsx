import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useTranslation } from "@/lib/i18n";
import type { Project } from "@/types";

export function ProjectCard({ project }: { project: Project }) {
  const { t } = useTranslation();
  const statusKey =
    project.status === "live"
      ? "projects.statusLive"
      : project.status === "archived"
        ? "projects.statusArchived"
        : "projects.statusProgress";
  const statusTone = project.status === "live" ? "success" : project.status === "archived" ? "neutral" : "teal";

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  return (
    <Card interactive className="group flex h-full flex-col">
      {project.slug === "lumo" && (
        <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-xl border border-line bg-[#090c11]">
          <Image
            src={basePath + "/images/lumo/market-desktop.webp"}
            alt="LUMO Market desktop interface"
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.025]"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-10">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/80">LUMO / MARKET</span>
          </div>
        </div>
      )}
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
