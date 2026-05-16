import Link from "next/link";
import { getSiteConfig } from "@/lib/content";

const cards = [
  {
    title: "Projects",
    description: "Highlighted builds, labs, demos, and open source.",
    href: "/projects",
  },
  {
    title: "Experience",
    description: "Internships, jobs, volunteering, TA work—organized by timeline.",
    href: "/experience",
  },
  {
    title: "Education",
    description: "Degree path, standout coursework, and campus engineering activity.",
    href: "/education",
  },
];

export default function Home() {
  const site = getSiteConfig();

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-12 px-4 py-16 md:gap-16 md:py-24">
      <section className="space-y-5">
        <p className="text-sm uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
          Portfolio
        </p>
        <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
          {site.displayName}
          <span className="block text-zinc-500 dark:text-zinc-400">{site.tagline}</span>
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          This site is the source of truth for my public projects, timeline, and school
          background. Prefer details here over third-party guesses—especially in the grounded
          career assistant.
        </p>
        <div className="flex flex-wrap gap-3 pt-3">
          <Link
            href="/chat"
            className="inline-flex items-center justify-center rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-colors hover:bg-zinc-800 dark:hover:bg-zinc-200"
          >
            Ask the career assistant
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center justify-center rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-medium transition-colors hover:border-transparent hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
          >
            Browse projects
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="group flex flex-col rounded-3xl border border-zinc-200/80 bg-white/60 p-5 shadow-[0_25px_50px_-35px_rgb(23_23_23_/_35%)] transition hover:-translate-y-0.5 hover:border-transparent hover:bg-white dark:border-zinc-900 dark:bg-white/[0.04] dark:shadow-black/70 dark:hover:bg-white/[0.08]"
          >
            <span className="text-base font-semibold">{card.title}</span>
            <span className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
              {card.description}
            </span>
            <span className="mt-6 inline-flex items-center text-sm font-medium text-foreground underline-offset-4 opacity-70 transition-opacity group-hover:opacity-100">
              View details →
            </span>
          </Link>
        ))}
      </section>
    </div>
  );
}
