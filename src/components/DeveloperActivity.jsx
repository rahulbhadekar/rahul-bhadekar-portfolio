import { useEffect, useRef, useState } from "react";
import {
  m,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  GitBranch,
  Star,
  Users,
  Activity,
} from "lucide-react";
import { GithubIcon } from "./icons.jsx";
import Section from "./Section.jsx";
const GITHUB_USER = "rahulbhadekar";
const GITHUB_URL =
  "https://github.com/" + GITHUB_USER;
const API =
  "https://api.github.com/users/" + GITHUB_USER;
const CACHE_KEY = "portfolio-github-activity-v1";
function useGithubActivity(enabled) {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("idle");
  useEffect(() => {
    if (!enabled) return;
    try {
      const cached = JSON.parse(
        sessionStorage.getItem(CACHE_KEY)
      );
      if (
        cached &&
        Date.now() - cached.time < 900000
      ) {
        setData(cached.data);
        setStatus("ready");
        return;
      }
    } catch {
      // Cache is optional.
    }
    const controller = new AbortController();
    let cancelled = false;
    const timeout = setTimeout(
      () => controller.abort(),
      12000
    );
    async function request(url) {
      const response = await fetch(url, {
        signal: controller.signal,
        headers: {
          Accept: "application/vnd.github+json",
        },
      });
      if (!response.ok) {
        throw new Error(
          "GitHub API: " + response.status
        );
      }
      return response.json();
    }
    async function load() {
      setStatus("loading");
      try {
        const [profileResult, repoResult] =
          await Promise.allSettled([
            request(API),
            request(
              API +
              "/repos?per_page=100&sort=pushed&direction=desc"
            ),
          ]);
        if (cancelled) return;
        const profile =
          profileResult.status === "fulfilled"
            ? profileResult.value
            : null;
        const repositories =
          repoResult.status === "fulfilled" &&
          Array.isArray(repoResult.value)
            ? repoResult.value.filter(r => !r.fork)
            : null;
        if (!profile && !repositories) {
          setStatus("error");
          return;
        }
        const result = {
          profile,
          repositories,
        };
        setData(result);
        setStatus(
          profile && repositories
            ? "ready"
            : "partial"
        );
        if (profile && repositories) {
          try {
            sessionStorage.setItem(
              CACHE_KEY,
              JSON.stringify({
                time: Date.now(),
                data: result,
              })
            );
          } catch {
            // Storage may be disabled.
          }
        }
      } catch {
        if (!cancelled) {
          setStatus("error");
        }
      } finally {
        clearTimeout(timeout);
      }
    }
    load();
    return () => {
      cancelled = true;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [enabled]);
  return { data, status };
}
const languageColors = {
  Python: "#3776ab",
  Java: "#f89820",
  JavaScript: "#f7df1e",
  TypeScript: "#3178c6",
  HTML: "#e34f26",
  CSS: "#60a5fa",
  Shell: "#34d399",
};

function ContributionHeatmap({ enabled }) {
  const [days, setDays] = useState(null);
  const [status, setStatus] = useState("idle");
  useEffect(() => {
    if (!enabled) return;
    const controller = new AbortController();
    let cancelled = false;
    const cacheKey =
      "portfolio-github-calendar-v1";
    const timeout = setTimeout(
      () => controller.abort(),
      12000
    );
    async function load() {
      setStatus("loading");
      try {
        let result = null;
        try {
          const cached = JSON.parse(
            sessionStorage.getItem(cacheKey)
          );
          if (
            cached &&
            Date.now() - cached.time < 3600000 &&
            Array.isArray(cached.days)
          ) {
            result = cached.days;
          }
        } catch {
          // Optional session cache.
        }
        if (!result) {
          const response = await fetch(
            "https://github-contributions-api.jogruber.de/v4/" +
            GITHUB_USER +
            "?y=last",
            { signal: controller.signal }
          );
          if (!response.ok) {
            throw new Error(
              "Calendar API: " + response.status
            );
          }
          const data = await response.json();
          if (!Array.isArray(data.contributions)) {
            throw new Error("Invalid calendar response");
          }
          result = data.contributions;
        }
        const valid = result.filter(day =>
          typeof day.date === "string" &&
          /^\d{4}-\d{2}-\d{2}$/.test(day.date) &&
          Number.isFinite(Date.parse(day.date)) &&
          Number.isInteger(day.count) &&
          day.count >= 0 &&
          Number.isInteger(day.level) &&
          day.level >= 0 &&
          day.level <= 4
        );
        const unique = [
          ...new Map(
            valid.map(day => [day.date, day])
          ).values()
        ].sort(
          (a, b) => a.date.localeCompare(b.date)
        );
        if (
          !unique.length ||
          unique.length > 370
        ) {
          throw new Error("Invalid contribution period");
        }
        if (cancelled) return;
        setDays(unique);
        setStatus("ready");
        try {
          sessionStorage.setItem(
            cacheKey,
            JSON.stringify({
              time: Date.now(),
              days: unique,
            })
          );
        } catch {
          // Storage may be disabled.
        }
      } catch {
        if (!cancelled) {
          setStatus("error");
        }
      } finally {
        clearTimeout(timeout);
      }
    }
    load();
    return () => {
      cancelled = true;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [enabled]);
  const total = days
    ? days.reduce((sum, day) => sum + day.count, 0)
    : null;
  const activeDays = days
    ? days.filter(day => day.count > 0).length
    : null;
  const dayMs = 86400000;
  const firstDate = days
    ? new Date(days[0].date + "T00:00:00Z")
    : null;
  const start = firstDate
    ? firstDate.getTime() -
      firstDate.getUTCDay() * dayMs
    : 0;
  const cells = days
    ? days.map(day => {
        const time = Date.parse(
          day.date + "T00:00:00Z"
        );
        const offset = Math.round(
          (time - start) / dayMs
        );
        return {
          ...day,
          column: Math.floor(offset / 7),
          row: offset % 7,
        };
      })
    : [];
  const weekCount = cells.length
    ? Math.max(...cells.map(cell => cell.column)) + 1
    : 0;
  return (
    <div className="da-calendar">
      <h4 className="da-label">
        CONTRIBUTION ACTIVITY
      </h4>
      <div className="da-calendar-metrics">
        <div>
          <strong>
            {total?.toLocaleString() ?? "--"}
          </strong>
          <span>Total contributions</span>
        </div>
        <div>
          <strong>
            {activeDays ?? "--"}
          </strong>
          <span>Active days</span>
        </div>
      </div>
      {status === "loading" && (
        <p className="da-note" role="status">
          Loading contribution calendar...
        </p>
      )}
      {status === "error" && (
        <p className="da-note" role="status">
          Contribution calendar temporarily unavailable.
          View the GitHub profile for current activity.
        </p>
      )}
      {status === "ready" && (
        <>
          <div className="da-calendar-scroll">
            <svg
              viewBox={
                "0 0 " + weekCount * 12 + " 84"
              }
              role="img"
              aria-label={
                total +
                " GitHub contributions across " +
                activeDays +
                " active days"
              }
            >
              {cells.map(cell => (
                <rect
                  key={cell.date}
                  x={cell.column * 12}
                  y={cell.row * 12}
                  width="10"
                  height="10"
                  rx="2"
                  className={
                    "da-day da-level-" + cell.level
                  }
                >
                  <title>
                    {cell.date}: {cell.count} contributions
                  </title>
                </rect>
              ))}
            </svg>
          </div>
          <div className="da-calendar-footer">
            <span>Last 12 months</span>
            <div className="da-calendar-legend">
              <span>Less</span>
              {[0, 1, 2, 3, 4].map(level => (
                <i
                  key={level}
                  className={"da-level-" + level}
                  aria-hidden="true"
                />
              ))}
              <span>More</span>
            </div>
          </div>
          <p className="da-note">
            Publicly visible GitHub calendar data.
            Cached for up to one hour locally.
          </p>
        </>
      )}
    </div>
  );
}
function LanguageDistribution({ repositories }) {
  if (!repositories?.length) return null;
  const counts = {};
  repositories.forEach(repo => {
    if (repo.language) {
      counts[repo.language] =
        (counts[repo.language] || 0) + 1;
    }
  });
  const total = Object.values(counts)
    .reduce((sum, n) => sum + n, 0);
  if (!total) return null;
  const languages = Object.entries(counts)
    .sort((a, b) => b[1] - a[1]);
  return (
    <div className="da-language-section">
      <h4 className="da-label">
        PRIMARY REPOSITORY LANGUAGES
      </h4>
      <div className="da-language-bar">
        {languages.map(([name, count]) => (
          <span
            key={name}
            title={name + ": " + count + " repositories"}
            style={{
              width: count / total * 100 + "%",
              background:
                languageColors[name] || "#a78bfa",
            }}
          />
        ))}
      </div>
      <div className="da-languages">
        {languages.map(([name, count]) => (
          <span key={name}>
            <i
              style={{
                background:
                  languageColors[name] || "#a78bfa",
              }}
            />
            {name}
          </span>
        ))}
      </div>
      <p className="da-note">
        Based on primary languages in fetched
        public, non-fork repositories.
      </p>
    </div>
  );
}
function Metric({ label, value, Icon }) {
  return (
    <div className="da-metric">
      <Icon size={17} />
      <strong>
        {value ?? "--"}
      </strong>
      <span>{label}</span>
    </div>
  );
}

function ActivityMotion({ type }) {
  return (
    <div
      className="da-motion-art"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 260 180"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {type === "github" ? (
          <>
            <path
              d="M35 160V35M35 65H120V20M35 110H180V60M120 65V145H235"
              className="da-flow"
            />
            <path
              d="M35 145H85V95H145V160H235"
              className="da-flow da-flow-alt"
            />
            {[
              [35,35],
              [35,110],
              [35,160],
              [120,20],
              [120,65],
              [180,60],
              [235,145],
            ].map(([x,y],i) => (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="4"
                fill="currentColor"
                className="da-signal-node"
                style={{
                  animationDelay: i * .35 + "s"
                }}
              />
            ))}
          </>
        ) : (
          <>
            <rect
              x="35" y="25"
              width="190" height="125"
              rx="12"
            />
            <path d="M35 48H225" />
            <path
              d="M60 67L48 82L60 97M85 67L97 82L85 97M79 63L66 101"
            />
            {[62,82,102,122,138].map(
              (y,i) => (
                <path
                  key={y}
                  d={"M115 " + y + "H205"}
                  className="da-flow"
                  style={{
                    animationDelay: i * .4 + "s"
                  }}
                />
              )
            )}
            <rect
              x="48" y="120"
              width="35" height="7"
              rx="3"
              fill="currentColor"
              className="da-signal-node"
            />
          </>
        )}
      </svg>
    </div>
  );
}
function handleActivityPointer(event) {
  if (
    event.pointerType !== "mouse" ||
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  ) {
    return;
  }
  const element = event.currentTarget;
  const rect = element.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const x = Math.max(
    0,
    Math.min(
      100,
      (event.clientX - rect.left) /
      rect.width * 100
    )
  );
  const y = Math.max(
    0,
    Math.min(
      100,
      (event.clientY - rect.top) /
      rect.height * 100
    )
  );
  element.style.setProperty("--mx", x + "%");
  element.style.setProperty("--my", y + "%");
  element.style.setProperty(
    "--rx",
    (50 - y) * .035 + "deg"
  );
  element.style.setProperty(
    "--ry",
    (x - 50) * .035 + "deg"
  );
}
function resetActivityPointer(event) {
  const style = event.currentTarget.style;
  style.setProperty("--mx", "50%");
  style.setProperty("--my", "50%");
  style.setProperty("--rx", "0deg");
  style.setProperty("--ry", "0deg");
}
function GithubCard({ enabled }) {
  const { data, status } =
    useGithubActivity(enabled);
  const profile = data?.profile;
  const repositories = data?.repositories;
  const stars = repositories
    ? repositories.reduce(
        (sum, repo) =>
          sum + (repo.stargazers_count || 0),
        0
      )
    : null;
  return (
    <article className="da-card da-github" onPointerMove={handleActivityPointer} onPointerLeave={resetActivityPointer}>
      <ActivityMotion type="github" />
      <div className="da-grid-pattern" />
      <div className="da-heading">
        <span className="da-brand">
          <GithubIcon className="size-7" />
        </span>
        <div>
          <h3>GitHub</h3>
          <p>@{GITHUB_USER}</p>
        </div>
        <span className="da-status">
          <i />
          PUBLIC DATA
        </span>
      </div>
      <div className="da-metrics">
        <Metric
          Icon={GitBranch}
          label="Public repositories"
          value={profile?.public_repos}
        />
        <Metric
          Icon={Users}
          label="Followers"
          value={profile?.followers}
        />
        <Metric
          Icon={Star}
          label="Stars in fetched repos"
          value={stars}
        />
      </div>
      <p
        className="da-note"
        role="status"
      >
        {status === "loading" &&
          "Fetching GitHub statistics..."}
        {status === "idle" &&
          "Statistics load when visible."}
        {status === "error" &&
          "GitHub data temporarily unavailable."}
        {status === "partial" &&
          "Some GitHub statistics are unavailable."}
      </p>
      <ContributionHeatmap enabled={enabled} />

      <LanguageDistribution
        repositories={repositories}
      />
      {!!repositories?.length && (
        <div className="da-recent">
          <h4 className="da-label">
            RECENTLY PUSHED REPOSITORIES
          </h4>
          {repositories.slice(0, 3).map(repo => (
            <a
              key={repo.id}
              className="da-repo"
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitBranch size={14} />
              <span>{repo.name}</span>
              <ArrowUpRight size={14} />
            </a>
          ))}
        </div>
      )}
      <a
        className="da-button"
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        View GitHub Profile
        <ArrowUpRight size={15} />
      </a>
    </article>
  );
}

const LEETCODE_USER = "rahul_bhadekar";
const LEETCODE_URL =
  "https://leetcode.com/u/" + LEETCODE_USER + "/";
const LEETCODE_API =
  "https://alfa-leetcode-api.onrender.com/" +
  LEETCODE_USER + "/solved";
function validLeetCodeStats(data) {
  if (!data) return false;
  const values = [
    data.total,
    data.easy,
    data.medium,
    data.hard,
  ];
  return values.every(
    n => Number.isInteger(n) && n >= 0
  ) && data.total ===
    data.easy + data.medium + data.hard;
}

// LEETCODE RELIABILITY V4
const LEETCODE_SNAPSHOT = {"total":190,"easy":58,"medium":97,"hard":35,"asOf":"2026-12-30","source":"leetcode"};
function useLeetCodeStats(enabled) {
  const [data, setData] = useState(
    LEETCODE_SNAPSHOT
  );
  const [status, setStatus] =
    useState("idle");
  const [attempt, setAttempt] =
    useState(0);
  useEffect(() => {
    if (!enabled) return;
    const key = "portfolio-leetcode-stats-v2";
    const cooldownKey =
      "portfolio-leetcode-cooldown";
    const controller = new AbortController();
    let cancelled = false;
    const timeout = setTimeout(
      () => controller.abort(),
      15000
    );
    async function load() {
      try {
        let cached = null;
        let cooldown = 0;
        try {
          cached = JSON.parse(
            localStorage.getItem(key)
          );
          cooldown = Number(
            localStorage.getItem(cooldownKey)
          ) || 0;
        } catch {}
        if (validLeetCodeStats(cached?.data)) {
          setData(cached.data);
          if (
            attempt === 0 &&
            Date.now() - cached.time < 3600000
          ) {
            setStatus("ready");
            return;
          }
        }
        if (Date.now() < cooldown) {
          setStatus("limited");
          return;
        }
        setStatus("loading");
        const response = await fetch(
          LEETCODE_API,
          {
            signal: controller.signal,
          }
        );
        if (cancelled) return;
        if (response.status === 429) {
          const retryAfter =
            response.headers.get("Retry-After");
          const seconds = Number(retryAfter);
          const delay =
            retryAfter && Number.isFinite(seconds)
              ? seconds * 1000
              : retryAfter
                ? Date.parse(retryAfter) - Date.now()
                : 3600000;
          try {
            localStorage.setItem(
              cooldownKey,
              String(
                Date.now() +
                Math.max(
                  3600000,
                  Number.isFinite(delay)
                    ? delay
                    : 0
                )
              )
            );
          } catch {}
          setStatus("limited");
          return;
        }
        if (!response.ok) {
          throw new Error("API unavailable");
        }
        const result = await response.json();
        const stats = {
          total: result.solvedProblem,
          easy: result.easySolved,
          medium: result.mediumSolved,
          hard: result.hardSolved,
          asOf: new Date()
            .toISOString()
            .slice(0, 10),
        };
        if (!validLeetCodeStats(stats)) {
          throw new Error("Invalid statistics");
        }
        if (cancelled) return;
        setData(stats);
        setStatus("ready");
        try {
          localStorage.setItem(
            key,
            JSON.stringify({
              data: stats,
              time: Date.now(),
            })
          );
          localStorage.removeItem(cooldownKey);
        } catch {}
      } catch {
        if (!cancelled) {
          setStatus("error");
        }
      } finally {
        clearTimeout(timeout);
      }
    }
    load();
    return () => {
      cancelled = true;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [enabled, attempt]);
  return {
    data,
    status,
    retry: () => setAttempt(n => n + 1),
  };
}

// LEETCODE CODING CONSISTENCY V8
const LEETCODE_CALENDAR = {"year":2026,"activeDays":76,"maxStreak":32,"totalSubmissions":112,"asOf":"2026-12-31","days":[{"date":"2026-01-01","count":0,"future":false},{"date":"2026-01-02","count":0,"future":false},{"date":"2026-01-03","count":0,"future":false},{"date":"2026-01-04","count":0,"future":false},{"date":"2026-01-05","count":0,"future":false},{"date":"2026-01-06","count":0,"future":false},{"date":"2026-01-07","count":0,"future":false},{"date":"2026-01-08","count":0,"future":false},{"date":"2026-01-09","count":0,"future":false},{"date":"2026-01-10","count":0,"future":false},{"date":"2026-01-11","count":0,"future":false},{"date":"2026-01-12","count":0,"future":false},{"date":"2026-01-13","count":0,"future":false},{"date":"2026-01-14","count":0,"future":false},{"date":"2026-01-15","count":0,"future":false},{"date":"2026-01-16","count":0,"future":false},{"date":"2026-01-17","count":0,"future":false},{"date":"2026-01-18","count":0,"future":false},{"date":"2026-01-19","count":0,"future":false},{"date":"2026-01-20","count":0,"future":false},{"date":"2026-01-21","count":0,"future":false},{"date":"2026-01-22","count":0,"future":false},{"date":"2026-01-23","count":0,"future":false},{"date":"2026-01-24","count":0,"future":false},{"date":"2026-01-25","count":0,"future":false},{"date":"2026-01-26","count":0,"future":false},{"date":"2026-01-27","count":0,"future":false},{"date":"2026-01-28","count":0,"future":false},{"date":"2026-01-29","count":0,"future":false},{"date":"2026-01-30","count":0,"future":false},{"date":"2026-01-31","count":0,"future":false},{"date":"2026-02-01","count":0,"future":false},{"date":"2026-02-02","count":0,"future":false},{"date":"2026-02-03","count":0,"future":false},{"date":"2026-02-04","count":0,"future":false},{"date":"2026-02-05","count":0,"future":false},{"date":"2026-02-06","count":0,"future":false},{"date":"2026-02-07","count":0,"future":false},{"date":"2026-02-08","count":0,"future":false},{"date":"2026-02-09","count":0,"future":false},{"date":"2026-02-10","count":0,"future":false},{"date":"2026-02-11","count":0,"future":false},{"date":"2026-02-12","count":0,"future":false},{"date":"2026-02-13","count":0,"future":false},{"date":"2026-02-14","count":0,"future":false},{"date":"2026-02-15","count":0,"future":false},{"date":"2026-02-16","count":0,"future":false},{"date":"2026-02-17","count":0,"future":false},{"date":"2026-02-18","count":0,"future":false},{"date":"2026-02-19","count":0,"future":false},{"date":"2026-02-20","count":0,"future":false},{"date":"2026-02-21","count":0,"future":false},{"date":"2026-02-22","count":0,"future":false},{"date":"2026-02-23","count":0,"future":false},{"date":"2026-02-24","count":0,"future":false},{"date":"2026-02-25","count":0,"future":false},{"date":"2026-02-26","count":0,"future":false},{"date":"2026-02-27","count":0,"future":false},{"date":"2026-02-28","count":0,"future":false},{"date":"2026-03-01","count":0,"future":false},{"date":"2026-03-02","count":0,"future":false},{"date":"2026-03-03","count":0,"future":false},{"date":"2026-03-04","count":0,"future":false},{"date":"2026-03-05","count":0,"future":false},{"date":"2026-03-06","count":0,"future":false},{"date":"2026-03-07","count":0,"future":false},{"date":"2026-03-08","count":0,"future":false},{"date":"2026-03-09","count":2,"future":false},{"date":"2026-03-10","count":3,"future":false},{"date":"2026-03-11","count":1,"future":false},{"date":"2026-03-12","count":0,"future":false},{"date":"2026-03-13","count":2,"future":false},{"date":"2026-03-14","count":0,"future":false},{"date":"2026-03-15","count":0,"future":false},{"date":"2026-03-16","count":0,"future":false},{"date":"2026-03-17","count":0,"future":false},{"date":"2026-03-18","count":0,"future":false},{"date":"2026-03-19","count":0,"future":false},{"date":"2026-03-20","count":0,"future":false},{"date":"2026-03-21","count":0,"future":false},{"date":"2026-03-22","count":1,"future":false},{"date":"2026-03-23","count":1,"future":false},{"date":"2026-03-24","count":0,"future":false},{"date":"2026-03-25","count":1,"future":false},{"date":"2026-03-26","count":2,"future":false},{"date":"2026-03-27","count":3,"future":false},{"date":"2026-03-28","count":1,"future":false},{"date":"2026-03-29","count":1,"future":false},{"date":"2026-03-30","count":1,"future":false},{"date":"2026-03-31","count":2,"future":false},{"date":"2026-04-01","count":1,"future":false},{"date":"2026-04-02","count":2,"future":false},{"date":"2026-04-03","count":6,"future":false},{"date":"2026-04-04","count":1,"future":false},{"date":"2026-04-05","count":1,"future":false},{"date":"2026-04-06","count":1,"future":false},{"date":"2026-04-07","count":0,"future":false},{"date":"2026-04-08","count":0,"future":false},{"date":"2026-04-09","count":5,"future":false},{"date":"2026-04-10","count":0,"future":false},{"date":"2026-04-11","count":0,"future":false},{"date":"2026-04-12","count":0,"future":false},{"date":"2026-04-13","count":0,"future":false},{"date":"2026-04-14","count":0,"future":false},{"date":"2026-04-15","count":0,"future":false},{"date":"2026-04-16","count":0,"future":false},{"date":"2026-04-17","count":0,"future":false},{"date":"2026-04-18","count":0,"future":false},{"date":"2026-04-19","count":0,"future":false},{"date":"2026-04-20","count":0,"future":false},{"date":"2026-04-21","count":0,"future":false},{"date":"2026-04-22","count":0,"future":false},{"date":"2026-04-23","count":0,"future":false},{"date":"2026-04-24","count":0,"future":false},{"date":"2026-04-25","count":0,"future":false},{"date":"2026-04-26","count":0,"future":false},{"date":"2026-04-27","count":0,"future":false},{"date":"2026-04-28","count":0,"future":false},{"date":"2026-04-29","count":0,"future":false},{"date":"2026-04-30","count":0,"future":false},{"date":"2026-05-01","count":0,"future":false},{"date":"2026-05-02","count":0,"future":false},{"date":"2026-05-03","count":0,"future":false},{"date":"2026-05-04","count":0,"future":false},{"date":"2026-05-05","count":0,"future":false},{"date":"2026-05-06","count":0,"future":false},{"date":"2026-05-07","count":0,"future":false},{"date":"2026-05-08","count":0,"future":false},{"date":"2026-05-09","count":0,"future":false},{"date":"2026-05-10","count":1,"future":false},{"date":"2026-05-11","count":0,"future":false},{"date":"2026-05-12","count":0,"future":false},{"date":"2026-05-13","count":0,"future":false},{"date":"2026-05-14","count":1,"future":false},{"date":"2026-05-15","count":0,"future":false},{"date":"2026-05-16","count":0,"future":false},{"date":"2026-05-17","count":0,"future":false},{"date":"2026-05-18","count":0,"future":false},{"date":"2026-05-19","count":0,"future":false},{"date":"2026-05-20","count":0,"future":false},{"date":"2026-05-21","count":0,"future":false},{"date":"2026-05-22","count":0,"future":false},{"date":"2026-05-23","count":0,"future":false},{"date":"2026-05-24","count":0,"future":false},{"date":"2026-05-25","count":0,"future":false},{"date":"2026-05-26","count":0,"future":false},{"date":"2026-05-27","count":0,"future":false},{"date":"2026-05-28","count":1,"future":false},{"date":"2026-05-29","count":0,"future":false},{"date":"2026-05-30","count":0,"future":false},{"date":"2026-05-31","count":0,"future":false},{"date":"2026-06-01","count":0,"future":false},{"date":"2026-06-02","count":0,"future":false},{"date":"2026-06-03","count":0,"future":false},{"date":"2026-06-04","count":0,"future":false},{"date":"2026-06-05","count":0,"future":false},{"date":"2026-06-06","count":0,"future":false},{"date":"2026-06-07","count":0,"future":false},{"date":"2026-06-08","count":0,"future":false},{"date":"2026-06-09","count":0,"future":false},{"date":"2026-06-10","count":0,"future":false},{"date":"2026-06-11","count":0,"future":false},{"date":"2026-06-12","count":0,"future":false},{"date":"2026-06-13","count":0,"future":false},{"date":"2026-06-14","count":0,"future":false},{"date":"2026-06-15","count":0,"future":false},{"date":"2026-06-16","count":0,"future":false},{"date":"2026-06-17","count":0,"future":false},{"date":"2026-06-18","count":0,"future":false},{"date":"2026-06-19","count":0,"future":false},{"date":"2026-06-20","count":0,"future":false},{"date":"2026-06-21","count":0,"future":false},{"date":"2026-06-22","count":0,"future":false},{"date":"2026-06-23","count":0,"future":false},{"date":"2026-06-24","count":0,"future":false},{"date":"2026-06-25","count":0,"future":false},{"date":"2026-06-26","count":0,"future":false},{"date":"2026-06-27","count":0,"future":false},{"date":"2026-06-28","count":0,"future":false},{"date":"2026-06-29","count":0,"future":false},{"date":"2026-06-30","count":0,"future":false},{"date":"2026-07-01","count":0,"future":false},{"date":"2026-07-02","count":0,"future":false},{"date":"2026-07-03","count":0,"future":false},{"date":"2026-07-04","count":0,"future":false},{"date":"2026-07-05","count":0,"future":false},{"date":"2026-07-06","count":0,"future":false},{"date":"2026-07-07","count":0,"future":false},{"date":"2026-07-08","count":0,"future":false},{"date":"2026-07-09","count":0,"future":false},{"date":"2026-07-10","count":0,"future":false},{"date":"2026-07-11","count":0,"future":false},{"date":"2026-07-12","count":0,"future":false},{"date":"2026-07-13","count":0,"future":false},{"date":"2026-07-14","count":0,"future":false},{"date":"2026-07-15","count":0,"future":false},{"date":"2026-07-16","count":0,"future":false},{"date":"2026-07-17","count":0,"future":false},{"date":"2026-07-18","count":0,"future":false},{"date":"2026-07-19","count":0,"future":false},{"date":"2026-07-20","count":0,"future":false},{"date":"2026-07-21","count":0,"future":false},{"date":"2026-07-22","count":0,"future":false},{"date":"2026-07-23","count":0,"future":false},{"date":"2026-07-24","count":0,"future":false},{"date":"2026-07-25","count":0,"future":false},{"date":"2026-07-26","count":0,"future":false},{"date":"2026-07-27","count":0,"future":false},{"date":"2026-07-28","count":0,"future":false},{"date":"2026-07-29","count":0,"future":false},{"date":"2026-07-30","count":0,"future":false},{"date":"2026-07-31","count":0,"future":false},{"date":"2026-08-01","count":0,"future":false},{"date":"2026-08-02","count":0,"future":false},{"date":"2026-08-03","count":0,"future":false},{"date":"2026-08-04","count":0,"future":false},{"date":"2026-08-05","count":0,"future":false},{"date":"2026-08-06","count":0,"future":false},{"date":"2026-08-07","count":0,"future":false},{"date":"2026-08-08","count":0,"future":false},{"date":"2026-08-09","count":0,"future":false},{"date":"2026-08-10","count":0,"future":false},{"date":"2026-08-11","count":0,"future":false},{"date":"2026-08-12","count":0,"future":false},{"date":"2026-08-13","count":0,"future":false},{"date":"2026-08-14","count":0,"future":false},{"date":"2026-08-15","count":0,"future":false},{"date":"2026-08-16","count":0,"future":false},{"date":"2026-08-17","count":0,"future":false},{"date":"2026-08-18","count":0,"future":false},{"date":"2026-08-19","count":0,"future":false},{"date":"2026-08-20","count":0,"future":false},{"date":"2026-08-21","count":0,"future":false},{"date":"2026-08-22","count":0,"future":false},{"date":"2026-08-23","count":0,"future":false},{"date":"2026-08-24","count":0,"future":false},{"date":"2026-08-25","count":0,"future":false},{"date":"2026-08-26","count":0,"future":false},{"date":"2026-08-27","count":0,"future":false},{"date":"2026-08-28","count":0,"future":false},{"date":"2026-08-29","count":0,"future":false},{"date":"2026-08-30","count":0,"future":false},{"date":"2026-08-31","count":0,"future":false},{"date":"2026-09-01","count":0,"future":false},{"date":"2026-09-02","count":0,"future":false},{"date":"2026-09-03","count":0,"future":false},{"date":"2026-09-04","count":0,"future":false},{"date":"2026-09-05","count":0,"future":false},{"date":"2026-09-06","count":0,"future":false},{"date":"2026-09-07","count":0,"future":false},{"date":"2026-09-08","count":0,"future":false},{"date":"2026-09-09","count":0,"future":false},{"date":"2026-09-10","count":0,"future":false},{"date":"2026-09-11","count":0,"future":false},{"date":"2026-09-12","count":0,"future":false},{"date":"2026-09-13","count":0,"future":false},{"date":"2026-09-14","count":0,"future":false},{"date":"2026-09-15","count":0,"future":false},{"date":"2026-09-16","count":0,"future":false},{"date":"2026-09-17","count":0,"future":false},{"date":"2026-09-18","count":0,"future":false},{"date":"2026-09-19","count":0,"future":false},{"date":"2026-09-20","count":0,"future":false},{"date":"2026-09-21","count":0,"future":false},{"date":"2026-09-22","count":0,"future":false},{"date":"2026-09-23","count":0,"future":false},{"date":"2026-09-24","count":0,"future":false},{"date":"2026-09-25","count":0,"future":false},{"date":"2026-09-26","count":0,"future":false},{"date":"2026-09-27","count":0,"future":false},{"date":"2026-09-28","count":0,"future":false},{"date":"2026-09-29","count":0,"future":false},{"date":"2026-09-30","count":0,"future":false},{"date":"2026-10-01","count":0,"future":false},{"date":"2026-10-02","count":0,"future":false},{"date":"2026-10-03","count":0,"future":false},{"date":"2026-10-04","count":0,"future":false},{"date":"2026-10-05","count":0,"future":false},{"date":"2026-10-06","count":0,"future":false},{"date":"2026-10-07","count":0,"future":false},{"date":"2026-10-08","count":0,"future":false},{"date":"2026-10-09","count":0,"future":false},{"date":"2026-10-10","count":0,"future":false},{"date":"2026-10-11","count":0,"future":false},{"date":"2026-10-12","count":0,"future":false},{"date":"2026-10-13","count":0,"future":false},{"date":"2026-10-14","count":0,"future":false},{"date":"2026-10-15","count":0,"future":false},{"date":"2026-10-16","count":0,"future":false},{"date":"2026-10-17","count":0,"future":false},{"date":"2026-10-18","count":0,"future":false},{"date":"2026-10-19","count":0,"future":false},{"date":"2026-10-20","count":0,"future":false},{"date":"2026-10-21","count":0,"future":false},{"date":"2026-10-22","count":0,"future":false},{"date":"2026-10-23","count":0,"future":false},{"date":"2026-10-24","count":0,"future":false},{"date":"2026-10-25","count":0,"future":false},{"date":"2026-10-26","count":0,"future":false},{"date":"2026-10-27","count":0,"future":false},{"date":"2026-10-28","count":0,"future":false},{"date":"2026-10-29","count":0,"future":false},{"date":"2026-10-30","count":0,"future":false},{"date":"2026-10-31","count":0,"future":false},{"date":"2026-11-01","count":0,"future":false},{"date":"2026-11-02","count":0,"future":false},{"date":"2026-11-03","count":1,"future":false},{"date":"2026-11-04","count":0,"future":false},{"date":"2026-11-05","count":2,"future":false},{"date":"2026-11-06","count":3,"future":false},{"date":"2026-11-07","count":3,"future":false},{"date":"2026-11-08","count":2,"future":false},{"date":"2026-11-09","count":6,"future":false},{"date":"2026-11-10","count":1,"future":false},{"date":"2026-11-11","count":1,"future":false},{"date":"2026-11-12","count":1,"future":false},{"date":"2026-11-13","count":2,"future":false},{"date":"2026-11-14","count":3,"future":false},{"date":"2026-11-15","count":2,"future":false},{"date":"2026-11-16","count":1,"future":false},{"date":"2026-11-17","count":1,"future":false},{"date":"2026-11-18","count":1,"future":false},{"date":"2026-11-19","count":1,"future":false},{"date":"2026-11-20","count":1,"future":false},{"date":"2026-11-21","count":1,"future":false},{"date":"2026-11-22","count":1,"future":false},{"date":"2026-11-23","count":3,"future":false},{"date":"2026-11-24","count":1,"future":false},{"date":"2026-11-25","count":1,"future":false},{"date":"2026-11-26","count":1,"future":false},{"date":"2026-11-27","count":1,"future":false},{"date":"2026-11-28","count":1,"future":false},{"date":"2026-11-29","count":1,"future":false},{"date":"2026-11-30","count":1,"future":false},{"date":"2026-12-01","count":1,"future":false},{"date":"2026-12-02","count":1,"future":false},{"date":"2026-12-03","count":1,"future":false},{"date":"2026-12-04","count":1,"future":false},{"date":"2026-12-05","count":1,"future":false},{"date":"2026-12-06","count":1,"future":false},{"date":"2026-12-07","count":0,"future":false},{"date":"2026-12-08","count":2,"future":false},{"date":"2026-12-09","count":1,"future":false},{"date":"2026-12-10","count":1,"future":false},{"date":"2026-12-11","count":1,"future":false},{"date":"2026-12-12","count":0,"future":false},{"date":"2026-12-13","count":1,"future":false},{"date":"2026-12-14","count":1,"future":false},{"date":"2026-12-15","count":1,"future":false},{"date":"2026-12-16","count":1,"future":false},{"date":"2026-12-17","count":1,"future":false},{"date":"2026-12-18","count":1,"future":false},{"date":"2026-12-19","count":1,"future":false},{"date":"2026-12-20","count":1,"future":false},{"date":"2026-12-21","count":1,"future":false},{"date":"2026-12-22","count":1,"future":false},{"date":"2026-12-23","count":1,"future":false},{"date":"2026-12-24","count":1,"future":false},{"date":"2026-12-25","count":1,"future":false},{"date":"2026-12-26","count":0,"future":false},{"date":"2026-12-27","count":0,"future":false},{"date":"2026-12-28","count":1,"future":false},{"date":"2026-12-29","count":1,"future":false},{"date":"2026-12-30","count":1,"future":false},{"date":"2026-12-31","count":0,"future":false}]};
function LeetCodeCalendar() {
  const stats = LEETCODE_CALENDAR;
  const first = new Date(
    stats.year + "-01-01T00:00:00Z"
  ).getUTCDay();
  const columns = Math.ceil(
    (stats.days.length + first) / 7
  );
  return (
    <div className="da-lc-calendar">
      <h4 className="da-label">
        CODING CONSISTENCY / {stats.year}
      </h4>
      <div className="da-lc-activity-metrics">
        {[
          ["Active Days", stats.activeDays],
          ["Max Streak", stats.maxStreak],
          ["Submissions", stats.totalSubmissions]
        ].map(([label, value]) => (
          <div key={label}>
            <strong>{value.toLocaleString()}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
      <div className="da-calendar-scroll">
        <svg
          viewBox={
            "0 0 " + columns * 12 + " 84"
          }
          role="img"
          aria-label="LeetCode submission calendar"
        >
          {stats.days.map((day, i) => {
            if (day.future) return null;
            const index = i + first;
            const level =
              day.count === 0 ? 0 :
              day.count <= 2 ? 1 :
              day.count <= 5 ? 2 :
              day.count <= 10 ? 3 : 4;
            return (
              <rect
                key={day.date}
                x={Math.floor(index / 7) * 12}
                y={(index % 7) * 12}
                width="10"
                height="10"
                rx="2"
                className={"da-lc-day lc-level-" + level}
              >
                <title>
                  {day.date}: {day.count} submissions
                </title>
              </rect>
            );
          })}
        </svg>
      </div>
      <div className="da-calendar-footer">
        <span>January - December {stats.year}</span>
        <div className="da-calendar-legend">
          <span>Less</span>
          {[0,1,2,3,4].map(level => (
            <i
              key={level}
              className={"lc-level-" + level}
            />
          ))}
          <span>More</span>
        </div>
      </div>
      <p className="da-note">
        Public submission data as of {stats.asOf}.
      </p>
    </div>
  );
}
function LeetCodeCard({ enabled }) {
  const reduce = useReducedMotion();
  const { data: fetchedData, status, retry } =
    useLeetCodeStats(enabled);
  const data = fetchedData ?? LEETCODE_SNAPSHOT;
  const levels = [
    {
      label: "Easy",
      value: data?.easy,
      color: "#34d399",
    },
    {
      label: "Medium",
      value: data?.medium,
      color: "#fbbf24",
    },
    {
      label: "Hard",
      value: data?.hard,
      color: "#f87171",
    },
  ];
  const total = data?.total ?? 0;
  const radius = 72;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  const segments = levels.map(level => {
    const length = total
      ? level.value / total * circumference
      : 0;
    const result = {
      ...level,
      length,
      offset,
    };
    offset += length;
    return result;
  });
  return (
    <article className="da-card da-leetcode" onPointerMove={handleActivityPointer} onPointerLeave={resetActivityPointer}>
      <ActivityMotion type="leetcode" />
      <div
        className="da-grid-pattern"
        aria-hidden="true"
      />
      <div className="da-heading">
        <span className="da-brand">
          <svg
            viewBox="0 0 32 32"
            width="30"
            height="30"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M21 3L9 15C5 19 9 26 14 27H21L27 21"
              stroke="#fbbf24"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M21 10L15 4"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M15 17H28"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </span>
        <div>
          <h3>LeetCode</h3>
          <p>@{LEETCODE_USER}</p>
        </div>
        <span className="da-status">
          <i />
          {status === "ready"
            ? "PUBLIC DATA"
            : status === "error"
              ? "API UNAVAILABLE"
              : "PROFILE DATA"}
        </span>
      </div>
      <div className="da-lc-summary">
<div className="da-lc-visual">
        <div className="da-lc-orbit">
          <svg
            viewBox="0 0 200 200"
            fill="none"
            role="img"
            aria-label={
              data
                ? data.total + " problems solved"
                : "164 Java problems solved in public profile snapshot"
            }
          >
            <circle
              cx="100" cy="100" r="93"
              stroke="currentColor"
              strokeDasharray="3 9"
              className="da-rotating-ring"
              opacity=".4"
            />
            <circle
              cx="100" cy="100" r="83"
              stroke="currentColor"
              opacity=".12"
            />
            <circle
              cx="100" cy="100" r={radius}
              stroke="var(--c-line)"
              strokeWidth="11"
            />
            {segments.map(segment => (
              segment.length > 0 && (
                <m.circle
                  key={segment.label}
                  cx="100"
                  cy="100"
                  r={radius}
                  stroke={segment.color}
                  strokeWidth="11"
                  transform="rotate(-90 100 100)"
                  initial={
                    reduce ? false : {
                      strokeDasharray:
                        "0 " + circumference,
                    }
                  }
                  animate={{
                    strokeDasharray:
                      segment.length + " " +
                      (circumference - segment.length),
                    strokeDashoffset:
                      -segment.offset,
                  }}
                  transition={{
                    duration: reduce ? 0 : 1.2,
                  }}
                />
              )
            ))}
          </svg>
          <div className="da-lc-center">
            <strong>
              {data?.total.toLocaleString() ?? "164"}
            </strong>
            <span>{data ? "Problems solved" : "Java problems solved"}</span>
          </div>
        </div>
      </div>

      {data ? (
        <>
          <div className="da-difficulty">
        {levels.map(level => (
          <div key={level.label}>
            <span style={{ color: level.color }}>
              {level.label}
            </span>
            <strong>
              {level.value?.toLocaleString() ?? "--"}
            </strong>
            <div className="da-lc-track">
              <m.span
                style={{
                  background: level.color,
                }}
                initial={
                  reduce ? false : { width: 0 }
                }
                animate={{
                  width: total
                    ? level.value / total * 100 + "%"
                    : "0%",
                }}
                transition={{
                  duration: reduce ? 0 : .9,
                }}
              />
            </div>
          </div>
        ))}
      </div>

        </>
      ) : (
        <div className="da-profile-metrics">
          <div>
            <span>BADGES EARNED</span>
            <strong>3</strong>
          </div>
          <div>
            <span>GLOBAL RANK</span>
            <strong>1,098,227</strong>
          </div>
          <p className="da-note">
            Public profile snapshot:
            December 1, 2026.
          </p>
        </div>
      )}

</div>
{data && (
        <p className="da-note">
          Difficulty distribution among solved problems. Data as of {data.asOf}.
        </p>
      )}
      {status === "loading" && (
        <p className="da-note" role="status">
          Fetching public LeetCode statistics...
        </p>
      )}
      {status === "error" && (
        <div className="da-lc-error">
          <p className="da-note" role="status">
            {data
              ? "Showing last cached statistics."
              : "Live statistics temporarily unavailable."}
          </p>
          <button
            type="button"
            className="da-retry"
            onClick={retry}
          >
            Retry
          </button>
        </div>
      )}

      {status === "limited" && (
        <p className="da-note" role="status">
          Live updates temporarily unavailable.
          Visit the LeetCode profile for current activity.
        </p>
      )}
      <LeetCodeCalendar />

      <div className="da-practice">
        <Code2 size={18} />
        <div>
          <strong>Problem-solving journey</strong>
          <p>
            Data Structures, Algorithms,
            Java and continuous coding practice.
          </p>
        </div>
      </div>
      <a
        className="da-button"
        href={LEETCODE_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        View LeetCode Profile
        <ArrowUpRight size={15} />
      </a>
    </article>
  );
}
const styles = `
/* PREMIUM DEVELOPER ACTIVITY V1 */
.da-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}
.da-card {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  height: 100%;
  min-width: 0;
  padding: 25px;
  border: 1px solid var(--c-line);
  border-radius: 22px;
  background: linear-gradient(
    125deg,
    color-mix(
      in srgb,
      var(--da-color) 8%,
      var(--c-surface)
    ),
    var(--c-surface)
  );
  transition:
    border-color .3s,
    transform .3s,
    box-shadow .3s;
}
.da-card:hover {
  transform: translateY(-4px);
  border-color: var(--da-color);
  box-shadow: 0 15px 45px -25px
    color-mix(
      in srgb,
      var(--da-color) 40%,
      transparent
    );
}
.da-github {
  --da-color: #34d399;
}
.da-leetcode {
  --da-color: #fbbf24;
}
.da-grid-pattern {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  opacity: .09;
  background-image:
    linear-gradient(
      var(--da-color) 1px,
      transparent 1px
    ),
    linear-gradient(
      90deg,
      var(--da-color) 1px,
      transparent 1px
    );
  background-size: 28px 28px;
  mask-image: radial-gradient(
    ellipse at bottom right,
    black,
    transparent 80%
  );
}
.da-heading {
  display: flex;
  align-items: center;
  gap: 13px;
}
.da-heading h3 {
  color: var(--c-ink);
  font-size: 23px;
  font-weight: 700;
}
.da-heading p {
  color: var(--c-muted);
  font-size: 12px;
  overflow-wrap: anywhere;
}
.da-brand {
  width: 52px;
  height: 52px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  border-radius: 14px;
  color: color-mix(
    in srgb,
    var(--da-color) 65%,
    var(--c-ink)
  );
  background: color-mix(
    in srgb,
    var(--da-color) 10%,
    var(--c-bg)
  );
  border: 1px solid var(--c-line);
}
.da-status {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-left: auto;
  font-family: monospace;
  font-size: 9px;
  color: var(--c-muted);
}
.da-status i {
  width: 7px;
  height: 7px;
  background: var(--da-color);
  border-radius: 50%;
}
.da-metrics {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 9px;
  margin-top: 23px;
}
.da-metric {
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding: 13px;
  border: 1px solid var(--c-line);
  border-radius: 11px;
  background: var(--c-bg);
}
.da-metric svg {
  color: color-mix(
    in srgb,
    var(--da-color) 65%,
    var(--c-ink)
  );
}
.da-metric strong {
  color: var(--c-ink);
  font-size: 25px;
  line-height: 1.2;
}
.da-metric span {
  color: var(--c-muted);
  font-size: 10px;
}
.da-note {
  color: var(--c-muted);
  font-size: 11px;
  line-height: 1.7;
  margin-top: 10px;
}
.da-note:empty {
  display: none;
}
.da-label {
  color: var(--c-muted);
  font: 10px monospace;
  letter-spacing: .08em;
}
.da-language-section,
.da-recent {
  margin-top: 22px;
}
.da-language-bar {
  display: flex;
  overflow: hidden;
  height: 8px;
  border-radius: 8px;
  margin-top: 12px;
}
.da-languages {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 12px;
  color: var(--c-ink);
  font-size: 11px;
}
.da-languages span {
  display: flex;
  align-items: center;
  gap: 5px;
}
.da-languages i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
.da-repo {
  display: flex;
  align-items: center;
  gap: 9px;
  color: var(--c-ink);
  padding: 11px 0;
  font-size: 12px;
  border-bottom: 1px solid var(--c-line);
}
.da-repo span {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}
.da-repo:hover {
  color: var(--c-accent);
}
.da-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 22px;
  padding: 11px 15px;
  border-radius: 9px;
  background: var(--da-color);
  color: #081321;
  font-weight: 600;
  font-size: 12px;
}
.da-orbit {
  width: 175px;
  max-width: 80%;
  margin: 28px auto;
  color: var(--da-color);
}
.da-orbit svg {
  width: 100%;
  height: auto;
}
.da-rotating-ring {
  transform-origin: 100px 100px;
  animation: da-spin 18s linear infinite;
}
.da-grid[data-active="false"] .da-rotating-ring {
  animation-play-state: paused;
}
@keyframes da-spin {
  to {
    transform: rotate(360deg);
  }
}
.da-difficulty {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.da-difficulty div {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 13px 8px;
  border: 1px solid var(--c-line);
  background: var(--c-bg);
  border-radius: 10px;
}
.da-difficulty span {
  font-size: 12px;
  font-weight: 600;
}
.da-difficulty strong {
  color: var(--c-ink);
  font-size: 23px;
}
@media (max-width: 767px) {
  .da-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }
  .da-card {
    padding: 18px;
    border-radius: 16px;
  }
  .da-metric {
    padding: 9px;
  }
  .da-status {
    display: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .da-grid *,
  .da-grid *::before,
  .da-grid *::after {
    animation: none !important;
    transition: none !important;
  }
  .da-card:hover {
    transform: none;
  }
}

/* GITHUB CONTRIBUTION HEATMAP V2 */
.da-calendar {
  margin-top: 22px;
  padding-top: 18px;
  border-top: 1px solid var(--c-line);
}
.da-calendar-metrics {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin: 13px 0;
}
.da-calendar-metrics div {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px;
  border-radius: 10px;
  background: var(--c-bg);
  border: 1px solid var(--c-line);
}
.da-calendar-metrics strong {
  color: var(--c-ink);
  font-size: 25px;
  line-height: 1.3;
  font-variant-numeric: tabular-nums;
}
.da-calendar-metrics span {
  color: var(--c-muted);
  font-size: 11px;
}
.da-calendar-scroll {
  width: 100%;
  overflow-x: auto;
  padding: 7px 0;
}
.da-calendar-scroll svg {
  display: block;
  width: 100%;
  min-width: 420px;
  height: auto;
  overflow: visible;
}
.da-level-0 {
  fill: var(--c-surface2);
  background: var(--c-surface2);
}
.da-level-1 {
  fill: #14532d;
  background: #14532d;
}
.da-level-2 {
  fill: #16803d;
  background: #16803d;
}
.da-level-3 {
  fill: #22a35e;
  background: #22a35e;
}
.da-level-4 {
  fill: #4ade80;
  background: #4ade80;
}
.da-day {
  transition: opacity .2s ease;
  cursor: default;
}
.da-day:hover {
  stroke: var(--c-ink);
  stroke-width: 1.3;
}
.da-calendar-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 7px;
  color: var(--c-muted);
  font-size: 10px;
}
.da-calendar-legend {
  display: flex;
  align-items: center;
  gap: 4px;
}
.da-calendar-legend i {
  width: 10px;
  height: 10px;
  border-radius: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .da-day {
    transition: none;
  }
}

/* LEETCODE LIVE STATISTICS V3 */
.da-lc-visual {
  display: grid;
  place-items: center;
  margin: 25px 0 22px;
}
.da-lc-orbit {
  position: relative;
  width: min(220px, 80%);
  aspect-ratio: 1;
  color: var(--da-color);
}
.da-lc-orbit svg {
  display: block;
  width: 100%;
  height: 100%;
}
.da-lc-center {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
}
.da-lc-center strong {
  color: var(--c-ink);
  font-size: 36px;
  font-weight: 700;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}
.da-lc-center span {
  color: var(--c-muted);
  font-size: 11px;
}
.da-difficulty .da-lc-track {
  display: block;
  width: 100%;
  height: 5px;
  padding: 0;
  border: none;
  border-radius: 10px;
  background: var(--c-line);
  overflow: hidden;
}
.da-lc-track span {
  display: block;
  height: 100%;
  border-radius: 10px;
}
.da-practice {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-top: 22px;
  padding: 15px;
  border: 1px solid var(--c-line);
  border-radius: 11px;
  background: var(--c-bg);
}
.da-practice svg {
  flex-shrink: 0;
  color: var(--da-color);
}
.da-practice strong {
  color: var(--c-ink);
  font-size: 13px;
}
.da-practice p {
  color: var(--c-muted);
  font-size: 11px;
  line-height: 1.6;
  margin-top: 4px;
}
.da-lc-error {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.da-retry {
  padding: 6px 12px;
  margin-top: 10px;
  border: 1px solid var(--c-line);
  border-radius: 7px;
  color: var(--c-ink);
  background: var(--c-bg);
  font-size: 11px;
  cursor: pointer;
}
.da-retry:hover {
  border-color: var(--da-color);
}
.da-retry:focus-visible,
.da-button:focus-visible {
  outline: 2px solid var(--c-accent);
  outline-offset: 3px;
}
.da-leetcode {
  display: flex;
  flex-direction: column;
}
.da-leetcode .da-button {
  align-self: flex-start;
  margin-top: auto;
}
.da-leetcode .da-practice {
  margin-bottom: 24px;
}
@media (max-width: 767px) {
  .da-lc-orbit {
    width: min(185px, 80%);
  }
  .da-lc-center strong {
    font-size: 30px;
  }
  .da-difficulty {
    gap: 7px;
  }
  .da-difficulty strong {
    font-size: 21px;
  }
}

/* CINEMATIC DEVELOPER MOTION V5 */
.da-card {
  --mx: 50%;
  --my: 50%;
  --rx: 0deg;
  --ry: 0deg;
  backdrop-filter: blur(12px);
  background: linear-gradient(
    125deg,
    color-mix(
      in srgb,
      var(--da-color) 9%,
      var(--c-surface)
    ),
    color-mix(
      in srgb,
      var(--c-surface) 88%,
      transparent
    )
  );
}
.da-card::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background: radial-gradient(
    350px circle at var(--mx) var(--my),
    color-mix(
      in srgb,
      var(--da-color) 14%,
      transparent
    ),
    transparent 75%
  );
}
.da-card:hover {
  transform:
    perspective(1200px)
    rotateX(var(--rx))
    rotateY(var(--ry))
    translateY(-4px);
}
.da-card::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  background: linear-gradient(
    115deg,
    transparent 30%,
    rgba(255,255,255,.05) 50%,
    transparent 70%
  );
  transform: translateX(-140%);
}
.da-card:hover::after {
  animation: da-reflection 1.4s ease-out;
}
.da-motion-art {
  position: absolute;
  right: -20px;
  bottom: -15px;
  width: min(60%, 280px);
  color: var(--da-color);
  opacity: .12;
  pointer-events: none;
  z-index: -1;
  transition: opacity .3s;
  mask-image: linear-gradient(
    120deg,
    transparent,
    black 70%
  );
}
.da-motion-art svg {
  display: block;
  width: 100%;
  height: auto;
}
.da-card:hover .da-motion-art {
  opacity: .23;
}
.da-flow {
  stroke-dasharray: 5 13;
  animation: da-data-flow 3s linear infinite;
}
.da-flow-alt {
  animation-direction: reverse;
}
.da-signal-node {
  animation: da-node-pulse 2.6s ease-in-out infinite;
}
.da-grid[data-active="false"] .da-motion-art * {
  animation-play-state: paused;
}
.da-brand {
  transition:
    transform .3s,
    box-shadow .3s,
    border-color .3s;
}
.da-card:hover .da-brand {
  transform: translateY(-3px) rotate(-4deg);
  border-color: var(--da-color);
  box-shadow: 0 0 24px
    color-mix(
      in srgb,
      var(--da-color) 18%,
      transparent
    );
}
.da-metric,
.da-calendar-metrics > div,
.da-difficulty > div {
  transition:
    transform .25s,
    border-color .25s,
    box-shadow .25s;
}
.da-metric:hover,
.da-calendar-metrics > div:hover,
.da-difficulty > div:hover {
  transform: translateY(-3px);
  border-color: var(--da-color);
  box-shadow: 0 6px 20px
    color-mix(
      in srgb,
      var(--da-color) 10%,
      transparent
    );
}
.da-button {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  transition:
    transform .3s,
    box-shadow .3s;
}
.da-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 7px 24px
    color-mix(
      in srgb,
      var(--da-color) 25%,
      transparent
    );
}
.da-button::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(
    115deg,
    transparent 25%,
    rgba(255,255,255,.25) 50%,
    transparent 75%
  );
  transform: translateX(-140%);
}
.da-button:hover::before {
  animation: da-reflection .9s ease-out;
}
.da-lc-center strong {
  text-shadow: 0 0 25px
    color-mix(
      in srgb,
      var(--da-color) 16%,
      transparent
    );
}
.da-leetcode .da-lc-visual {
  flex: 1;
  min-height: 240px;
}
.da-github {
  display: flex;
  flex-direction: column;
}
.da-github .da-button {
  align-self: flex-start;
  margin-top: auto;
}
.da-github .da-recent {
  margin-bottom: 22px;
}
.da-repo {
  transition: color .25s;
}
.da-calendar-scroll {
  scrollbar-width: thin;
  scrollbar-color: var(--c-line) transparent;
}
@keyframes da-data-flow {
  to {
    stroke-dashoffset: -72;
  }
}
@keyframes da-node-pulse {
  0%,100% {
    opacity: .3;
  }
  50% {
    opacity: 1;
  }
}
@keyframes da-reflection {
  to {
    transform: translateX(140%);
  }
}
@media (max-width: 767px) {
  .da-card {
    backdrop-filter: none;
  }
  .da-motion-art {
    opacity: .08;
    width: 55%;
  }
  .da-leetcode .da-lc-visual {
    min-height: 180px;
  }
  .da-metric strong {
    font-size: 22px;
  }
  .da-button {
    justify-content: center;
  }
}
@media (hover: none) {
  .da-card:hover {
    transform: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .da-card *,
  .da-card::before,
  .da-card::after,
  .da-button::before {
    animation: none !important;
    transition: none !important;
  }
  .da-card:hover,
  .da-card:hover .da-brand,
  .da-button:hover,
  .da-metric:hover,
  .da-calendar-metrics > div:hover,
  .da-difficulty > div:hover {
    transform: none;
  }
}

/* ACTIVITY VISUAL FIX V6 */
.da-grid {
  align-items: start;
}
.da-card {
  height: auto;
}
.da-github .da-button,
.da-leetcode .da-button {
  margin-top: 20px;
}
.da-leetcode .da-lc-visual {
  flex: none;
  min-height: 0;
  margin: 28px 0 24px;
}
.da-lc-orbit {
  width: min(205px, 85%);
}
.da-lc-center {
  pointer-events: none;
}
.da-lc-center strong {
  font-size: 40px;
}
.da-profile-metrics {
  display: grid;
  grid-template-columns:
    repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.da-profile-metrics > div {
  display: flex;
  flex-direction: column;
  gap: 9px;
  padding: 16px;
  border-radius: 12px;
  border: 1px solid var(--c-line);
  background: var(--c-bg);
}
.da-profile-metrics span {
  color: var(--c-muted);
  font: 10px monospace;
}
.da-profile-metrics strong {
  font-size: clamp(17px, 2vw, 26px);
  font-weight: 700;
  color: var(--c-ink);
  font-variant-numeric: tabular-nums;
}
.da-profile-metrics .da-note {
  grid-column: 1 / -1;
  margin-top: 0;
}
.da-motion-art {
  opacity: .25;
  width: min(68%, 310px);
}
.da-card:hover .da-motion-art {
  opacity: .38;
}
.da-flow {
  stroke-width: 2;
  animation-duration: 2s;
}
.da-rotating-ring {
  animation-duration: 9s;
  stroke-width: 1.8;
  opacity: .85;
}
.da-grid[data-active="true"] .da-lc-orbit {
  animation: da-orbit-glow 4s ease-in-out infinite;
}
@keyframes da-orbit-glow {
  0%,100% {
    filter: drop-shadow(
      0 0 6px
      color-mix(
        in srgb,
        var(--da-color) 10%,
        transparent
      )
    );
  }
  50% {
    filter: drop-shadow(
      0 0 20px
      color-mix(
        in srgb,
        var(--da-color) 25%,
        transparent
      )
    );
  }
}
.da-grid[data-active="true"] .da-metric,
.da-grid[data-active="true"] .da-calendar-metrics > div,
.da-grid[data-active="true"] .da-profile-metrics > div {
  animation: da-metric-enter .65s both;
}
.da-metric:nth-child(2),
.da-profile-metrics > div:nth-child(2) {
  animation-delay: .1s !important;
}
.da-metric:nth-child(3) {
  animation-delay: .2s !important;
}
@keyframes da-metric-enter {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.da-grid[data-active="true"] .da-calendar-scroll {
  animation: da-calendar-reveal 1s ease-out;
}
@keyframes da-calendar-reveal {
  from {
    opacity: 0;
    clip-path: inset(0 100% 0 0);
  }
  to {
    opacity: 1;
    clip-path: inset(0);
  }
}
@media (max-width: 767px) {
  .da-profile-metrics {
    gap: 8px;
  }
  .da-profile-metrics > div {
    padding: 12px;
  }
  .da-motion-art {
    opacity: .15;
  }
  .da-lc-center strong {
    font-size: 34px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .da-grid *,
  .da-grid *::before,
  .da-grid *::after {
    animation: none !important;
  }
}

/* BALANCED ACTIVITY CARDS V7 */
.da-grid {
  align-items: stretch;
}
.da-card {
  height: 100%;
  display: flex;
  flex-direction: column;
}
.da-github .da-button,
.da-leetcode .da-button {
  align-self: flex-start;
  margin-top: auto;
}
.da-github .da-recent {
  margin-bottom: 24px;
}
.da-leetcode .da-lc-visual {
  flex: 0 0 auto;
  min-height: 0;
  margin: 26px 0;
}
.da-lc-orbit {
  width: min(245px, 85%);
}
.da-leetcode .da-difficulty {
  margin-top: 8px;
}
.da-leetcode .da-difficulty > div {
  padding: 17px 12px;
  gap: 12px;
}
.da-leetcode .da-practice {
  margin-top: 22px;
  margin-bottom: 24px;
}
.da-leetcode .da-note {
  line-height: 1.7;
}
/* Keep both cards visually balanced on desktop */
@media (min-width: 768px) {
  .da-leetcode {
    justify-content: space-between;
  }
  .da-leetcode .da-lc-visual {
    margin: 28px 0;
  }
}
/* Natural height on mobile */
@media (max-width: 767px) {
  .da-card {
    height: auto;
  }
  .da-leetcode .da-lc-orbit {
    width: min(195px, 80%);
  }
  .da-github .da-button,
  .da-leetcode .da-button {
    margin-top: 12px;
  }
  .da-leetcode .da-difficulty > div {
    padding: 12px 8px;
  }
}

/* LEETCODE ACTIVITY CALENDAR V8 */
.da-lc-calendar {
  margin-top: 20px;
  padding-top: 18px;
  border-top: 1px solid var(--c-line);
}
.da-lc-activity-metrics {
  display: grid;
  grid-template-columns: repeat(3, minmax(0,1fr));
  gap: 10px;
  margin: 14px 0;
}
.da-lc-activity-metrics > div {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  padding: 13px;
  background: var(--c-bg);
  border: 1px solid var(--c-line);
  border-radius: 10px;
  transition: transform .25s, border-color .25s;
}
.da-lc-activity-metrics > div:hover {
  transform: translateY(-3px);
  border-color: #fbbf24;
}
.da-lc-activity-metrics strong {
  font-size: 25px;
  color: var(--c-ink);
  font-variant-numeric: tabular-nums;
}
.da-lc-activity-metrics span {
  color: var(--c-muted);
  font-size: 11px;
}
.lc-level-0 {
  fill: var(--c-surface2);
  background: var(--c-surface2);
}
.lc-level-1 {
  fill: #78551a;
  background: #78551a;
}
.lc-level-2 {
  fill: #a97915;
  background: #a97915;
}
.lc-level-3 {
  fill: #d9a41d;
  background: #d9a41d;
}
.lc-level-4 {
  fill: #fbbf24;
  background: #fbbf24;
}
.da-lc-day:hover {
  stroke: var(--c-ink);
  stroke-width: 1.3;
}
.da-grid[data-active="true"] .da-lc-calendar {
  animation: da-metric-enter .75s both;
}
@media (max-width: 767px) {
  .da-lc-activity-metrics {
    gap: 7px;
  }
  .da-lc-activity-metrics > div {
    padding: 9px;
  }
  .da-lc-activity-metrics strong {
    font-size: 20px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .da-lc-calendar,
  .da-lc-activity-metrics > div {
    animation: none !important;
    transition: none !important;
    transform: none !important;
  }
}
/* COMPACT ACTIVITY LAYOUT V9 */
.da-grid {
  align-items: stretch;
  gap: 20px;
}
.da-card {
  height: 100%;
  padding: 23px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}
.da-heading {
  gap: 11px;
}
.da-brand {
  width: 46px;
  height: 46px;
  border-radius: 12px;
}
.da-heading h3 {
  font-size: 22px;
}
/* Compact GitHub statistics */
.da-metrics {
  gap: 10px;
  margin-top: 19px;
}
.da-metric {
  padding: 12px;
  gap: 5px;
}
.da-metric strong {
  font-size: 23px;
}
.da-calendar {
  margin-top: 18px;
  padding-top: 15px;
}
.da-calendar-metrics {
  margin: 11px 0;
}
.da-calendar-metrics > div {
  padding: 12px;
}
.da-calendar-metrics strong {
  font-size: 24px;
}
.da-calendar-scroll {
  padding: 5px 0;
}
.da-language-section,
.da-recent {
  margin-top: 17px;
}
.da-language-bar {
  height: 7px;
  margin-top: 10px;
}
.da-languages {
  margin-top: 9px;
}
.da-repo {
  padding: 10px 0;
}
.da-github .da-recent {
  margin-bottom: 20px;
}
/* Compact LeetCode statistics */
.da-lc-summary {
  display: grid;
  grid-template-columns:
    minmax(0, .9fr)
    minmax(0, 1.1fr);
  align-items: center;
  gap: 17px;
  margin: 19px 0 8px;
}
.da-leetcode .da-lc-visual {
  display: grid;
  place-items: center;
  flex: none;
  min-height: 0;
  min-width: 0;
  margin: 0;
}
.da-leetcode .da-lc-orbit {
  width: min(180px, 100%);
  max-width: 100%;
}
.da-lc-center strong {
  font-size: 34px;
}
.da-lc-center span {
  font-size: 10px;
}
.da-leetcode .da-difficulty {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 8px;
  margin: 0;
}
.da-leetcode .da-difficulty > div {
  display: grid;
  grid-template-columns:
    minmax(0, 1fr) auto;
  align-items: center;
  padding: 10px 12px;
  gap: 6px;
  min-width: 0;
  border-radius: 9px;
}
.da-difficulty > div > span {
  font-size: 11px;
}
.da-leetcode .da-difficulty strong {
  font-size: 19px;
  line-height: 1.2;
}
.da-difficulty .da-lc-track {
  grid-column: 1 / -1;
  height: 4px;
  padding: 0;
}
/* Compact fallback profile data */
.da-lc-summary .da-profile-metrics {
  grid-template-columns: minmax(0, 1fr);
  gap: 8px;
}
.da-lc-summary .da-profile-metrics > div {
  padding: 10px;
  gap: 5px;
}
.da-lc-summary .da-profile-metrics strong {
  font-size: 20px;
}
/* Compact calendar and coding consistency */
.da-lc-calendar {
  margin-top: 17px;
  padding-top: 15px;
}
.da-lc-activity-metrics {
  gap: 9px;
  margin: 11px 0;
}
.da-lc-activity-metrics > div {
  padding: 11px;
  gap: 5px;
}
.da-lc-activity-metrics strong {
  font-size: 23px;
  line-height: 1.2;
}
.da-lc-activity-metrics span {
  font-size: 10px;
}
.da-note {
  font-size: 10px;
  line-height: 1.6;
  margin-top: 8px;
}
.da-leetcode .da-practice {
  padding: 11px;
  margin-top: 15px;
  margin-bottom: 20px;
}
.da-practice strong {
  font-size: 12px;
}
.da-practice p {
  font-size: 10px;
}
/* Bottom button alignment */
.da-github .da-button,
.da-leetcode .da-button {
  align-self: flex-start;
  margin-top: auto;
  min-height: 41px;
  padding: 10px 14px;
}
/* Tablet and mobile */
@media (min-width: 768px) and (max-width: 1023px) {
  .da-card {
    padding: 17px;
  }
  .da-lc-summary {
    gap: 10px;
  }
  .da-leetcode .da-lc-orbit {
    width: min(145px, 100%);
  }
  .da-lc-center strong {
    font-size: 28px;
  }
}
@media (max-width: 767px) {
  .da-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }
  .da-card {
    height: auto;
    padding: 17px;
  }
  .da-lc-summary {
    gap: 12px;
  }
  .da-leetcode .da-lc-orbit {
    width: min(155px, 100%);
  }
  .da-lc-center strong {
    font-size: 29px;
  }
  .da-github .da-button,
  .da-leetcode .da-button {
    margin-top: 12px;
  }
  .da-lc-activity-metrics > div {
    padding: 9px;
  }
}
@media (max-width: 380px) {
  .da-lc-summary {
    grid-template-columns: 1fr;
  }
  .da-leetcode .da-difficulty {
    grid-template-columns:
      repeat(3, minmax(0, 1fr));
  }
  .da-leetcode .da-difficulty > div {
    grid-template-columns: 1fr;
    text-align: center;
    padding: 9px 5px;
  }
  .da-metric,
  .da-lc-activity-metrics > div {
    padding: 8px;
  }
}`;
export default function DeveloperActivity() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const visible = useInView(ref, {
    once: false,
    amount: "some",
  });
  const started = useInView(ref, {
    once: true,
    amount: "some",
  });
  return (
    <Section
      id="activity"
      eyebrow="Developer Activity"
      title="Building. Solving."
      accent="Growing."
      accentClass="text-accent"
      intro="A look into my development workflow, public repositories, coding practice, and continuous learning journey."
    >
      <style>{styles}</style>
      <m.div
        ref={ref}
        className="da-grid"
        data-active={visible && !reduce}
        initial={
          reduce ? false : {
            opacity: 0,
            y: 24,
          }
        }
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: false,
          amount: "some",
        }}
        transition={{
          duration: reduce ? 0 : .6,
        }}
      >
        <GithubCard enabled={started} />
        <LeetCodeCard enabled={started} />
      </m.div>
    </Section>
  );
}