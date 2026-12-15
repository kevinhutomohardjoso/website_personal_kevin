import { NextResponse } from "next/server";
import { vercelProjectsData, type VercelProjectItem } from "@/content/portfolio";

export const revalidate = 300;

interface VercelApiProject {
  id: string;
  name: string;
  framework?: string | null;
  updatedAt?: number;
  targets?: {
    production?: {
      alias?: string[];
      url?: string;
    };
  };
  latestDeployments?: Array<{
    alias?: string[];
    url?: string;
    readyState?: string;
  }>;
}

function formatProjectName(rawName: string): string {
  return rawName
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function resolveLiveUrl(project: VercelApiProject): string | null {
  const prodAlias = project.targets?.production?.alias?.[0];
  if (prodAlias) {
    return prodAlias.startsWith("http") ? prodAlias : `https://${prodAlias}`;
  }

  const prodUrl = project.targets?.production?.url;
  if (prodUrl) {
    return prodUrl.startsWith("http") ? prodUrl : `https://${prodUrl}`;
  }

  const latestAlias = project.latestDeployments?.[0]?.alias?.[0];
  if (latestAlias) {
    return latestAlias.startsWith("http") ? latestAlias : `https://${latestAlias}`;
  }

  const latestUrl = project.latestDeployments?.[0]?.url;
  if (latestUrl) {
    return latestUrl.startsWith("http") ? latestUrl : `https://${latestUrl}`;
  }

  return null;
}

export async function GET() {
  const token = (
    process.env.PORTFOLIO_VERCEL_TOKEN ?? process.env.VERCEL_TOKEN
  )?.trim();
  const teamId = (
    process.env.PORTFOLIO_VERCEL_TEAM_ID ?? process.env.VERCEL_TEAM_ID
  )?.trim();

  if (!token) {
    return NextResponse.json({
      projects: vercelProjectsData,
      source: "fallback",
    });
  }

  try {
    const endpoint = new URL("https://api.vercel.com/v9/projects");
    endpoint.searchParams.set("limit", "50");
    if (teamId) {
      endpoint.searchParams.set("teamId", teamId);
    }

    const res = await fetch(endpoint.toString(), {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      return NextResponse.json({
        projects: vercelProjectsData,
        source: "fallback",
      });
    }

    const payload = (await res.json()) as { projects?: VercelApiProject[] };
    const apiProjects = payload.projects ?? [];

    const mapped: VercelProjectItem[] = [...apiProjects]
      .sort((a, b) => (b.updatedAt ?? 0) - (a.updatedAt ?? 0))
      .map((p) => {
        const liveUrl = resolveLiveUrl(p);
        if (!liveUrl) return null;

        const frameworkLabel = p.framework
          ? `${p.framework.toUpperCase()} · Vercel`
          : "Web · Vercel";

        const isSelfPortfolio = p.name.toLowerCase() === "website-personal-kevin";

        return {
          id: p.id,
          name: formatProjectName(p.name),
          description: isSelfPortfolio
            ? "Website portofolio pribadi Kevin Hutomo Hardjoso berbasis Next.js, TypeScript, dan Tailwind CSS."
            : `Aplikasi web yang dideploy dan dihosting secara otomatis melalui Vercel (${liveUrl.replace("https://", "")}).`,
          liveUrl,
          stack: frameworkLabel,
          ...(isSelfPortfolio ? { previewImage: "/images/portfolio-preview.png" } : {}),
        };
      })
      .filter((item): item is VercelProjectItem => item !== null)
      .slice(0, 30);

    return NextResponse.json({
      projects: mapped.length > 0 ? mapped : vercelProjectsData,
      source: mapped.length > 0 ? "vercel" : "fallback",
    });
  } catch {
    return NextResponse.json({
      projects: vercelProjectsData,
      source: "fallback",
    });
  }
}
