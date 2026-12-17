import { useRef } from "react";
import { useInView } from "framer-motion";
import { ArrowUpRight, GitFork, Star } from "lucide-react";
import Reveal from "../ui/Reveal.jsx";
import Button from "../ui/Button.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";
import { GithubIcon } from "../ui/BrandIcons.jsx";
import ContributionCalendar, { calendarStats, totalContributions } from "../github/ContributionCalendar.jsx";
import { useGitHub } from "../../hooks/useGitHub.js";
import { githubUsername, socials } from "../../data/portfolio.js";

const LANGUAGE_COLORS = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572a5",
  Java: "#b07219",
  HTML: "#e34c26",
  CSS: "#663399",
  "C++": "#f34b7d",
  C: "#555555",
  Go: "#00add8",
  Kotlin: "#a97bff",
  Dart: "#00b4ab",
};

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

function Card({ className = "", children }) {
  return <div className={`glass rounded-2xl p-6 ${className}`}>{children}</div>;
}

function CardTitle({ children }) {
  return <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">{children}</h3>;
}

function Skeleton({ className = "" }) {
  return <div className={`animate-pulse rounded-lg bg-white/[0.06] ${className}`} />;
}

function ProfileCard({ gh, loading }) {
  const stats = [
    ["Public repos", gh?.public_repos],
    ["Followers", gh?.followers],
    ["Following", gh?.following],
  ];
  return (
    <Card className="flex flex-col lg:col-span-4">
      <div className="flex items-center gap-4">
        <img
          src={gh?.avatar_url ?? `https://github.com/${githubUsername}.png?size=160`}
          alt={`${githubUsername}'s GitHub avatar`}
          width="64"
          height="64"
          loading="lazy"
          className="size-16 rounded-full ring-2 ring-volt/50 ring-offset-4 ring-offset-paper"
        />
        <div className="min-w-0">
          <p className="truncate text-lg font-bold text-fg">{gh?.name || githubUsername}</p>
          <p className="font-mono text-sm text-volt-soft">@{gh?.login ?? githubUsername}</p>
        </div>
      </div>

      {gh?.bio && <p className="mt-5 leading-relaxed text-muted">{gh.bio}</p>}

      <dl className="mt-6 grid grid-cols-3 gap-3">
        {stats.map(([label, value]) => (
          <div key={label} className="flex flex-col-reverse rounded-xl border border-white/[0.07] bg-white/[0.02] p-3 text-center">
            <dt className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">{label}</dt>
            <dd className="font-wide text-2xl text-fg">{loading ? "·" : (value ?? "–")}</dd>
          </div>
        ))}
      </dl>

      {gh?.created_at && (
        <p className="mt-5 font-mono text-xs text-faint">On GitHub since {new Date(gh.created_at).getFullYear()}</p>
      )}

      <div className="mt-auto pt-6">
        <Button href={socials.github} external icon={GithubIcon} iconPosition="start" className="w-full">
          View GitHub Profile
        </Button>
      </div>
    </Card>
  );
}

function Languages({ repos, loading }) {
  const counts = repos.reduce((acc, r) => {
    if (r.language) acc[r.language] = (acc[r.language] ?? 0) + 1;
    return acc;
  }, {});
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const top = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <Card className="lg:col-span-4">
      <CardTitle>Languages in my public repos</CardTitle>
      {loading ? (
        <div className="mt-6 space-y-4">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-6" />
          ))}
        </div>
      ) : top.length ? (
        <ul className="mt-6 space-y-4">
          {top.map(([lang, n]) => {
            const pct = Math.round((n / total) * 100);
            const color = LANGUAGE_COLORS[lang] ?? "var(--color-volt)";
            return (
              <li key={lang}>
                <div className="flex justify-between text-sm">
                  <span className="flex items-center gap-2 text-fg">
                    <span className="size-2.5 rounded-full" style={{ background: color }} aria-hidden="true" />
                    {lang}
                  </span>
                  <span className="font-mono text-xs text-muted">{pct}%</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                  <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color }} />
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="mt-6 text-sm leading-relaxed text-muted">
          {repos.length
            ? "GitHub hasn't detected a language in my public repos yet. This fills in automatically as I push code."
            : "No public repositories to show yet."}
        </p>
      )}
    </Card>
  );
}

