import type { ReactNode } from "react";

import { ButtonAnchor } from "@/components/ui/ButtonLink";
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
    <section className="panel-violet">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.2em] text-violet">Live GitHub snapshot</p>
          <h2 className="text-xl font-semibold">Recent public repositories</h2>
          <p className="max-w-xl text-sm text-muted">
            Pulled hourly from GitHub&apos;s API for{" "}
            <span className="font-semibold text-violet">@{username}</span>.
          </p>
        </div>
        <ButtonAnchor href={profileUrl} target="_blank" rel="noreferrer" variant="secondary">
          Profile →
        </ButtonAnchor>
      </div>

      {repos === null ? (
        <p className="mt-6 text-sm text-muted">
          Could not load repos. Verify{" "}
          <code className="rounded bg-violet-soft px-2 py-0.5 text-xs">GITHUB_USERNAME</code> matches a
          public login.
        </p>
      ) : repos.length === 0 ? (
        <p className="mt-6 text-sm text-muted">No public repos returned yet.</p>
      ) : (
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {repos.map((repo) => (
            <li
              key={repo.html_url}
              className="rounded-2xl border border-violet/20 bg-card/90 p-4 shadow-sm backdrop-blur dark:border-violet/30"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-base font-semibold text-violet underline-offset-4 transition hover:text-coral hover:underline"
                  >
                    {repo.name}
                  </a>
                  {repo.language ? (
                    <p className="text-xs uppercase tracking-wide text-muted">{repo.language}</p>
                  ) : null}
                </div>
                <span className="rounded-full bg-violet-soft px-3 py-1 text-xs font-medium text-violet">
                  ★ {repo.stargazers_count.toLocaleString()}
                </span>
              </div>
              {repo.description ? (
                <p className="mt-3 text-sm text-foreground/90">{repo.description}</p>
              ) : (
                <p className="mt-3 text-sm italic text-muted">No readme description.</p>
              )}
              {formatRelative(repo.pushed_at) ? (
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted">{formatRelative(repo.pushed_at)}</p>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
