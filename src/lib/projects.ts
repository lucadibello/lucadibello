import { getCollection } from "astro:content";
import snapshot from "@/data/github-snapshot.json";
import { type Area, areaFromTopics } from "@/lib/areas";
import { site } from "@/site";

interface Repo {
  name: string;
  description: string | null;
  language: string | null;
  topics: string[];
  fork: boolean;
  archived: boolean;
  stargazers_count: number;
  created_at: string;
  /** Last push: unlike `updated_at`, stars do not change it. */
  pushed_at: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  area: Area;
  stack: string[];
  featured?: number;
  href: string;
  stars: number;
  /** ISO dates. */
  created: string;
  updated: string;
}

/** Public repositories at build time, or the committed snapshot if GitHub is unreachable. */
async function fetchRepos(): Promise<Repo[]> {
  const user = site.github.split("/").pop();
  const repos: Repo[] = [];
  try {
    for (let page = 1; ; page++) {
      const res = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&page=${page}`, {
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) throw new Error(`GitHub API responded with ${res.status}`);
      const batch = (await res.json()) as Repo[];
      repos.push(...batch);
      if (batch.length < 100) return repos;
    }
  } catch (error) {
    console.warn("Using the GitHub snapshot for projects:", error);
    return snapshot;
  }
}

const acronyms = new Set(["ai", "api", "dp", "hpc", "jwt", "mpi", "p2p", "sat", "sgx", "tcp", "tdx", "tls"]);
const names: Record<string, string> = {
  graphql: "GraphQL",
  lanmonitor: "LAN Monitor",
  macos: "macOS",
  nextjs: "Next.js",
  zerotrust: "Zero Trust",
};

/** "simple-tls" becomes "Simple TLS", and "RoadSense" becomes "Road Sense". */
function titleFromName(name: string) {
  return name
    .split(/[-_]|(?<=[a-z])(?=[A-Z])/)
    .map((word) => {
      const key = word.toLowerCase();
      return names[key] ?? (acronyms.has(key) ? word.toUpperCase() : word.charAt(0).toUpperCase() + word.slice(1));
    })
    .join(" ");
}

/** GitHub descriptions often open with an emoji and rarely end with a period. */
function tidy(description: string) {
  const text = description.replace(/^[\p{Extended_Pictographic}\p{Emoji_Modifier}\uFE0F\u200D\s]+/u, "").trim();
  return /[.!?)]$/.test(text) ? text : `${text}.`;
}

async function loadProjects(): Promise<Project[]> {
  const [entries, repos] = await Promise.all([getCollection("projects"), fetchRepos()]);
  const overrides = new Map(entries.map(({ id, data }) => [id, data]));
  const missing = entries.filter(({ id }) => !repos.some((repo) => repo.name === id));
  if (missing.length) console.warn("In projects.yaml but not on GitHub:", missing.map(({ id }) => id).join(", "));

  return repos.flatMap((repo) => {
    const override = overrides.get(repo.name);
    const area = override?.area ?? areaFromTopics(repo.topics);
    const description = override?.description ?? (repo.description && tidy(repo.description));
    if (override?.hidden || !area || !description || (!override && (repo.fork || repo.archived))) return [];
    return {
      id: repo.name,
      title: override?.title ?? titleFromName(repo.name),
      description,
      area,
      stack: override?.stack ?? (repo.language ? [repo.language] : []),
      featured: override?.featured,
      href: `${site.github}/${repo.name}`,
      stars: repo.stargazers_count,
      created: repo.created_at.slice(0, 10),
      updated: repo.pushed_at.slice(0, 10),
    };
  });
}

let projects: ReturnType<typeof loadProjects> | undefined;

export const getProjects = () => (projects ??= loadProjects());
