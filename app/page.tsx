import { ProjectInquiry } from "@/components/layout/project-inquiry";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { Hero } from "@/components/sections/hero";
import { SkillsPreview } from "@/components/sections/skills-preview";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <SkillsPreview />
      <ProjectInquiry />
    </>
  );
}
