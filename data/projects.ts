import type { Project } from "@/types";
import { translate, type Locale } from "@/lib/messages";

export const projectSlugs = ["lumo", "neft", "market", "barber"];

export function getProjects(locale: Locale): Project[] {
  return [
    {
      slug: "lumo",
      title: "LUMO",
      repoUrl: "https://github.com/shvmrmuhammadumar-blip/shvmrmuhammad-blip.github.io",
      demoUrl: "https://shvmrmuhammadumar-blip.github.io/lumo/",
      description: translate(locale, "project.lumo.description"),
      summary: translate(locale, "project.lumo.summary"),
      category: "web-app",
      status: "in-progress",
      stack: ["Expo", "React Native", "TypeScript", "Supabase"],
      year: 2026,
      role: translate(locale, "project.lumo.role"),
      featured: true,
      problem: translate(locale, "project.lumo.problem"),
      solution: translate(locale, "project.lumo.solution"),
      features: [
        translate(locale, "project.lumo.feature1"),
        translate(locale, "project.lumo.feature2"),
        translate(locale, "project.lumo.feature3"),
        translate(locale, "project.lumo.feature4"),
      ],
      lessons: [
        translate(locale, "project.lumo.lesson1"),
        translate(locale, "project.lumo.lesson2"),
      ],
      improvements: [
        translate(locale, "project.lumo.improve1"),
        translate(locale, "project.lumo.improve2"),
      ],
    },
    {
      slug: "neft",
      title: "NEFT",
      repoUrl: "https://github.com/shvmrmuhammadumar-blip/neft",
      demoUrl: "https://shvmrmuhammadumar-blip.github.io/neft/",
      description: translate(locale, "project.neft.description"),
      summary: translate(locale, "project.neft.summary"),
      category: "web-app",
      status: "in-progress",
      stack: ["React", "TypeScript", "Vite", "Node.js", "Leaflet", "CSS"],
      year: 2026,
      role: translate(locale, "project.neft.role"),
      featured: true,
      problem: translate(locale, "project.neft.problem"),
      solution: translate(locale, "project.neft.solution"),
      features: [
        translate(locale, "project.neft.feature1"),
        translate(locale, "project.neft.feature2"),
        translate(locale, "project.neft.feature3"),
        translate(locale, "project.neft.feature4"),
      ],
      lessons: [
        translate(locale, "project.neft.lesson1"),
        translate(locale, "project.neft.lesson2"),
      ],
      improvements: [
        translate(locale, "project.neft.improve1"),
        translate(locale, "project.neft.improve2"),
      ],
    },
    {
      slug: "market",
      title: "Market",
      repoUrl: "https://github.com/shvmrmuhammadumar-blip/market",
      demoUrl: "https://shvmrmuhammadumar-blip.github.io/market/",
      description: translate(locale, "project.market.description"),
      summary: translate(locale, "project.market.summary"),
      category: "web-app",
      status: "in-progress",
      stack: [],
      year: 2026,
      role: translate(locale, "project.market.role"),
      featured: true,
      problem: translate(locale, "project.market.problem"),
      solution: translate(locale, "project.market.solution"),
      features: [
        translate(locale, "project.market.feature1"),
        translate(locale, "project.market.feature2"),
        translate(locale, "project.market.feature3"),
        translate(locale, "project.market.feature4"),
      ],
      lessons: [
        translate(locale, "project.market.lesson1"),
        translate(locale, "project.market.lesson2"),
      ],
      improvements: [
        translate(locale, "project.market.improve1"),
        translate(locale, "project.market.improve2"),
      ],
    },
    {
      slug: "barber",
      title: "Barber",
      repoUrl: "https://github.com/shvmrmuhammadumar-blip/barber",
      demoUrl: "https://shvmrmuhammadumar-blip.github.io/barber/",
      description: translate(locale, "project.barber.description"),
      summary: translate(locale, "project.barber.summary"),
      category: "landing-page",
      status: "in-progress",
      stack: [],
      year: 2026,
      role: translate(locale, "project.barber.role"),
      featured: true,
      problem: translate(locale, "project.barber.problem"),
      solution: translate(locale, "project.barber.solution"),
      features: [
        translate(locale, "project.barber.feature1"),
        translate(locale, "project.barber.feature2"),
        translate(locale, "project.barber.feature3"),
        translate(locale, "project.barber.feature4"),
      ],
      lessons: [
        translate(locale, "project.barber.lesson1"),
        translate(locale, "project.barber.lesson2"),
      ],
      improvements: [
        translate(locale, "project.barber.improve1"),
        translate(locale, "project.barber.improve2"),
      ],
    },
  ];
}

export function getFeaturedProjects(locale: Locale) {
  return getProjects(locale).filter((project) => project.featured);
}

export function getProjectBySlug(slug: string, locale: Locale) {
  return getProjects(locale).find((project) => project.slug === slug);
}
