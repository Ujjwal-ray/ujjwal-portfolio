import { useEffect, useState } from "react";

const ONE_HOUR = 60 * 60 * 1000;

// Results are kept for an hour in the visitor's browser tab, because
// GitHub only allows 60 un-logged-in requests per hour per visitor.
function readCache(key) {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return null;
    const { savedAt, value } = JSON.parse(raw);
    return Date.now() - savedAt < ONE_HOUR ? value : null;
  } catch {
    return null;
  }
}

function writeCache(key, value) {
  try {
    sessionStorage.setItem(key, JSON.stringify({ savedAt: Date.now(), value }));
  } catch {
    /* storage full or blocked: fine, we just won't cache */
  }
}

async function getJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

const pickRepo = (r) => ({
  name: r.name,
  description: r.description,
  language: r.language,
  stars: r.stargazers_count,
  forks: r.forks_count,
  url: r.html_url,
  pushedAt: r.pushed_at,
  fork: r.fork,
});

/**
 * Loads public GitHub data for `username` once `enabled` turns true:
 * profile, public repositories and the last year's contribution calendar.
 */
export function useGitHub(username, enabled) {
  const [state, setState] = useState({ status: "idle", profile: null, repos: [], calendar: null });

  useEffect(() => {
    if (!enabled || !username) return undefined;
    let cancelled = false;
    const key = `github:${username}`;

    const cached = readCache(key);
    if (cached) {
      setState({ status: "ready", ...cached });
      return undefined;
    }

    setState((s) => ({ ...s, status: "loading" }));

    Promise.allSettled([
      getJSON(`https://api.github.com/users/${username}`),
      getJSON(`https://api.github.com/users/${username}/repos?per_page=100&sort=pushed`),
      // free public service that reads the contribution graph from your profile
      getJSON(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`),
    ]).then(([profile, repos, calendar]) => {
      if (cancelled) return;
      const data = {
        profile: profile.status === "fulfilled" ? profile.value : null,
        repos: repos.status === "fulfilled" ? repos.value.map(pickRepo) : [],
        calendar: calendar.status === "fulfilled" ? calendar.value : null,
      };
      const ok = Boolean(data.profile || data.calendar);
      if (ok) writeCache(key, data);
      setState({ status: ok ? "ready" : "error", ...data });
    });

    return () => {
      cancelled = true;
    };
  }, [username, enabled]);

  return state;
}
