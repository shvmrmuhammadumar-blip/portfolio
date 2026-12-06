"use client";

import { Github, Instagram, Mail, MapPin, Phone, Send } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { getFaqs } from "@/data/faq";
import { site, socialLinks } from "@/data/site";
import { useTranslation } from "@/lib/i18n";

export function ContactContent() {
  const { locale, t } = useTranslation();
  const faqs = getFaqs(locale);
  const instagram = socialLinks.find((link) => link.icon === "instagram");
  const github = socialLinks.find((link) => link.icon === "github");
  const telegram = socialLinks.find((link) => link.icon === "telegram");
  const email = socialLinks.find((link) => link.icon === "mail");

  return (
    <Section>
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <Eyebrow>{t("contact.eyebrow")}</Eyebrow>
            <h1 className="mt-3 font-heading text-4xl text-text sm:text-5xl">{t("contact.title")}</h1>
            <p className="mt-4 max-w-md text-text-secondary">{t("contact.desc")}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Badge tone={site.available ? "success" : "neutral"} dot>
                {t(site.available ? "common.available" : "common.unavailable")}
              </Badge>
              <Badge tone="neutral">
                <MapPin className="mr-1 inline size-3" aria-hidden />
                {site.location}
              </Badge>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={"tel:" + site.phone} leftIcon={<Phone className="size-4" />}>
                {site.phoneDisplay}
              </Button>
              {instagram && (
                <Button href={instagram.href} external leftIcon={<Instagram className="size-4" />}>
                  {t("contact.instagram")}
                </Button>
              )}
              {telegram && (
                <Button href={telegram.href} external variant="secondary" leftIcon={<Send className="size-4" />}>
                  Telegram
                </Button>
              )}
              {email && (
                <Button href={email.href} variant="secondary" leftIcon={<Mail className="size-4" />}>
                  {site.email}
                </Button>
              )}
              {github && (
                <Button href={github.href} external variant="secondary" leftIcon={<Github className="size-4" />}>
                  {t("contact.github")}
                </Button>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-card border border-line bg-surface p-6 shadow-soft sm:p-8">
              <h2 className="font-heading text-xl text-text">{t("contact.faq")}</h2>
              <dl className="mt-5 space-y-5">
                {faqs.map((faq) => (
                  <div key={faq.question}>
                    <dt className="text-sm font-medium text-text">{faq.question}</dt>
                    <dd className="mt-1 text-sm text-text-secondary">{faq.answer}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
