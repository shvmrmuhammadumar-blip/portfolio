"use client";

import { ArrowDown, ArrowRight, Github, Instagram } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useRef } from "react";

import { GirihPattern } from "@/components/patterns/girih-pattern";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { useMousePosition } from "@/hooks/use-mouse-position";
import { staggerChildren } from "@/lib/animations";
import { useTranslation } from "@/lib/i18n";
import { site, socialLinks } from "@/data/site";

const icons = { github: Github, instagram: Instagram };

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const mouse = useMousePosition(heroRef);
  const prefersReducedMotion = useReducedMotion();
  const { t } = useTranslation();

  return (
    <div ref={heroRef} className="relative overflow-hidden border-b border-line">
      <div className="pointer-events-none absolute inset-0 opacity-[0.08]">
        <GirihPattern size={88} strokeWidth={1} />
      </div>
      <div
        className="pointer-events-none absolute -right-32 -top-32 size-[480px] rounded-full bg-teal/10 blur-3xl"
        style={prefersReducedMotion ? undefined : { transform: `translate(${mouse.x * 24}px, ${mouse.y * 24}px)` }}
        aria-hidden
      />

      <Container className="relative py-24 sm:py-32">
        <motion.div initial="hidden" animate="visible" variants={staggerChildren(0.08)} className="max-w-3xl">
          <motion.div variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }}>
            <p className="font-mono text-sm text-teal">
              <span className="text-text-muted">{"// "}</span>{t("hero.role").toLowerCase()}
            </p>
          </motion.div>

          <motion.h1
            variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
            className="mt-5 max-w-3xl font-heading text-4xl font-medium leading-[1.1] tracking-tight text-text sm:text-5xl md:text-6xl"
          >
            {t("hero.headline")}
          </motion.h1>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }}
            className="mt-6 max-w-xl text-base text-text-secondary sm:text-lg"
          >
            {t("hero.intro")}
          </motion.p>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Button href="/projects" rightIcon={<ArrowRight className="size-4" />}>{t("hero.viewProjects")}</Button>
            <Button href="/contact" variant="secondary">{t("hero.contact")}</Button>
          </motion.div>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Badge tone={site.available ? "success" : "neutral"} dot>
              {t(site.available ? "common.available" : "common.unavailable")}
            </Badge>
            <Badge tone="teal">{t("hero.learning")}</Badge>
          </motion.div>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }}
            className="mt-10 flex items-center gap-5"
          >
            {socialLinks.map((link) => {
              const Icon = icons[link.icon as keyof typeof icons];
              if (!Icon) return null;
              return (
                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label} className="text-text-muted transition-colors hover:text-text">
                  <Icon className="size-5" aria-hidden />
                </a>
              );
            })}
          </motion.div>
        </motion.div>
      </Container>

      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block">
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="text-text-muted"
        >
          <ArrowDown className="size-4" aria-hidden />
        </motion.div>
      </div>
    </div>
  );
}
