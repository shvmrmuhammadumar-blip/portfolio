"use client";

import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { useTranslation } from "@/lib/i18n";

export function ContactCta() {
  const { t } = useTranslation();

  return (
    <Section>
      <Container size="narrow">
        <Reveal className="relative isolate overflow-hidden rounded-card border border-white/65 bg-white/70 p-10 text-center shadow-[0_20px_70px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:p-14 dark:border-white/10 dark:bg-[#151b24]/65">
          <div aria-hidden className="pointer-events-none absolute -right-16 -top-24 size-64 rounded-full bg-teal/10 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-28 -left-16 size-56 rounded-full bg-gold/10 blur-3xl" />
          <div className="relative z-10">
            <p className="font-mono text-xs text-teal">{"// "}{t("home.ctaEyebrow")}</p>
            <h2 className="mt-3 font-heading text-3xl text-text sm:text-4xl">{t("home.ctaTitle")}</h2>
            <p className="mx-auto mt-3 max-w-md text-text-secondary">{t("home.ctaDesc")}</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button href="/contact" rightIcon={<ArrowRight className="size-4" />}>{t("home.ctaButton")}</Button>
              <Button href="/about" variant="outline">{t("home.ctaAbout")}</Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
