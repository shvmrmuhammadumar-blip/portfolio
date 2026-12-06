import type { TimelineEntry } from "@/types";
import { translate, type Locale } from "@/lib/messages";

export function getTimeline(locale: Locale): TimelineEntry[] {
  return [
    {
      id: "lumo",
      date: "2026",
      title: translate(locale, "timeline.1title"),
      description: translate(locale, "timeline.1desc"),
      kind: "project",
    },
    {
      id: "portfolio",
      date: "2026",
      title: translate(locale, "timeline.2title"),
      description: translate(locale, "timeline.2desc"),
      kind: "project",
    },
    {
      id: "learning",
      date: "2026–",
      title: translate(locale, "timeline.3title"),
      description: translate(locale, "timeline.3desc"),
      kind: "milestone",
    },
  ];
}
