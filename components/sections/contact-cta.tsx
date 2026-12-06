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
        <Reveal className="rounded-card border border-line bg-surface p-10 text-center shadow-soft sm:p-14">
          <p className="font-mono text-xs text-teal">{"// "}{t("home.ctaEyebrow")}</p>
          <h2 className="mt-3 font-heading text-3xl text-text sm:text-4xl">{t("home.ctaTitle")}</h2>
          <p className="mx-auto mt-3 max-w-md text-text-secondary">{t("home.ctaDesc")}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button href="/contact" rightIcon={<ArrowRight className="size-4" />}>{t("home.ctaButton")}</Button>
            <Button href="/about" variant="outline">{t("home.ctaAbout")}</Button>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
