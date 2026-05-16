import type { Metadata } from "next";
import { getExperience, getSiteConfig } from "@/lib/content";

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
        <p className="text-sm uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
          {site.displayName}
        </p>
        <h1 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
          Professional experience
        </h1>
        <p className="max-w-2xl text-base text-zinc-600 dark:text-zinc-400">
          Content comes from{" "}
          <code className="rounded-md bg-zinc-100 px-1.5 py-0.5 text-sm dark:bg-zinc-900">
            content/experience.json
          </code>{" "}
          and syncs exactly with whatever the assistant is allowed to say.
        </p>
      </header>

      <ol className="relative space-y-8 border-l border-dashed border-zinc-300 pl-6 dark:border-zinc-800">
        {roles.map((role) => (
          <li key={`${role.organization}-${role.role}`} className="relative">
            <span className="absolute -left-[calc(18px)] top-4 h-2.5 w-2.5 rounded-full bg-foreground opacity-75" />
            <div className="rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-sm dark:border-zinc-900 dark:bg-white/[0.03]">
              <div className="flex flex-col gap-1 md:flex-row md:justify-between md:gap-8">
                <div>
                  <p className="text-sm font-medium text-zinc-500">{role.organization}</p>
                  <h2 className="text-2xl font-semibold">{role.role}</h2>
                  {role.location ? (
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">{role.location}</p>
                  ) : null}
                </div>
                <time className="text-sm uppercase tracking-[0.2em] text-zinc-500">
                  {formatDates(role.start, role.end)}
                </time>
              </div>
              <ul className="mt-4 space-y-2">
                {role.bullets.map((bullet) => (
                  <li key={`${role.organization}-${bullet}`} className="flex gap-2">
                    <span className="mt-2 h-2 w-2 flex-none rounded-full bg-emerald-500/80 dark:bg-emerald-400/80" />
                    <span className="text-zinc-700 dark:text-zinc-300">{bullet}</span>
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
