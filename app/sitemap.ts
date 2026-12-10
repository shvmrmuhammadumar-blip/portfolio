import type { MetadataRoute } from "next";

import { projectSlugs } from "@/data/projects";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/about", "/projects", "/skills", "/contact"].map((path) => ({
    url: `${site.url}${path || "/"}`,
    lastModified: new Date(),
  }));

  const projectRoutes = projectSlugs.map((slug) => ({
    url: `${site.url}/projects/${slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...projectRoutes];
}
