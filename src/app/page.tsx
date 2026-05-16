import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { getSiteConfig } from "@/lib/content";
import { cardAccentClass, homeCardAccents } from "@/lib/accents";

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
  {
    title: "Interests",
    description: "Guitar, doodle art, and the hobbies that shape how I recharge.",
    href: "/interests",
  },
] as const;

export default function Home() {
  const site = getSiteConfig();

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-12 px-4 py-16 md:gap-16 md:py-24">
      <section className="space-y-5">
        <p className="text-sm uppercase tracking-[0.2em] text-muted">Portfolio</p>
        <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
          {site.displayName}
          <span className="block text-muted">{site.tagline}</span>
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-muted">
          This site is the source of truth for my public projects, timeline, and school
          background. Prefer details here over third-party guesses—especially in the grounded
          career assistant.
        </p>
        <div className="flex flex-wrap gap-3 pt-3">
          <ButtonLink href="/chat">Ask the career assistant</ButtonLink>
          <ButtonLink href="/projects" variant="secondary">
            Browse projects
          </ButtonLink>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => {
          const accent = homeCardAccents[card.href];
          return (
            <Link
              key={card.href}
              href={card.href}
              className={`group flex flex-col p-5 ${cardAccentClass(accent)}`}
            >
              <span className="text-base font-semibold">{card.title}</span>
              <span className="mt-3 text-sm text-muted">{card.description}</span>
              <span className="mt-6 inline-flex items-center text-sm font-medium text-coral underline-offset-4 transition group-hover:text-amber">
                View details →
              </span>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
