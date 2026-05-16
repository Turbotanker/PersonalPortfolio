import type { Metadata } from "next";
import type { ReactNode } from "react";
import { GithubReposSection } from "@/components/GithubReposSection";
import { getProjects, getSiteConfig } from "@/lib/content";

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
        <p className="text-sm uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
          {site.displayName}
        </p>
        <h1 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
          Projects & engineering work
        </h1>
        <p className="max-w-2xl text-base text-zinc-600 dark:text-zinc-400">
          Curated narratives live in{" "}
          <code className="rounded-md bg-zinc-100 px-1.5 py-0.5 text-sm dark:bg-zinc-900">
            content/projects.json
          </code>
          .
          {ghEnabled
            ? " Live GitHub activity is streamed below whenever GITHUB_USERNAME is set."
            : " Set GITHUB_USERNAME in deployment env vars to mirror public repositories automatically."}
        </p>
      </header>

      <ul className="grid gap-5">
        {projects.map((project) => (
          <li
            key={project.slug}
            className="rounded-3xl border border-zinc-200/80 bg-white p-6 dark:border-zinc-900 dark:bg-white/[0.03]"
          >
            <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-wide text-zinc-500">{project.slug}</p>
                <h2 className="text-2xl font-semibold">{project.title}</h2>
              </div>
              <ul className="flex flex-wrap gap-2 md:justify-end">
                {project.tech.map((t) => (
                  <li
                    key={`${project.slug}-${t}`}
                    className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium uppercase tracking-wide text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-4 text-base text-zinc-700 dark:text-zinc-300">{project.summary}</p>
            <ul className="mt-4 space-y-2">
              {project.bullets.map((bullet) => (
                <li key={`${project.slug}-bullet-${bullet}`} className="flex gap-2 text-zinc-600">
                  <span className="mt-2 h-2 w-2 flex-none rounded-full bg-foreground opacity-70" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-3">
              {project.links.map((link) => (
                <a
                  key={`${project.slug}-${link.href}`}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex rounded-full bg-foreground px-4 py-1.5 text-sm font-medium text-background transition-colors hover:bg-zinc-800 dark:hover:bg-zinc-100"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </li>
        ))}
      </ul>

      <GithubReposSection />
    </section>
  );
}
