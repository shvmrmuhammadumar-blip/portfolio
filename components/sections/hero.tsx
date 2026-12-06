"use client";

import { ArrowDown, ArrowRight, Github, Instagram, Mail, Phone, Send } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useRef } from "react";

import { GirihPattern } from "@/components/patterns/girih-pattern";
import { PortraitPlaceholder } from "@/components/portrait-placeholder";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { useMousePosition } from "@/hooks/use-mouse-position";
import { staggerChildren } from "@/lib/animations";
import { useTranslation } from "@/lib/i18n";
import { site, socialLinks } from "@/data/site";

const icons = { github: Github, instagram: Instagram, telegram: Send, mail: Mail, phone: Phone };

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
        style={prefersReducedMotion ? undefined : { transform: "translate(" + (mouse.x * 24) + "px, " + (mouse.y * 24) + "px)" }}
        aria-hidden
      />

      <Container className="relative py-20 sm:py-28 lg:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(300px,390px)] lg:gap-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerChildren(0.08)}
            className="max-w-3xl"
          >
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
                  <a key={link.label} href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined} aria-label={link.label} className="text-text-muted transition-colors hover:text-text">
                    <Icon className="size-5" aria-hidden />
                  </a>
                );
              })}
            </motion.div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[330px] sm:max-w-[390px] lg:mx-0 lg:ml-auto"
          >
            <div aria-hidden className="absolute -inset-4 rotate-3 rounded-[2rem] border border-line/80" />
            <div aria-hidden className="absolute -inset-8 rounded-full bg-teal/10 blur-3xl" />
            <div className="relative">
              <PortraitPlaceholder
                priority
                className="relative z-10 rounded-[1.65rem] border border-line/80 shadow-[0_30px_90px_rgba(0,0,0,0.32)]"
              />
              <div className="absolute inset-x-4 bottom-4 z-20 rounded-xl border border-white/15 bg-[#080b10]/75 px-4 py-3 shadow-lg backdrop-blur-md">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-teal">{t("hero.role")}</p>
                <p className="mt-1 font-heading text-sm text-white">{site.name}</p>
              </div>
            </div>
          </motion.div>
        </div>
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
