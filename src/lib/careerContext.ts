import type { Education, Experience, Interest, Project } from "./content";

/** Compact text injected into assistant system prompt beside PROFILE.md */
export function summarizeStructuredSections(
  projects: Project[],
  experience: Experience[],
  education: Education[],
  interests: Interest[],
  maxChars = 16_000,
): string {
  const lines: string[] = [];

  lines.push("# Projects snapshot");
  for (const p of projects) {
    lines.push(`- ${p.title} (${p.slug}): ${p.summary}`);
    lines.push(`  Tech: ${p.tech.join(", ")}`);
    for (const b of p.bullets) lines.push(`  • ${b}`);
  }

  lines.push("", "# Experience snapshot");
  for (const x of experience) {
    lines.push(`- ${x.role} @ ${x.organization}`);
    lines.push(`  ${x.start}–${x.end ?? "present"}`);
    if (x.location) lines.push(`  ${x.location}`);
    for (const b of x.bullets) lines.push(`  • ${b}`);
  }

  lines.push("", "# Education snapshot");
  for (const e of education) {
    lines.push(`- ${e.degree}, ${e.institution}`);
    lines.push(`  ${e.start}–${e.end ?? "present"}`);
    if (e.location) lines.push(`  ${e.location}`);
    for (const h of e.highlights) lines.push(`  • ${h}`);
  }

  lines.push("", "# Interests snapshot");
  for (const i of interests) {
    lines.push(`- ${i.title}: ${i.summary}`);
    for (const h of i.highlights) lines.push(`  • ${h}`);
    if (i.links?.length) {
      lines.push(`  Links: ${i.links.map((l) => l.href).join(", ")}`);
    }
  }

  const text = lines.join("\n");
  return text.length > maxChars ? text.slice(0, maxChars) : text;
}
