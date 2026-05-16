import type { ReactNode } from "react";

import { fetchGithubRepos } from "@/lib/github";

function formatRelative(iso?: string | null): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  const diffDays = Math.round((Date.now() - date.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays <= 1) return "updated yesterday";
  if (diffDays < 14) return `updated ${diffDays} days ago`;
  const months = Math.round(diffDays / 30);
  if (months < 24) return `updated ~${months} months ago`;
  return `updated ${Math.round(months / 12)} yrs ago`;
}

export async function GithubReposSection(): Promise<ReactNode | null> {
  const username = process.env.GITHUB_USERNAME?.trim();

  if (!username) return null;

  const repos = await fetchGithubRepos(username, 12);
  const profileUrl = `https://github.com/${encodeURIComponent(username)}`;

  return (
    <section className="rounded-3xl border border-indigo-200/70 bg-indigo-50/50 p-6 dark:border-indigo-950/70 dark:bg-indigo-950/20">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.2em] text-indigo-800 dark:text-indigo-300">
            Live GitHub snapshot
          </p>
          <h2 className="text-xl font-semibold text-indigo-950 dark:text-indigo-100">
            Recent public repositories
          </h2>
          <p className="max-w-xl text-sm text-indigo-900/85 dark:text-indigo-50/85">
            Pulled hourly from GitHub&apos;s API for{" "}
            <span className="font-semibold">@{username}</span>. Toggle visibility or fork settings on GitHub
            to tune what recruiters see automatically.
          </p>
        </div>
        <a
          href={profileUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400"
        >
          Profile →
        </a>
      </div>

      {repos === null ? (
        <p className="mt-6 text-sm text-indigo-900 dark:text-indigo-100">
          Could not load repos (rate limit or private GitHub handles). Verified username in{" "}
          <code className="rounded bg-white px-2 py-0.5 text-xs shadow-sm dark:bg-indigo-900">GITHUB_USERNAME</code> matches
          a public GitHub login.
        </p>
      ) : repos.length === 0 ? (
        <p className="mt-6 text-sm text-indigo-900 dark:text-indigo-100">
          No public repos returned—publish a few repos or forks you want surfaced, then refresh after deploy/cache
          TTL (~15&nbsp;min locally).
        </p>
      ) : (
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {repos.map((repo) => (
            <li
              key={repo.html_url}
              className="rounded-2xl border border-white/60 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-indigo-900/70 dark:bg-indigo-950/40"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-base font-semibold text-indigo-950 underline-offset-4 transition hover:text-indigo-700 hover:underline dark:text-indigo-50 dark:hover:text-indigo-100"
                  >
                    {repo.name}
                  </a>
                  {repo.language ? (
                    <p className="text-xs uppercase tracking-wide text-indigo-900/65 dark:text-indigo-50/65">
                      {repo.language}
                    </p>
                  ) : null}
                </div>
                <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-900 dark:bg-indigo-900/70 dark:text-indigo-100">
                  ★ {repo.stargazers_count.toLocaleString()}
                </span>
              </div>
              {repo.description ? (
                <p className="mt-3 text-sm text-indigo-950/85 dark:text-indigo-50/85">{repo.description}</p>
              ) : (
                <p className="mt-3 text-sm italic text-indigo-900/60 dark:text-indigo-200/65">No readme description.</p>
              )}
              {formatRelative(repo.pushed_at) ? (
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-indigo-900/60 dark:text-indigo-200/60">
                  {formatRelative(repo.pushed_at)}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
