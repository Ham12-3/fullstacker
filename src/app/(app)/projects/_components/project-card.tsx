import Link from "next/link";
import type { ReactNode } from "react";

// Project icons based on type/name
const projectIcons: Record<string, ReactNode> = {
  landing: (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="2" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
      <rect x="6" y="6" width="12" height="3" rx="1" fill="#2563eb" />
      <rect x="6" y="11" width="8" height="2" rx="0.5" fill="#93c5fd" />
      <rect x="6" y="15" width="5" height="2" rx="0.5" fill="#93c5fd" />
    </svg>
  ),
  ecommerce: (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none">
      <path
        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
        stroke="#2563eb"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  ),
  funnel: (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none">
      <path d="M3 4h18v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V21l-4-3v-3.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
    </svg>
  ),
  launch: (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none">
      <path
        d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.63 8.41m6.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"
        stroke="#2563eb"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  blog: (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="2" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
      <rect x="6" y="6" width="5" height="5" rx="1" fill="#2563eb" />
      <rect x="13" y="6" width="5" height="2" rx="0.5" fill="#93c5fd" />
      <rect x="13" y="10" width="5" height="1" rx="0.5" fill="#93c5fd" />
      <rect x="6" y="14" width="12" height="1" rx="0.5" fill="#93c5fd" />
      <rect x="6" y="17" width="8" height="1" rx="0.5" fill="#93c5fd" />
    </svg>
  ),
  portal: (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="8" r="4" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
      <path d="M4 20c0-4 4-6 8-6s8 2 8 6" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  default: (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="2" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
      <rect x="6" y="6" width="12" height="3" rx="1" fill="#2563eb" />
      <rect x="6" y="11" width="8" height="2" rx="0.5" fill="#93c5fd" />
      <rect x="6" y="15" width="5" height="2" rx="0.5" fill="#93c5fd" />
    </svg>
  ),
};

function getProjectIcon(name: string): ReactNode {
  const lowerName = name.toLowerCase();
  if (lowerName.includes("landing")) return projectIcons.landing;
  if (lowerName.includes("ecommerce") || lowerName.includes("e-commerce") || lowerName.includes("store"))
    return projectIcons.ecommerce;
  if (lowerName.includes("funnel") || lowerName.includes("sales")) return projectIcons.funnel;
  if (lowerName.includes("launch") || lowerName.includes("product")) return projectIcons.launch;
  if (lowerName.includes("blog") || lowerName.includes("redesign")) return projectIcons.blog;
  if (lowerName.includes("portal") || lowerName.includes("client")) return projectIcons.portal;
  return projectIcons.default;
}

interface Project {
  id: string;
  name: string;
  description: string;
  tags: string[];
  folder?: string;
  isFavourite: boolean;
  isArchived: boolean;
  updatedAt: string;
  status?: "published" | "draft";
}

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const timeAgo = getTimeAgo(project.updatedAt);

  return (
    <div className="group rounded-xl border border-[#e2e8f0] bg-white p-4 transition-all hover:border-[#cbd5e1] hover:shadow-sm">
      <div className="flex items-start gap-3">
        {/* Icon */}
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eff6ff]">
          {getProjectIcon(project.name)}
        </div>

        {/* Content */}
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold text-[#1e293b]">{project.name}</h3>
          <p className="mt-0.5 text-xs text-[#64748b]">Updated {timeAgo}</p>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-4 flex items-center justify-between">
        <Link
          href={`/projects/${project.id}/workspace`}
          className="text-xs font-medium text-[#2563eb] hover:underline"
        >
          Preview
        </Link>
        {project.status === "published" || project.name.includes("Store") || project.name.includes("Portal") ? (
          <span className="rounded-full bg-[#dcfce7] px-2 py-0.5 text-xs font-medium text-[#16a34a]">
            Published
          </span>
        ) : null}
      </div>
    </div>
  );
}

function getTimeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "today";
  if (diffDays === 1) return "1 day ago";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  return `${Math.floor(diffDays / 30)} months ago`;
}
