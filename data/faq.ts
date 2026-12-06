import type { FaqEntry } from "@/types";
import { translate, type Locale } from "@/lib/messages";

export function getFaqs(locale: Locale): FaqEntry[] {
  return [
    { question: translate(locale, "contact.q1"), answer: translate(locale, "contact.a1") },
    { question: translate(locale, "contact.q2"), answer: translate(locale, "contact.a2") },
    { question: translate(locale, "contact.q3"), answer: translate(locale, "contact.a3") },
  ];
}
