import { getCollection } from "astro:content";
import snapshot from "@/data/github-snapshot.json";
import { site } from "@/site";

interface RepoStats {
  stars: number;
  /** ISO dates, YYYY-MM-DD. `updated` is the last push: stars do not change it. */
  created: string;
  updated: string;
}

interface GithubRepo {
  name: string;
  stargazers_count: number;
  created_at: string;
  pushed_at: string;
}

/** Live stars and dates at build time, or the committed snapshot if GitHub is unreachable. */
async function fetchStats(): Promise<Record<string, RepoStats>> {
  const user = site.github.split("/").pop();
  const stats: Record<string, RepoStats> = { ...snapshot };
  try {
    for (let page = 1; ; page++) {
      const res = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&page=${page}`, {
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) throw new Error(`GitHub API responded with ${res.status}`);
      const repos = (await res.json()) as GithubRepo[];
      for (const repo of repos) {
        stats[repo.name] = {
          stars: repo.stargazers_count,
          created: repo.created_at.slice(0, 10),
          updated: repo.pushed_at.slice(0, 10),
        };
      }
      if (repos.length < 100) break;
    }
  } catch (error) {
    console.warn("Using the GitHub snapshot for project stats:", error);
  }
  return stats;
}

let statsPromise: ReturnType<typeof fetchStats> | undefined;

export async function getProjects() {
  const [entries, stats] = await Promise.all([getCollection("projects"), (statsPromise ??= fetchStats())]);
  return entries.map(({ id, data }) => ({
    id,
    ...data,
    href: `${site.github}/${data.repo}`,
    stars: stats[data.repo]?.stars ?? 0,
    created: stats[data.repo]?.created,
    updated: stats[data.repo]?.updated,
  }));
}

export type Project = Awaited<ReturnType<typeof getProjects>>[number];
