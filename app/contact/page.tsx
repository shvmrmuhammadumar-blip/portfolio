import type { Metadata } from "next";

import { ContactContent } from "@/components/pages/contact-content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch about websites, digital products and collaboration.",
};

export default function ContactPage() {
  return <ContactContent />;
}
