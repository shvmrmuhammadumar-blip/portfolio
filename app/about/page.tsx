import type { Metadata } from "next";

import { AboutContent } from "@/components/pages/about-content";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: "About " + site.name + ", a web developer building useful digital products.",
};

export default function AboutPage() {
  return <AboutContent />;
}