function RepoList({ repos, loading }) {
  if (loading) {
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-36 rounded-2xl" />
        ))}
      </div>
    );
  }
  if (!repos.length) {
    return (
      <Card className="grid place-items-center text-center lg:col-span-8">
        <p className="text-muted">No public repositories to show yet. New ones will appear here automatically.</p>
      </Card>
    );
  }
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
      {repos.slice(0, 4).map((repo) => (
        <li key={repo.name}>
          <a
            href={repo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="glass group flex h-full flex-col rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-volt/50"
          >
            <span className="flex items-start justify-between gap-3">
              <span className="font-mono text-sm font-bold text-fg group-hover:text-volt-soft">{repo.name}</span>
              <ArrowUpRight className="size-4 shrink-0 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-volt-soft" aria-hidden="true" />
            </span>
            <span className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
              {repo.description || "No description yet."}
            </span>
            <span className="mt-auto flex flex-wrap items-center gap-4 pt-4 font-mono text-[11px] text-faint">
              {repo.language && (
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full" style={{ background: LANGUAGE_COLORS[repo.language] ?? "var(--color-volt)" }} aria-hidden="true" />
                  {repo.language}
                </span>
              )}
              <span className="flex items-center gap-1" aria-label={`${repo.stars} stars`}>
                <Star className="size-3" aria-hidden="true" /> {repo.stars}
              </span>
              <span className="flex items-center gap-1" aria-label={`${repo.forks} forks`}>
                <GitFork className="size-3" aria-hidden="true" /> {repo.forks}
              </span>
              <span>Updated {formatDate(repo.pushedAt)}</span>
            </span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function GitHub() {
  const ref = useRef(null);
  // start loading a little before the section scrolls into view
  const near = useInView(ref, { once: true, margin: "600px 0px" });
  const { status, profile: gh, repos, calendar } = useGitHub(githubUsername, near);
  const loading = status === "idle" || status === "loading";
  const ownRepos = repos.filter((r) => !r.fork);
  const total = totalContributions(calendar);
  const stats = calendarStats(calendar);

  return (
    <section id="github" ref={ref} aria-labelledby="github-title" className="relative scroll-mt-24 py-16 md:py-24">
      <div className="container-x">
        <SectionHeading index="05" kicker="Open source" title="On GitHub" id="github-title">
          A live look at my GitHub: recent activity, public repositories and the languages I write in.
        </SectionHeading>

        <Reveal className="grid gap-5 lg:grid-cols-12">
          <ProfileCard gh={gh} loading={loading} />

          <Card className="flex min-w-0 flex-col lg:col-span-8">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
              <CardTitle>Contributions</CardTitle>
              {total > 0 && (
                <p className="text-sm text-muted">
                  <span className="font-wide text-xl text-fg">{total}</span> in the last year
                </p>
              )}
            </div>
            {loading ? (
              <Skeleton className="h-[120px]" />
            ) : calendar ? (
              <>
                <ContributionCalendar calendar={calendar} />
                <dl className="mt-auto grid grid-cols-2 gap-3 pt-8 sm:grid-cols-4">
                  {Object.entries({
                    "Active days": stats.activeDays,
                    "Longest streak": `${stats.longest} day${stats.longest === 1 ? "" : "s"}`,
                    "Current streak": `${stats.current} day${stats.current === 1 ? "" : "s"}`,
                    "Busiest day": stats.best,
                  }).map(([label, value]) => (
                    <div key={label} className="flex flex-col-reverse rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                      <dt className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">{label}</dt>
                      <dd className="text-lg font-bold text-fg">{value}</dd>
                    </div>
                  ))}
                </dl>
              </>
            ) : (
              <div className="flex flex-col items-start gap-4 rounded-xl border border-dashed border-line p-6">
                <p className="text-sm text-muted">The activity graph couldn't load right now. You can see it on GitHub instead.</p>
                <Button href={socials.github} external variant="ghost" icon={ArrowUpRight} className="px-5 py-2.5">
                  Open GitHub
                </Button>
              </div>
            )}
          </Card>

          <Languages repos={ownRepos} loading={loading} />
          <RepoList repos={ownRepos} loading={loading} />
        </Reveal>
      </div>
    </section>
  );
}
