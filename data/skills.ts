import type { SkillGroup } from "@/types";
import { translate, type Locale } from "@/lib/messages";

export function getSkillGroups(locale: Locale): SkillGroup[] {
  return [
    {
      id: "frontend",
      label: translate(locale, "skills.frontend"),
      description: translate(locale, "skills.frontendDesc"),
      skills: [
        { name: "HTML & CSS", level: "learning" },
        { name: "JavaScript", level: "learning" },
        { name: "React", level: "learning" },
        { name: "TypeScript", level: "learning" },
        { name: "Next.js", level: "learning" },
      ],
    },
    {
      id: "backend",
      label: translate(locale, "skills.backend"),
      description: translate(locale, "skills.backendDesc"),
      skills: [
        { name: "Node.js", level: "learning" },
        { name: "REST APIs", level: "learning" },
        { name: "Supabase", level: "comfortable" },
        { name: "PostgreSQL", level: "comfortable" },
      ],
    },
    {
      id: "mobile",
      label: translate(locale, "skills.mobile"),
      description: translate(locale, "skills.mobileDesc"),
      skills: [
        { name: "React Native", level: "learning" },
        { name: "Expo", level: "learning" },
        { name: "Expo Router", level: "comfortable" },
      ],
    },
    {
      id: "tools",
      label: translate(locale, "skills.tools"),
      description: translate(locale, "skills.toolsDesc"),
      skills: [
        { name: "Git & GitHub", level: "comfortable" },
        { name: "VS Code", level: "comfortable" },
        { name: "Figma", level: "comfortable" },
      ],
    },
    {
      id: "motion",
      label: translate(locale, "skills.motion"),
      description: translate(locale, "skills.motionDesc"),
      skills: [
        { name: "Motion (Framer Motion)", level: "comfortable" },
        { name: "CSS transitions & keyframes", level: "comfortable" },
        { name: "GSAP", level: "learning" },
        { name: "SVG animation", level: "learning" },
      ],
    },
    {
      id: "ai-assistants",
      label: translate(locale, "skills.aiAssistants"),
      description: translate(locale, "skills.aiAssistantsDesc"),
      skills: [
        { name: "ChatGPT · Primary", level: "comfortable" },
        { name: "Claude · Primary", level: "comfortable" },
        { name: "Gemini", level: "comfortable" },
        { name: "Grok", level: "comfortable" },
        { name: "DeepSeek", level: "comfortable" },
        { name: "Perplexity", level: "comfortable" },
        { name: "Qwen", level: "comfortable" },
        { name: "Kimi", level: "comfortable" },
      ],
    },
    {
      id: "ai-coding",
      label: translate(locale, "skills.aiCoding"),
      description: translate(locale, "skills.aiCodingDesc"),
      skills: [
        { name: "GitHub Copilot", level: "comfortable" },
        { name: "Cursor", level: "comfortable" },
        { name: "Claude Code", level: "comfortable" },
        { name: "Google Antigravity", level: "comfortable" },
        { name: "Lovable", level: "comfortable" },
        { name: "Replit", level: "comfortable" },
      ],
    },
    {
      id: "ai-creative",
      label: translate(locale, "skills.aiCreative"),
      description: translate(locale, "skills.aiCreativeDesc"),
      skills: [
        { name: "Runway", level: "comfortable" },
        { name: "Midjourney", level: "comfortable" },
        { name: "Sora", level: "comfortable" },
        { name: "Kling AI", level: "comfortable" },
        { name: "Canva AI", level: "comfortable" },
        { name: "Higgsfield", level: "comfortable" },
        { name: "Seedance", level: "comfortable" },
        { name: "Flow", level: "comfortable" },
        { name: "PixVerse", level: "comfortable" },
        { name: "Leonardo AI", level: "comfortable" },
      ],
    },
    {
      id: "ai-3d",
      label: translate(locale, "skills.ai3d"),
      description: translate(locale, "skills.ai3dDesc"),
      skills: [
        { name: "Meshy", level: "comfortable" },
        { name: "Tripo", level: "comfortable" },
        { name: "Hi3D", level: "comfortable" },
      ],
    },
    {
      id: "ai-agents",
      label: translate(locale, "skills.aiAgents"),
      description: translate(locale, "skills.aiAgentsDesc"),
      skills: [
        { name: "AI agent workflows", level: "comfortable" },
        { name: "Desktop Commander", level: "comfortable" },
        { name: "Local Commander", level: "comfortable" },
        { name: "Trueway Commander", level: "comfortable" },
      ],
    },
  ];
}

export function getSkillLevelLabel(
  level: "comfortable" | "learning" | "exploring",
  locale: Locale,
): string {
  return translate(locale, "skills." + level);
}
