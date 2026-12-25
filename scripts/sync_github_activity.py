#!/usr/bin/env python3
"""Sync public GitHub activity for LeonieGUO into src/data/github-activity.json.

Strictly queries PUBLIC repositories and contributions only (zero private data).
Auth: reads GITHUB_TOKEN env var, falling back to `gh auth token` locally.
"""

import calendar
import datetime as dt
import json
import os
import subprocess
import urllib.request
from pathlib import Path

USERNAME = os.environ.get("GITHUB_USERNAME", "LeonieGUO")
REPO_ROOT = Path(__file__).resolve().parent.parent
OUT_PATH = REPO_ROOT / "src" / "data" / "github-activity.json"

GRAPHQL_QUERY = """
query($login: String!, $from: DateTime!, $to: DateTime!) {
  user(login: $login) {
    yearly: contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays {
            date
            contributionCount
            contributionLevel
          }
        }
      }
    }
    period: contributionsCollection(from: $from, to: $to) {
      totalCommitContributions
      totalIssueContributions
      totalPullRequestContributions
      totalPullRequestReviewContributions
      totalRepositoryContributions
      commitContributionsByRepository(maxRepositories: 15) {
        repository {
          nameWithOwner
          url
          isPrivate
          primaryLanguage { name color }
        }
        contributions { totalCount }
      }
      repositoryContributions(first: 12) {
        nodes {
          occurredAt
          repository {
            nameWithOwner
            url
            isPrivate
            description
            primaryLanguage { name color }
          }
        }
      }
      pullRequestContributions(first: 6) {
        nodes {
          occurredAt
          pullRequest {
            title
            url
            state
            merged
            additions
            deletions
            repository { nameWithOwner isPrivate }
          }
        }
      }
      issueContributions(first: 6) {
        nodes {
          occurredAt
          issue {
            title
            url
            state
            repository { nameWithOwner isPrivate }
          }
        }
      }
    }
    repositories(first: 12, privacy: PUBLIC, orderBy: {field: PUSHED_AT, direction: DESC}) {
      nodes {
        nameWithOwner
        url
        description
        pushedAt
        primaryLanguage { name color }
        defaultBranchRef {
          target {
            ... on Commit {
              history(first: 5) {
                nodes {
                  oid
                  url
                  message
                  committedDate
                  additions
                  deletions
                }
              }
            }
          }
        }
      }
    }
  }
}
"""

LEVEL_MAP = {
    "NONE": 0,
    "FIRST_QUARTILE": 1,
    "SECOND_QUARTILE": 2,
    "THIRD_QUARTILE": 3,
    "FOURTH_QUARTILE": 4,
}


def get_token() -> str:
    tok = os.environ.get("GITHUB_TOKEN", "").strip()
    if tok:
        return tok
    try:
        out = subprocess.check_output(["gh", "auth", "token"], text=True).strip()
        if out:
            return out
    except Exception:
        pass
    return ""


