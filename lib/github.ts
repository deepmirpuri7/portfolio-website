export interface GitHubRepo {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  html_url: string;
}

export async function fetchGitHubRepos(): Promise<GitHubRepo[]> {
  const headers: HeadersInit = {
    Accept: "application/vnd.github.v3+json",
    "User-Agent": "deepesh-portfolio",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const res = await fetch(
      "https://api.github.com/users/deepmirpuri7/repos?sort=updated&per_page=30",
      {
        headers,
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      console.error(`GitHub API error: ${res.status} ${res.statusText}`);
      return [];
    }

    const repos: GitHubRepo[] = await res.json();
    return repos;
  } catch (error) {
    console.error("GitHub fetch failed:", error);
    return [];
  }
}

export function matchRepoToProject(
  repos: GitHubRepo[],
  keywords: string[]
): GitHubRepo | null {
  if (!keywords.length || !repos.length) return null;

  for (const repo of repos) {
    const name = repo.name.toLowerCase();
    const desc = (repo.description || "").toLowerCase();

    for (const keyword of keywords) {
      const kw = keyword.toLowerCase();
      if (name.includes(kw) || desc.includes(kw)) {
        return repo;
      }
    }
  }

  return null;
}
