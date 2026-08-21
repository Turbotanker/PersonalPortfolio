import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { getSecurityResearch, getSiteConfig } from "@/lib/content";
import { cardAccentClass, securityBulletClass } from "@/lib/accents";

export const metadata: Metadata = {
  title: "Security Research",
  description:
    "Independent security research, certifications, and offensive/defensive tooling.",
};

export default function SecurityResearchPage() {
  const { intro, certifications, focus, toolkit, relatedWork } = getSecurityResearch();
  const site = getSiteConfig();

  return (
    <section className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-4 py-14 md:py-20">
      <header className="space-y-3">
        <p className="text-sm uppercase tracking-[0.2em] text-muted">{site.displayName}</p>
        <h1 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
          Security research & certifications
        </h1>
        <p className="max-w-2xl text-base text-muted">{intro}</p>
      </header>

      <div className={cardAccentClass("security")}>
        <p className="text-xs uppercase tracking-[0.2em] text-security">Certifications</p>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {certifications.map((cert) => (
            <li
              key={cert.name}
              className="rounded-2xl border border-security/20 bg-card/90 p-4 shadow-sm backdrop-blur dark:border-security/25"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-semibold">{cert.name}</h2>
                <span className={cert.status === "earned" ? "badge-security" : "badge-security-pending"}>
                  {cert.status === "earned" ? "Earned" : "In progress"}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted">
                {cert.issuer ? `${cert.issuer}` : null}
                {cert.issuer && cert.period ? " · " : null}
                {cert.period ?? null}
              </p>
              {cert.note ? <p className="mt-3 text-sm text-foreground/90">{cert.note}</p> : null}
            </li>
          ))}
        </ul>
      </div>

      <div className={cardAccentClass("amber")}>
        <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
          <h2 className="text-2xl font-semibold">{focus.title}</h2>
          <time className="text-sm uppercase tracking-[0.2em] text-muted">{focus.period}</time>
        </div>
        <ul className="mt-4 space-y-2">
          {focus.bullets.map((bullet, index) => (
            <li key={bullet} className="flex gap-2">
              <span className={securityBulletClass(index)} />
              <span className="text-foreground/90">{bullet}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={cardAccentClass("violet")}>
        <p className="text-xs uppercase tracking-[0.2em] text-violet">Toolkit</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {toolkit.map((tool) => (
            <li
              key={tool}
              className="rounded-full bg-violet-soft/80 px-3 py-1 text-xs font-medium uppercase tracking-wide text-foreground dark:bg-violet-soft/30"
            >
              {tool}
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-4">
        <p className="text-xs uppercase tracking-[0.2em] text-muted">Related work</p>
        <ul className="grid gap-4">
          {relatedWork.map((item) => (
            <li key={item.href} className={cardAccentClass("coral")}>
              <h3 className="text-lg font-semibold">{item.label}</h3>
              <p className="mt-2 text-sm text-foreground/90">{item.description}</p>
              <div className="mt-4">
                <ButtonLink href={item.href} variant="secondary">
                  View details →
                </ButtonLink>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
