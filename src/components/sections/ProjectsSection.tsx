"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ExternalLink,
  FolderGit2,
  Github,
  Maximize2,
  Monitor,
  Smartphone,
  X,
} from "lucide-react";
import {
  fallbackGithubReposData,
  githubUsername,
  vercelProfileUrl,
  vercelProjectsData,
  type GitHubRepoItem,
  type VercelProjectItem,
} from "@/content/portfolio";
import { ScrollReveal } from "../motion/ScrollReveal";

interface GitHubApiRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  fork: boolean;
  private: boolean;
}

function VercelTriangle({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 3L22 20H2L12 3Z" fill="currentColor" />
    </svg>
  );
}

function getPreviewCandidates(
  project: VercelProjectItem,
  mode: "desktop" | "mobile" = "desktop"
): string[] {
  if (project.previewImage && mode === "desktop") {
    return [project.previewImage];
  }
  const encoded = encodeURIComponent(project.liveUrl);
  if (mode === "mobile") {
    return [
      `https://image.thum.io/get/width/420/crop/820/${project.liveUrl}`,
      `https://api.microlink.io/?url=${encoded}&screenshot=true&meta=false&embed=screenshot.url&viewport.width=390&viewport.height=844&viewport.isMobile=true`,
    ];
  }
  return [
    `https://image.thum.io/get/width/1280/crop/800/${project.liveUrl}`,
    `https://api.microlink.io/?url=${encoded}&screenshot=true&meta=false&embed=screenshot.url`,
  ];
}

