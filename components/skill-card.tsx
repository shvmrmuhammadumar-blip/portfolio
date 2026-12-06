"use client";

import { Card } from "@/components/ui/card";
import { useTranslation } from "@/lib/i18n";
import type { SkillGroup, SkillLevel } from "@/types";

const levelTone: Record<SkillLevel, "success" | "teal" | "neutral"> = {
  comfortable: "success",
  learning: "teal",
  exploring: "neutral",
};

export function SkillCard({ group }: { group: SkillGroup }) {
  const { t } = useTranslation();

  return (
    <Card className="flex h-full flex-col">
      <div className="border-b border-line pb-4">
        <h3 className="font-heading text-xl text-text">{group.label}</h3>
        <p className="mt-2 text-sm leading-relaxed text-text-secondary">{group.description}</p>
      </div>

      <ul className="mt-4 space-y-3">
        {group.skills.map((skill) => (
          <li key={skill.name} className="flex items-center justify-between gap-3">
            <span className="min-w-0 text-sm text-text">{skill.name}</span>
            <span
              className={`shrink-0 rounded-full border px-2 py-1 font-mono text-[10px] ${
                skill.level === "comfortable"
                  ? "border-success/20 bg-success/10 text-success"
                  : skill.level === "learning"
                    ? "border-teal/20 bg-teal-soft text-teal"
                    : "border-line bg-surface-2 text-text-muted"
              }`}
            >
              {t(`skills.${skill.level}`)}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
