/** Public GitHub API helpers (server-only). Requires a valid User-Agent. */

const UA = "Rijul-Web-Portfolio (personal site)";

export type GithubRepoPreview = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string | null;
  fork: boolean;
};

/** Returns recent non-fork repositories for a user, newest activity first; null when fetch fails / rate limits. */
export async function fetchGithubRepos(username: string, limit = 8): Promise<GithubRepoPreview[] | null> {
  try {
    const pageSize = Math.min(100, Math.max(limit * 4, limit + 12));
    const url = `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=${pageSize}&sort=pushed`;
    const res = await fetch(url, {
      headers: { Accept: "application/vnd.github+json", "User-Agent": UA },
      next: { revalidate: 900 },
    });
    if (!res.ok) {
      return null;
    }
    const data = (await res.json()) as GithubRepoPreview[];
    return data.filter((repo) => !repo.fork).slice(0, limit);
  } catch {
    return null;
  }
}
