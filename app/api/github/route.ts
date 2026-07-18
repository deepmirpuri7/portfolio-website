import { NextResponse } from "next/server";
import { fetchGitHubRepos } from "@/lib/github";

export async function GET() {
  try {
    const repos = await fetchGitHubRepos();
    return NextResponse.json({ repos }, { status: 200 });
  } catch (error) {
    console.error("GitHub API route error:", error);
    return NextResponse.json(
      { repos: [], error: "Failed to fetch GitHub data" },
      { status: 500 }
    );
  }
}
