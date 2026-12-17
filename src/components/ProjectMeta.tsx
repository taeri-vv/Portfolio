import type { Project } from "@/data/projects";

export function overviewRows(p: Project) {
  return [
    { label: "기간", value: p.period },
    { label: "인원", value: p.team },
    { label: "역할", value: p.role },
    { label: "툴", value: p.tools.join(", ") },
  ];
}
