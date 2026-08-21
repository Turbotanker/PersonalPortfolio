import type { Education, Experience, Interest, Project, SecurityResearchContent } from "./content";

/** Compact text injected into assistant system prompt beside PROFILE.md */
export function summarizeStructuredSections(
  projects: Project[],
  experience: Experience[],
  education: Education[],
  interests: Interest[],
  securityResearch?: SecurityResearchContent,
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

  if (securityResearch) {
    lines.push("", "# Security research & certifications snapshot");
    lines.push(`- ${securityResearch.intro}`);
    for (const cert of securityResearch.certifications) {
      lines.push(
        `  • Certification: ${cert.name}${cert.issuer ? ` (${cert.issuer})` : ""} — ${cert.status}${cert.period ? `, ${cert.period}` : ""}`,
      );
      if (cert.note) lines.push(`    ${cert.note}`);
    }
    lines.push(`  Focus: ${securityResearch.focus.title} (${securityResearch.focus.period})`);
    for (const b of securityResearch.focus.bullets) lines.push(`  • ${b}`);
    lines.push(`  Toolkit: ${securityResearch.toolkit.join(", ")}`);
    for (const r of securityResearch.relatedWork) lines.push(`  • Related: ${r.label} — ${r.description}`);
  }

  const text = lines.join("\n");
  return text.length > maxChars ? text.slice(0, maxChars) : text;
}
