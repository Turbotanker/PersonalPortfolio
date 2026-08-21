import Image from "next/image";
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
    title: "Security Research",
    description: "Independent AI application security research and CompTIA Security+.",
    href: "/security-research",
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
      <section className="flex flex-col items-center gap-8 md:flex-row md:items-start md:gap-10">
        <div className="relative mx-auto w-full max-w-[240px] shrink-0 sm:max-w-[280px] md:mx-0">
          <div
            className="absolute -inset-1 rounded-[1.75rem] bg-gradient-to-br from-coral/40 via-amber/30 to-violet/40"
            aria-hidden
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border-2 border-card bg-card shadow-md">
            <Image
              src="/profile.png"
              alt={`${site.displayName} — professional headshot`}
              fill
              priority
              sizes="(max-width: 768px) 240px, 280px"
              className="object-cover object-top"
            />
          </div>
        </div>

        <div className="min-w-0 flex-1 space-y-5 text-center md:text-left">
          <p className="text-sm uppercase tracking-[0.2em] text-muted">Portfolio</p>
          <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
            {site.displayName}
            <span className="block text-muted">{site.tagline}</span>
          </h1>
          <div className="flex flex-wrap justify-center gap-3 pt-3 md:justify-start">
            <ButtonLink href="/chat">Ask me a question</ButtonLink>
            <ButtonLink href="/projects" variant="secondary">
              Browse projects
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
