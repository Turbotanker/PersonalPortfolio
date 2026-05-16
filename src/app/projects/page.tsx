import type { Metadata } from "next";
import type { ReactNode } from "react";
import { GithubReposSection } from "@/components/GithubReposSection";
import { ButtonAnchor } from "@/components/ui/ButtonLink";
import { getProjects, getSiteConfig } from "@/lib/content";
import { cardAccentClass, projectAccentByIndex } from "@/lib/accents";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected builds, demos, and engineering work—with technologies, links, and outcomes.",
};

export const revalidate = 900;

export default async function ProjectsPage(): Promise<ReactNode> {
  const projects = getProjects();
  const site = getSiteConfig();
  const ghEnabled = Boolean(process.env.GITHUB_USERNAME?.trim());

  return (
    <section className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-4 py-14 md:py-20">
      <header className="space-y-3">
        <p className="text-sm uppercase tracking-[0.2em] text-muted">{site.displayName}</p>
        <h1 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
          Projects & engineering work
        </h1>
        <p className="max-w-2xl text-base text-muted">
          Curated narratives live in{" "}
          <code className="rounded-md bg-coral-soft px-1.5 py-0.5 text-sm text-foreground">
            content/projects.json
          </code>
          .
          {ghEnabled
            ? " Live GitHub activity is streamed below whenever GITHUB_USERNAME is set."
            : " Set GITHUB_USERNAME in deployment env vars to mirror public repositories automatically."}
        </p>
      </header>

      <ul className="grid gap-5">
        {projects.map((project, index) => (
          <li key={project.slug} className={cardAccentClass(projectAccentByIndex(index))}>
            <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-wide text-muted">{project.slug}</p>
                <h2 className="text-2xl font-semibold">{project.title}</h2>
              </div>
              <ul className="flex flex-wrap gap-2 md:justify-end">
                {project.tech.map((t) => (
                  <li
                    key={`${project.slug}-${t}`}
                    className="rounded-full bg-amber-soft/80 px-3 py-1 text-xs font-medium uppercase tracking-wide text-foreground dark:bg-amber-soft/30"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-4 text-base text-foreground/90">{project.summary}</p>
            <ul className="mt-4 space-y-2">
              {project.bullets.map((bullet) => (
                <li key={`${project.slug}-bullet-${bullet}`} className="flex gap-2 text-muted">
                  <span className="bullet-coral" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-3">
              {project.links.map((link) => (
                <ButtonAnchor key={`${project.slug}-${link.href}`} href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </ButtonAnchor>
              ))}
            </div>
          </li>
        ))}
      </ul>

      <GithubReposSection />
    </section>
  );
}
