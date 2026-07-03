import { Octokit } from "@octokit/rest";

export function createOctokit(accessToken: string) {
  return new Octokit({ auth: accessToken });
}

export async function fetchWeeklyData(octokit: Octokit, weekStart: Date, weekEnd: Date) {
  const since = weekStart.toISOString();
  const until = weekEnd.toISOString();

  const { data: repos } = await octokit.rest.repos.listForAuthenticatedUser({ per_page: 100, sort: "pushed" });

  const allCommits: any[] = [];
  const allPrs: any[] = [];
  const allReviews: any[] = [];
  const languages: Record<string, number> = {};

  for (const repo of repos) {
    if (repo.language) {
      languages[repo.language] = (languages[repo.language] || 0) + (repo.size || 0);
    }

    const owner = repo.owner.login;
    const repoName = repo.name;

    try {
      const { data: commits } = await octokit.rest.repos.listCommits({
        owner, repo: repoName, since, until, per_page: 100,
      });
      for (const c of commits) {
        allCommits.push({
          sha: c.sha,
          message: c.commit.message,
          timestamp: c.commit.author?.date,
          additions: c.stats?.additions || 0,
          deletions: c.stats?.deletions || 0,
          files_changed: c.files?.length || 0,
        });
      }
    } catch {}

    try {
      const { data: prs } = await octokit.rest.pulls.list({
        owner, repo: repoName, state: "all", sort: "updated", direction: "desc", per_page: 100,
      });
      for (const pr of prs) {
        const date = new Date(pr.merged_at || pr.updated_at);
        if (date >= new Date(since) && date <= new Date(until)) {
          allPrs.push({
            title: pr.title,
            body: pr.body || "",
            merged_at: pr.merged_at,
            additions: 0,
            deletions: 0,
            comments: 0,
          });
        }
      }
    } catch {}

    try {
      const { data: prs } = await octokit.rest.pulls.list({
        owner, repo: repoName, state: "all", per_page: 50,
      });
      for (const pr of prs) {
        try {
          const { data: prReviews } = await octokit.rest.pulls.listReviews({
            owner, repo: repoName, pull_number: pr.number,
          });
          for (const r of prReviews) {
            if (r.submitted_at && new Date(r.submitted_at) >= new Date(since) && new Date(r.submitted_at) <= new Date(until)) {
              allReviews.push({
                pr_id: pr.number,
                body: r.body || "",
                submitted_at: r.submitted_at,
                state: r.state,
              });
            }
          }
        } catch {}
      }
    } catch {}
  }

  return {
    rawCommits: allCommits,
    rawPrs: allPrs,
    rawReviews: allReviews,
    languages,
  };
}