export function ProjectsSection() {
  const [projects, setProjects] = useState<VercelProjectItem[]>(vercelProjectsData);
  const [showAllVercel, setShowAllVercel] = useState(false);
  const [githubRepos, setGithubRepos] = useState<GitHubRepoItem[]>(
    fallbackGithubReposData
  );
  const [showAllGithub, setShowAllGithub] = useState(false);
  const [fallbackStep, setFallbackStep] = useState<Record<string, number>>({});
  const [zoomedProject, setZoomedProject] = useState<VercelProjectItem | null>(
    null
  );
  const [zoomMode, setZoomMode] = useState<"desktop" | "mobile">("desktop");

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    async function loadVercelProjects() {
      try {
        const res = await fetch("/api/vercel-projects", {
          signal: controller.signal,
        });
        if (!res.ok) return;
        const data = (await res.json()) as { projects?: VercelProjectItem[] };
        if (active && Array.isArray(data.projects) && data.projects.length > 0) {
          setProjects(data.projects);
        }
      } catch {
        // Keep vercelProjectsData fallback if offline or aborted
      }
    }

    async function loadGithubRepos() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=30`,
          { signal: controller.signal }
        );
        if (!res.ok) return;
        const data = (await res.json()) as GitHubApiRepo[];
        if (!active || !Array.isArray(data)) return;

        const mapped: GitHubRepoItem[] = data
          .filter((repo) => !repo.private && !repo.fork)
          .map((repo) => ({
            id: String(repo.id),
            name: repo.name,
            description:
              repo.description?.trim() ||
              `Repositori publik ${repo.language ?? "web"} di GitHub ${githubUsername}.`,
            repoUrl: repo.html_url,
            language: repo.language,
          }));

        if (mapped.length > 0) {
          setGithubRepos(mapped);
        }
      } catch {
        // Keep fallbackGithubReposData if offline or rate-limited
      }
    }

    loadVercelProjects();
    loadGithubRepos();
    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  useEffect(() => {
    if (!zoomedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomedProject(null);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [zoomedProject]);

  const openZoom = (project: VercelProjectItem) => {
    setZoomMode("desktop");
    setZoomedProject(project);
  };

  return (
    <>
      <section
        id="proyek"
        aria-labelledby="projects-heading"
        className="border-b border-[var(--color-border)]"
      >
        <div className="mx-auto max-w-[var(--content-max)] px-5 sm:px-8 py-12 sm:py-16 space-y-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2
              id="projects-heading"
              className="font-display text-2xl sm:text-3xl uppercase tracking-wider text-[var(--color-text)]"
            >
              <span className="text-[var(--color-primary)] mr-2.5">03 /</span>
              Proyek Vercel
            </h2>
            <a
              href={vercelProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[var(--color-accent)] hover:text-[var(--color-primary)] transition-colors"
            >
              <VercelTriangle />
              <span>vercel.com/vinn-art</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {(showAllVercel ? projects : projects.slice(0, 4)).map((project, idx) => {
              const candidates = getPreviewCandidates(project, "desktop");
              const step = fallbackStep[project.id] ?? 0;
              const imgSrc = candidates[Math.min(step, candidates.length - 1)];

              return (
                <ScrollReveal
                  key={project.id}
                  direction="up"
                  delayMs={idx * 90}
                  className="border border-[var(--color-border)] bg-[var(--color-surface)] flex flex-col justify-between group"
                >
                  {/* Clickable Live Website Preview Image (opens Zoom Modal) */}
                  <button
                    type="button"
                    onClick={() => openZoom(project)}
                    aria-label={`Perbesar preview proyek ${project.name}`}
                    className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-bg)] cursor-zoom-in text-left"
                  >
                    <img
                      src={imgSrc}
                      alt={`Preview website ${project.name}`}
                      onError={() =>
                        setFallbackStep((prev) => {
                          const current = prev[project.id] ?? 0;
                          if (current < candidates.length - 1) {
                            return { ...prev, [project.id]: current + 1 };
                          }
                          return prev;
                        })
                      }
                      className="w-full h-full object-contain object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 bg-[var(--color-bg)]/90 border border-[var(--color-border)] text-[11px] uppercase tracking-wider text-[var(--color-text)] opacity-90 group-hover:opacity-100 group-hover:border-[var(--color-primary)] transition-all">
                      <Maximize2
                        className="w-3 h-3 text-[var(--color-accent)]"
                        aria-hidden="true"
                      />
                      <span>Perbesar</span>
                    </span>
                  </button>

                  {/* Project Info & Live Link */}
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[var(--color-accent)]">
                          <VercelTriangle className="w-3 h-3" />
                          <span>Vercel Deployment</span>
                        </span>
                        <span className="text-[11px] font-mono text-[var(--color-text-muted)] truncate">
                          {project.stack}
                        </span>
                      </div>
                      <h3 className="font-display text-xl uppercase tracking-wide text-[var(--color-text)] break-words">
                        {project.name}
                      </h3>
                      <p className="text-xs sm:text-sm leading-relaxed text-[var(--color-text-muted)]">
                        {project.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[var(--color-border)] flex items-center justify-between gap-3">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[var(--color-primary)] hover:underline"
                      >
                        <span>Kunjungi Website</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          {projects.length > 4 && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setShowAllVercel((prev) => !prev)}
                className="inline-flex items-center justify-center gap-2 min-h-[42px] px-6 border border-[var(--color-border)] bg-[var(--color-surface)] text-xs font-medium uppercase tracking-[0.16em] text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors cursor-pointer"
              >
                {showAllVercel
                  ? "Tampilkan Lebih Sedikit"
                  : `Lihat Proyek Lainnya (+${projects.length - 4})`}
              </button>
            </div>
          )}

          {/* Public GitHub Repositories (Title & Description only, no image preview) */}
          <div className="pt-6 border-t border-[var(--color-border)] space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div className="inline-flex items-center gap-2.5">
                <Github className="w-4 h-4 text-[var(--color-primary)]" aria-hidden="true" />
                <h3 className="font-display text-xl sm:text-2xl uppercase tracking-wider text-[var(--color-text)]">
                  Repositori Publik GitHub
                </h3>
              </div>
              <a
                href={`https://github.com/${githubUsername}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[var(--color-accent)] hover:text-[var(--color-primary)] transition-colors"
              >
                <span>github.com/{githubUsername}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="border-t border-[var(--color-border)] divide-y divide-[var(--color-border)]">
              {(showAllGithub ? githubRepos : githubRepos.slice(0, 10)).map((repo, idx) => (
                <ScrollReveal key={repo.id} direction="up" delayMs={idx * 70}>
                  <a
                    href={repo.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group hover:bg-[var(--color-surface)]/70 px-2 sm:px-3 transition-colors"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2.5">
                        <FolderGit2
                          className="w-4 h-4 text-[var(--color-accent)] shrink-0"
                          aria-hidden="true"
                        />
                        <h4 className="text-sm sm:text-base font-semibold text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors break-words">
                          {repo.name}
                        </h4>
                      </div>
                      <p className="text-xs sm:text-sm text-[var(--color-text-muted)] pl-6">
                        {repo.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 pl-6 sm:pl-0 shrink-0">
                      {repo.language && (
                        <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--color-accent)]">
                          {repo.language}
                        </span>
                      )}
                      <ArrowUpRight
                        className="w-4 h-4 text-[var(--color-text-muted)] group-hover:text-[var(--color-primary)] transition-colors"
                        aria-hidden="true"
                      />
                    </div>
                  </a>
                </ScrollReveal>
              ))}
            </div>

            {githubRepos.length > 10 && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => setShowAllGithub((prev) => !prev)}
                  className="inline-flex items-center justify-center gap-2 min-h-[42px] px-6 border border-[var(--color-border)] bg-[var(--color-surface)] text-xs font-medium uppercase tracking-[0.16em] text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors cursor-pointer"
                >
                  {showAllGithub
                    ? "Tampilkan Lebih Sedikit"
                    : `Lihat Repositori Lainnya (+${githubRepos.length - 10})`}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Zoom Lightbox Pop-Up Modal with Desktop & Mobile Screenshot Views */}
      {zoomedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Preview besar proyek ${zoomedProject.name}`}
          onClick={() => setZoomedProject(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
          >
            <div className="px-5 py-3.5 border-b border-[var(--color-border)] flex flex-wrap items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent)]">
                  Vercel Preview · {zoomedProject.stack}
                </p>
                <h3 className="font-display text-xl sm:text-2xl uppercase tracking-wide truncate">
                  {zoomedProject.name}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <div className="inline-flex border border-[var(--color-border)] bg-[var(--color-surface)] p-0.5">
                  <button
                    type="button"
                    onClick={() => setZoomMode("desktop")}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs uppercase tracking-wider cursor-pointer ${
                      zoomMode === "desktop"
                        ? "bg-[var(--color-primary)] text-[var(--color-primary-contrast)]"
                        : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                    }`}
                  >
                    <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Desktop</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoomMode("mobile")}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs uppercase tracking-wider cursor-pointer ${
                      zoomMode === "mobile"
                        ? "bg-[var(--color-primary)] text-[var(--color-primary-contrast)]"
                        : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Mobile</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setZoomedProject(null)}
                  aria-label="Tutup preview proyek"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] border border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-primary)] cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto bg-[var(--color-surface)] p-3 sm:p-5 flex items-center justify-center">
              {zoomedProject.previewImage && zoomMode === "desktop" ? (
                <img
                  src={zoomedProject.previewImage}
                  alt={`Preview ${zoomedProject.name}`}
                  className="w-full h-auto max-h-[65vh] object-contain border border-[var(--color-border)] bg-[var(--color-bg)]"
                />
              ) : (
                <iframe
                  src={zoomedProject.liveUrl}
                  title={`Live preview ${zoomMode} ${zoomedProject.name}`}
                  className={`border border-[var(--color-border)] bg-white transition-all duration-300 ${
                    zoomMode === "mobile"
                      ? "w-[390px] max-w-full h-[65vh]"
                      : "w-full h-[65vh]"
                  }`}
                />
              )}
            </div>

            <div className="px-5 py-4 border-t border-[var(--color-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-[var(--color-text-muted)]">
                {zoomedProject.description}
              </p>
              <a
                href={zoomedProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[40px] px-5 bg-[var(--color-primary)] text-[var(--color-primary-contrast)] text-xs font-medium uppercase tracking-wider hover:opacity-90 transition-opacity shrink-0"
              >
                <span>Buka Website</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
