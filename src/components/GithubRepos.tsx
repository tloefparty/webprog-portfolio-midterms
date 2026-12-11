import { useEffect, useState } from 'react';
import { GitCommitHorizontal, ExternalLink } from 'lucide-react';
import { profile } from '../data';

interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
}

interface CommitEntry {
  sha: string;
  repoName: string;
  message: string;
  date: string;
  url: string;
}

interface GitHubPushEvent {
  id: string;
  type: string;
  created_at: string;
  repo: {
    name: string;
  };
  payload: {
    commits?: Array<{
      sha: string;
      message: string;
    }>;
  };
}

const CACHE_KEY = `gh-portfolio-cache-${profile.githubUser}`;
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

export default function GithubRepos() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [commits, setCommits] = useState<CommitEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      // 1. Check localStorage cache first to avoid GitHub 403 rate limits
      try {
        const cachedRaw = localStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw);
          if (Date.now() - cached.timestamp < CACHE_TTL_MS) {
            setRepos(cached.repos || []);
            setCommits(cached.commits || []);
            setLoading(false);
            return;
          }
        }
      } catch {
        // Ignore storage read errors
      }

      // 2. Fetch fresh data from GitHub API
      try {
        const headers = { Accept: 'application/vnd.github+json' };
        const [reposRes, eventsRes] = await Promise.all([
          fetch(
            `https://api.github.com/users/${profile.githubUser}/repos?sort=updated&per_page=6`,
            { signal: controller.signal, headers }
          ),
          fetch(
            `https://api.github.com/users/${profile.githubUser}/events/public?per_page=30`,
            { signal: controller.signal, headers }
          ),
        ]);

        if (reposRes.status === 403) {
          throw new Error('GitHub API rate limit reached (403). Try again in a few minutes.');
        }
        if (!reposRes.ok) {
          throw new Error(`GitHub returned ${reposRes.status}`);
        }

        const repoData: Repo[] = await reposRes.json();
        setRepos(repoData);

        let extractedCommits: CommitEntry[] = [];
        if (eventsRes.ok) {
          const eventsData: GitHubPushEvent[] = await eventsRes.json();

          for (const event of eventsData) {
            if (event.type === 'PushEvent' && event.payload.commits) {
              for (const commit of event.payload.commits) {
                extractedCommits.push({
                  sha: commit.sha.slice(0, 7),
                  repoName: event.repo.name.replace(`${profile.githubUser}/`, ''),
                  message: commit.message.split('\n')[0],
                  date: new Date(event.created_at).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  }),
                  url: `https://github.com/${event.repo.name}/commit/${commit.sha}`,
                });
                if (extractedCommits.length >= 6) break;
              }
            }
            if (extractedCommits.length >= 6) break;
          }
          setCommits(extractedCommits);
        }

        // Save successful response to cache
        localStorage.setItem(
          CACHE_KEY,
          JSON.stringify({
            timestamp: Date.now(),
            repos: repoData,
            commits: extractedCommits,
          })
        );
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setError((err as Error).message);
        }
      } finally {
        setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, []);

  return (
    <section className="border-t border-line py-12 space-y-10">
      {/* 1. Latest Repositories */}
      <div>
        <h2 className="font-pixel text-2xl">Latest on GitHub</h2>
        {loading && <p className="mt-4 text-muted">Loading repositories…</p>}
        {error && (
          <div className="mt-4 rounded-lg border border-line bg-card p-4 text-sm text-muted">
            <p className="text-red-500 font-medium">{error}</p>
            <p className="mt-1">
              You can still view all repositories directly at{' '}
              <a
                href={`https://github.com/${profile.githubUser}?tab=repositories`}
                target="_blank"
                rel="noreferrer"
                className="underline hover:text-accent"
              >
                github.com/{profile.githubUser}
              </a>
              .
            </p>
          </div>
        )}
        {!loading && !error && repos.length === 0 && (
          <p className="mt-4 text-muted">No public repositories yet.</p>
        )}

        {repos.length > 0 && (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {repos.map(({ id, name, description, html_url, language }) => (
              <li key={id}>
                <a
                  href={html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-lg border border-line bg-card p-4 hover:border-accent transition-colors"
                >
                  <span className="font-semibold">{name}</span>
                  <span className="mt-1 block text-sm text-muted">
                    {description ?? 'No description'}
                  </span>
                  {language && <span className="mt-2 block font-mono text-xs">{language}</span>}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* 2. GitHub Contribution Activity Graph (Unaffected by API rate limits) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-pixel text-xl">Contribution Graph</h3>
          <a
            href={`https://github.com/${profile.githubUser}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-muted hover:text-accent"
          >
            <span>@{profile.githubUser}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="rounded-lg border border-line bg-card p-4 overflow-x-auto">
          <img
            src={`https://ghchart.rshah.org/52525b/${profile.githubUser}`}
            alt={`${profile.githubUser}'s GitHub contribution chart`}
            className="w-full min-w-[640px] h-auto"
            loading="lazy"
          />
        </div>
      </div>

      {/* 3. Recent Public Commits Table */}
      <div className="space-y-3">
        <h3 className="font-pixel text-xl flex items-center gap-2">
          <GitCommitHorizontal className="w-5 h-5" />
          <span>Recent Commits</span>
        </h3>

        {loading ? (
          <p className="text-sm text-muted">Loading recent commits…</p>
        ) : commits.length === 0 ? (
          <p className="text-sm text-muted">
            {error
              ? 'Commit log temporarily unavailable while GitHub API rate limit resets.'
              : 'No recent public push commits found in the last 30 days.'}
          </p>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-line bg-card">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-line font-mono text-xs text-muted">
                  <th className="py-3 px-4">Repository</th>
                  <th className="py-3 px-4">Commit Message</th>
                  <th className="py-3 px-4">SHA</th>
                  <th className="py-3 px-4 text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {commits.map(({ sha, repoName, message, date, url }) => (
                  <tr key={sha} className="hover:bg-canvas/60 transition-colors">
                    <td className="py-3 px-4 font-mono text-xs font-semibold whitespace-nowrap">
                      {repoName}
                    </td>
                    <td className="py-3 px-4 text-muted max-w-xs truncate">{message}</td>
                    <td className="py-3 px-4 font-mono text-xs whitespace-nowrap">
                      <a
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="underline hover:text-accent"
                      >
                        {sha}
                      </a>
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-muted text-right whitespace-nowrap">
                      {date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}