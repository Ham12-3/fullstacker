"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ProjectCard } from "./_components/project-card";
import { UsageSidebar } from "./_components/usage-sidebar";

type Project = {
  id: string;
  name: string;
  description: string;
  tags: string[];
  folder?: string;
  isFavourite: boolean;
  isArchived: boolean;
  updatedAt: string;
  status?: "published" | "draft";
};

type Tab = "all" | "favourites" | "archived";

export default function ProjectsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("all");
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  const filtered = useMemo(() => {
    switch (activeTab) {
      case "favourites":
        return projects.filter((p) => p.isFavourite && !p.isArchived);
      case "archived":
        return projects.filter((p) => p.isArchived);
      default:
        return projects.filter((p) => !p.isArchived);
    }
  }, [projects, activeTab]);

  useEffect(() => {
    let alive = true;
    fetch("/api/projects")
      .then((r) => r.json())
      .then((json: { projects?: Project[] }) => {
        if (!alive) return;
        setProjects(json.projects ?? []);
      })
      .finally(() => {
        if (!alive) return;
        setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  const tabs: { key: Tab; label: string }[] = [
    { key: "all", label: "All" },
    { key: "favourites", label: "Favourites" },
    { key: "archived", label: "Archived" },
  ];

  // Usage data (mock)
  const usageData = {
    tokens: { used: 12000, total: 25000 },
    buildMinutes: { used: 8, total: 100 },
    teamMembers: [
      { name: "Wim Clark" },
      { name: "Sarah Chen" },
      { name: "Alex Kim" },
      { name: "Jordan Lee" },
    ],
  };

  return (
    <div className="flex h-full">
      {/* Main content */}
      <div className="flex-1 p-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-[#1e293b]">Projects</h1>
          <Link
            href="/projects/new"
            className="inline-flex h-9 items-center rounded-lg bg-[#2563eb] px-4 text-sm font-medium text-white transition-colors hover:bg-[#1d4ed8]"
          >
            New project
          </Link>
        </div>

        {/* Tabs */}
        <div className="mt-6 flex gap-1 border-b border-[#e2e8f0]">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === tab.key
                  ? "text-[#2563eb]"
                  : "text-[#64748b] hover:text-[#1e293b]"
              }`}
            >
              {tab.label}
              {activeTab === tab.key && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#2563eb]" />
              )}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-28 animate-pulse rounded-xl bg-[#e2e8f0]" />
            ))}
          </div>
        ) : filtered.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-xl border border-[#e2e8f0] bg-white p-12 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#eff6ff]">
              <svg className="h-8 w-8 text-[#2563eb]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <h3 className="mt-4 text-lg font-semibold text-[#1e293b]">
              {activeTab === "favourites"
                ? "No favourite projects"
                : activeTab === "archived"
                  ? "No archived projects"
                  : "Create your first project"}
            </h3>
            <p className="mt-2 text-sm text-[#64748b]">
              {activeTab === "favourites"
                ? "Mark projects as favourites to see them here."
                : activeTab === "archived"
                  ? "Archived projects will appear here."
                  : "Describe the website you want and AI will build it for you."}
            </p>
            {activeTab === "all" && (
              <Link
                href="/projects/new"
                className="mt-6 inline-flex h-10 items-center rounded-lg bg-[#2563eb] px-6 text-sm font-medium text-white transition-colors hover:bg-[#1d4ed8]"
              >
                New project
              </Link>
            )}
          </div>
        )}
      </div>

      {/* Usage Sidebar */}
      <UsageSidebar
        tokens={usageData.tokens}
        buildMinutes={usageData.buildMinutes}
        teamMembers={usageData.teamMembers}
      />
    </div>
  );
}
