import type { Metadata } from "next";

import { ProjectsContent } from "@/components/pages/projects-content";

export const metadata: Metadata = {
  title: "Projects",
  description: "Practical web and product development projects.",
};

export default function ProjectsPage() {
  return <ProjectsContent />;
}