def graphql(query: str, variables: dict, token: str) -> dict:
    payload = json.dumps({"query": query, "variables": variables}).encode("utf-8")
    req = urllib.request.Request(
        "https://api.github.com/graphql",
        data=payload,
        headers={
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json",
            "User-Agent": "LeonieGUO-Site-Activity-Sync",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    if "errors" in data:
        raise RuntimeError(f"GraphQL error: {data['errors']}")
    return data["data"]


def fmt_short_date(iso_str: str) -> str:
    d = dt.datetime.fromisoformat(iso_str.replace("Z", "+00:00"))
    return f"{calendar.month_abbr[d.month]} {d.day}"


def clean_truncate(text: str, max_len: int) -> str:
    text = " ".join((text or "").split())
    if len(text) <= max_len:
        return text
    cut = text[: max_len - 1]
    if " " in cut:
        cut = cut.rsplit(" ", 1)[0]
    return cut.rstrip(" ,;:-(") + "…"


def main():
    token = get_token()
    if not token:
        if OUT_PATH.exists():
            print("No GITHUB_TOKEN available; keeping existing github-activity.json")
            return
        raise RuntimeError("No GITHUB_TOKEN found and no cached github-activity.json exists.")

    now = dt.datetime.now(dt.timezone.utc)
    month_start = now.replace(day=1, hour=0, minute=0, second=0, microsecond=0)
    period_label = f"{calendar.month_name[now.month]} {now.year}"

    data = graphql(
        GRAPHQL_QUERY,
        {
            "login": USERNAME,
            "from": month_start.strftime("%Y-%m-%dT%H:%M:%SZ"),
            "to": now.strftime("%Y-%m-%dT%H:%M:%SZ"),
        },
        token,
    )
    user = data["user"]
    period = user["period"]

    # Fallback to last 30 days on the 1st of a new month if no commits yet
    if period["totalCommitContributions"] == 0 and period["totalRepositoryContributions"] == 0:
        rolling_start = now - dt.timedelta(days=30)
        period_label = "Last 30 Days"
        data = graphql(
            GRAPHQL_QUERY,
            {
                "login": USERNAME,
                "from": rolling_start.strftime("%Y-%m-%dT%H:%M:%SZ"),
                "to": now.strftime("%Y-%m-%dT%H:%M:%SZ"),
            },
            token,
        )
        user = data["user"]
        period = user["period"]

    # Contribution calendar (full 52-53 weeks)
    cal = user["yearly"]["contributionCalendar"]
    weeks = []
    for w in cal["weeks"]:
        days = []
        for d in w["contributionDays"]:
            days.append(
                {
                    "date": d["date"],
                    "count": int(d["contributionCount"]),
                    "level": LEVEL_MAP.get(d["contributionLevel"], 0),
                }
            )
        weeks.append(days)

    # Public commit breakdown
    commit_repos = []
    for item in period["commitContributionsByRepository"]:
        repo = item["repository"]
        if repo.get("isPrivate"):
            continue
        cnt = int(item["contributions"]["totalCount"])
        if cnt > 0:
            lang = repo.get("primaryLanguage") or {}
            commit_repos.append(
                {
                    "name": repo["nameWithOwner"],
                    "url": repo["url"],
                    "count": cnt,
                    "lang": lang.get("name") or "",
                    "color": lang.get("color") or "#e7c98a",
                }
            )
    commit_repos.sort(key=lambda r: r["count"], reverse=True)
    public_commit_total = sum(r["count"] for r in commit_repos)

    # Public newly created repositories
    created_repos = []
    for node in period["repositoryContributions"]["nodes"]:
        repo = node["repository"]
        if repo.get("isPrivate"):
            continue
        lang = repo.get("primaryLanguage") or {}
        created_repos.append(
            {
                "name": repo["nameWithOwner"],
                "url": repo["url"],
                "lang": lang.get("name") or "Markdown",
                "color": lang.get("color") or "#9a99a6",
                "date": fmt_short_date(node["occurredAt"]),
                "iso": node["occurredAt"],
            }
        )
    created_repos.sort(key=lambda r: r["iso"], reverse=True)

    # Public PRs & Issues in period
    prs = []
    for node in period["pullRequestContributions"]["nodes"]:
        pr = node["pullRequest"]
        if pr["repository"].get("isPrivate"):
            continue
        prs.append(
            {
                "title": clean_truncate(pr["title"], 78),
                "url": pr["url"],
                "repo": pr["repository"]["nameWithOwner"],
                "state": "MERGED" if pr.get("merged") else pr["state"],
                "additions": int(pr.get("additions") or 0),
                "deletions": int(pr.get("deletions") or 0),
                "date": fmt_short_date(node["occurredAt"]),
            }
        )

    issues = []
    for node in period["issueContributions"]["nodes"]:
        iss = node["issue"]
        if iss["repository"].get("isPrivate"):
            continue
        issues.append(
            {
                "title": clean_truncate(iss["title"], 78),
                "url": iss["url"],
                "repo": iss["repository"]["nameWithOwner"],
                "state": iss["state"],
                "date": fmt_short_date(node["occurredAt"]),
            }
        )

    # Featured milestone commit across public repos (excluding profile README repo)
    candidates = []
    for repo in user["repositories"]["nodes"]:
        rname = repo["nameWithOwner"]
        if rname.lower() == f"{USERNAME}/{USERNAME}".lower():
            continue
        ref = repo.get("defaultBranchRef")
        if not ref or not ref.get("target"):
            continue
        lang = repo.get("primaryLanguage") or {}
        for c in ref["target"]["history"]["nodes"]:
            raw_msg = (c.get("message") or "").strip()
            headline = raw_msg.splitlines()[0].strip() if raw_msg else ""
            if not headline or headline.startswith("Merge "):
                continue
            adds = int(c.get("additions") or 0)
            dels = int(c.get("deletions") or 0)
            c_dt = dt.datetime.fromisoformat(c["committedDate"].replace("Z", "+00:00"))
            age_days = max(0.0, (now - c_dt).total_seconds() / 86400.0)
            is_flagship = any(
                k in headline.lower() for k in ("release", "feat", "v1.", "v2.", "initial")
            )
            score = (min(adds + dels, 6000) / 100.0) + (35.0 if is_flagship else 0.0) - age_days * 2.5
            candidates.append(
                {
                    "score": score,
                    "repo": rname,
                    "repoUrl": repo["url"],
                    "url": c["url"],
                    "headline": clean_truncate(headline, 86),
                    "description": clean_truncate(repo.get("description") or "", 170),
                    "lang": lang.get("name") or "",
                    "langColor": lang.get("color") or "#e7c98a",
                    "date": fmt_short_date(c["committedDate"]),
                    "additions": adds,
                    "deletions": dels,
                }
            )
    candidates.sort(key=lambda x: x["score"], reverse=True)
    highlight = candidates[0] if candidates else None
    if highlight:
        highlight.pop("score", None)

    out = {
        "username": USERNAME,
        "profileUrl": f"https://github.com/{USERNAME}",
        "syncedAt": now.strftime("%Y-%m-%dT%H:%M:%SZ"),
        "periodLabel": period_label,
        "yearlyTotalContributions": int(cal["totalContributions"]),
        "weeks": weeks,
        "totalCommits": public_commit_total,
        "commitRepoCount": len(commit_repos),
        "topCommitRepos": commit_repos[:5],
        "totalCreatedRepos": len(created_repos),
        "createdRepos": [{k: v for k, v in r.items() if k != "iso"} for r in created_repos[:6]],
        "totalPullRequests": max(len(prs), int(period.get("totalPullRequestContributions") or 0)),
        "totalIssues": max(len(issues), int(period.get("totalIssueContributions") or 0)),
        "recentPullRequests": prs[:4],
        "recentIssues": issues[:4],
        "highlight": highlight,
    }

    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUT_PATH.write_text(json.dumps(out, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(
        f"Synced {OUT_PATH.name}: {out['yearlyTotalContributions']} yearly, "
        f"{out['totalCommits']} commits in {out['commitRepoCount']} repos, "
        f"{out['totalCreatedRepos']} new repos, {out['totalPullRequests']} PRs, {out['totalIssues']} issues"
    )


if __name__ == "__main__":
    main()
