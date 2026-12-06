"use client";

import Image from "next/image";

import { site } from "@/data/site";

export function PortraitPlaceholder({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const portraitSrc = basePath + "/images/muhammadumar-portrait.webp";

  return (
    <div
      className={"relative isolate aspect-[4/5] overflow-hidden rounded-card border border-line bg-surface-2 " + (className ?? "")}
    >
      <Image
        src={portraitSrc}
        alt={"Portrait of " + site.name}
        fill
        priority={priority}
        sizes="(max-width: 640px) 88vw, (max-width: 1024px) 390px, 360px"
        className="object-cover object-[50%_24%]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080b10]/45 via-transparent to-white/[0.03]"
      />
      <span className="sr-only">Portfolio portrait</span>
    </div>
  );
}
