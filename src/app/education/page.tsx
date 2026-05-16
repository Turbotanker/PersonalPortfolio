import type { Metadata } from "next";
import { getEducation, getSiteConfig } from "@/lib/content";
import { cardAccentClass } from "@/lib/accents";

export const metadata: Metadata = {
  title: "Education",
  description:
    "Academic trajectory, standout coursework signals, campus leadership tied to computing.",
};

function formatYears(start: string, end?: string | null): string {
  const right = end && end.trim().length > 0 ? end : "Present";
  return `${start} – ${right}`;
}

export default function EducationPage() {
  const schools = getEducation();
  const site = getSiteConfig();

  return (
    <section className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-4 py-14 md:py-20">
      <header className="space-y-3">
        <p className="text-sm uppercase tracking-[0.2em] text-muted">{site.displayName}</p>
        <h1 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
          Education & academic signals
        </h1>
        <p className="max-w-2xl text-base text-muted">
          Backed by{" "}
          <code className="rounded-md bg-violet-soft px-1.5 py-0.5 text-sm text-foreground">
            content/education.json
          </code>
          . Keep this synced with transcripts, advisors, honors, scholarships, and standout
          projects.
        </p>
      </header>

      <div className="grid gap-5">
        {schools.map((school) => (
          <article key={`${school.institution}-${school.degree}`} className={cardAccentClass("violet")}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold">{school.degree}</h2>
                <p className="text-base text-muted">{school.institution}</p>
                {school.location ? <p className="text-sm text-muted">{school.location}</p> : null}
              </div>
              <p className="text-sm uppercase tracking-[0.2em] text-violet">{formatYears(school.start, school.end)}</p>
            </div>
            <ul className="mt-4 grid gap-2">
              {school.highlights.map((item) => (
                <li key={`${school.degree}-${item}`} className="flex gap-2 text-foreground/90">
                  <span className="bullet-violet">★</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
