import type { Metadata } from "next";

import { SkillsContent } from "@/components/pages/skills-content";

export const metadata: Metadata = {
  title: "Skills",
  description: "An honest overview of current development skills and technologies.",
};

export default function SkillsPage() {
  return <SkillsContent />;
}
