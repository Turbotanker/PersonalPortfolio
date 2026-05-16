import type { Metadata } from "next";
import { getExperience, getSiteConfig } from "@/lib/content";
import { cardAccentClass, experienceBulletClass, experienceDotClass } from "@/lib/accents";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Work history, internships, and related roles—with contributions and timelines.",
};

function formatDates(start: string, end?: string | null): string {
  const right = end && end.trim().length > 0 ? end : "Present";
  return `${start} – ${right}`;
}

export default function ExperiencePage() {
  const roles = getExperience();
  const site = getSiteConfig();

  return (
    <section className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-4 py-14 md:py-20">
      <header className="space-y-3">
        <p className="text-sm uppercase tracking-[0.2em] text-muted">{site.displayName}</p>
        <h1 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
          Professional experience
        </h1>
        <p className="max-w-2xl text-base text-muted">
          Content comes from{" "}
          <code className="rounded-md bg-amber-soft px-1.5 py-0.5 text-sm text-foreground">
            content/experience.json
          </code>{" "}
          and syncs exactly with whatever the assistant is allowed to say.
        </p>
      </header>

      <ol className="timeline-rail">
        {roles.map((role, index) => (
          <li key={`${role.organization}-${role.role}`} className="relative">
            <span className={experienceDotClass(index)} />
            <div className={`${cardAccentClass(index % 2 === 0 ? "amber" : "coral")}`}>
              <div className="flex flex-col gap-1 md:flex-row md:justify-between md:gap-8">
                <div>
                  <p className="text-sm font-medium text-amber">{role.organization}</p>
                  <h2 className="text-2xl font-semibold">{role.role}</h2>
                  {role.location ? <p className="text-sm text-muted">{role.location}</p> : null}
                </div>
                <time className="text-sm uppercase tracking-[0.2em] text-muted">
                  {formatDates(role.start, role.end)}
                </time>
              </div>
              <ul className="mt-4 space-y-2">
                {role.bullets.map((bullet, bulletIndex) => (
                  <li key={`${role.organization}-${bullet}`} className="flex gap-2">
                    <span className={experienceBulletClass(bulletIndex)} />
                    <span className="text-foreground/90">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
