import { ProjectInquiry } from "@/components/layout/project-inquiry";
import { CoreAdvantages } from "@/components/sections/core-advantages";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { Hero } from "@/components/sections/hero";
import { SkillsPreview } from "@/components/sections/skills-preview";
import { Workflow } from "@/components/sections/workflow";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Workflow />
      <SkillsPreview />
      <CoreAdvantages />
      <FeaturedProjects />
      <ProjectInquiry />
    </>
  );
}
