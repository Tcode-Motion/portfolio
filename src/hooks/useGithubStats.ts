import { useState, useEffect } from 'react';

interface GithubRepo {
  name: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  html_url: string;
  topics: string[];
}

interface GithubProfile {
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

interface GithubStats {
  repos: GithubRepo[];
  profile: GithubProfile | null;
  totalStars: number;
  totalForks: number;
  topLangs: [string, number][];
  repoCount: number;
  loading: boolean;
}

const GITHUB_USER = 'Tcode-Motion';
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

const FALLBACK_PROFILE: GithubProfile = {
  public_repos: 29,
  followers: 18,
  following: 12,
  created_at: '2021-03-24T00:00:00Z',
};

const FALLBACK_REPOS: GithubRepo[] = [
  { name: 'techscript', description: 'Programming language with a Rust compiler core, bytecode VM and CLI.', stargazers_count: 8, forks_count: 0, language: 'Rust', html_url: 'https://github.com/Tcode-Motion/techscript', topics: ['compiler', 'rust'] },
  { name: 'NovOS', description: 'Web-based desktop environment in React and TypeScript.', stargazers_count: 8, forks_count: 0, language: 'TypeScript', html_url: 'https://github.com/Tcode-Motion/NovOS', topics: ['react', 'typescript'] },
  { name: 'os-wallpapers', description: 'Minimalist wallpaper collection for operating system desktops.', stargazers_count: 9, forks_count: 0, language: null, html_url: 'https://github.com/Tcode-Motion/os-wallpapers', topics: ['wallpapers'] },
  { name: 'kinotix', description: 'Android live wallpaper engine, published on Google Play.', stargazers_count: 4, forks_count: 0, language: 'Kotlin', html_url: 'https://github.com/Tcode-Motion/kinotix', topics: ['android', 'kotlin'] },
];

let cached: { data: GithubStats; ts: number } | null = null;

function fetchGithubData(): Promise<{ repos: GithubRepo[]; profile: GithubProfile }> {
  return Promise.all([
    fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=stars&direction=desc&per_page=20`),
    fetch(`https://api.github.com/users/${GITHUB_USER}`),
  ]).then(([reposRes, profileRes]) => {
    if (!reposRes.ok || !profileRes.ok) {
      throw new Error('GitHub API responded with rate limit or error status');
    }
    return Promise.all([reposRes.json(), profileRes.json()]);
  }).then(([reposData, profileData]) => {
    if (!Array.isArray(reposData) || !profileData || profileData.message) {
      throw new Error('Invalid GitHub API response payload');
    }
    return { repos: reposData, profile: profileData };
  });
}

function computeStats(repos: GithubRepo[], profile: GithubProfile | null): GithubStats {
  const totalStars = repos.reduce((s, r) => s + r.stargazers_count, 0);
  const totalForks = repos.reduce((s, r) => s + r.forks_count, 0);
  const langCount: Record<string, number> = {};
  repos.forEach(r => { if (r.language) langCount[r.language] = (langCount[r.language] || 0) + 1; });
  const topLangs = Object.entries(langCount).sort((a, b) => b[1] - a[1]).slice(0, 5) as [string, number][];
  return { repos, profile, totalStars, totalForks, topLangs, repoCount: repos.length, loading: false };
}

export function useGithubStats(): GithubStats {
  const [state, setState] = useState<GithubStats>(() => {
    if (cached && Date.now() - cached.ts < CACHE_TTL) return cached.data;
    return { repos: [], profile: null, totalStars: 0, totalForks: 0, topLangs: [], repoCount: 0, loading: true };
  });

  useEffect(() => {
    if (cached && Date.now() - cached.ts < CACHE_TTL) {
      setState(cached.data);
      return;
    }

    let cancelled = false;
    fetchGithubData()
      .then(({ repos, profile }) => {
        if (cancelled) return;
        const stats = computeStats(repos, profile);
        cached = { data: stats, ts: Date.now() };
        setState(stats);
      })
      .catch(() => {
        if (cancelled) return;
        console.warn('GitHub API rate limit exceeded. Loading local fallback cache data.');
        const stats = computeStats(FALLBACK_REPOS, FALLBACK_PROFILE);
        cached = { data: stats, ts: Date.now() };
        setState(stats);
      });
    return () => { cancelled = true; };
  }, []);

  return state;
}
