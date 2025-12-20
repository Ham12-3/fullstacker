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
        // Add some demo projects if none exist
        const existingProjects = json.projects ?? [];
        if (existingProjects.length === 0) {
          setProjects(demoProjects);
        } else {
          setProjects(existingProjects);
        }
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
          <div className="mt-6 rounded-xl border border-[#e2e8f0] bg-white p-8 text-center">
            <p className="text-sm text-[#64748b]">
              {activeTab === "favourites"
                ? "No favourite projects yet."
                : activeTab === "archived"
                  ? "No archived projects."
                  : "No projects yet. Create your first project to get started."}
            </p>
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

// Demo projects for display
const demoProjects: Project[] = [
  {
    id: "1",
    name: "Landing Page Revamp",
    description: "Updated design for the main landing page",
    tags: ["marketing", "redesign"],
    isFavourite: true,
    isArchived: false,
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    status: "draft",
  },
  {
    id: "2",
    name: "E-commerce Store",
    description: "Full online store with checkout",
    tags: ["ecommerce", "payments"],
    isFavourite: false,
    isArchived: false,
    updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    status: "published",
  },
  {
    id: "3",
    name: "Sales Funnels",
    description: "Lead generation funnels",
    tags: ["marketing", "leads"],
    isFavourite: false,
    isArchived: false,
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    status: "draft",
  },
  {
    id: "4",
    name: "Product Launch",
    description: "New product announcement page",
    tags: ["product", "launch"],
    isFavourite: false,
    isArchived: false,
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    status: "draft",
  },
  {
    id: "5",
    name: "Blog Redesign",
    description: "Modern blog layout update",
    tags: ["blog", "content"],
    isFavourite: false,
    isArchived: false,
    updatedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    status: "draft",
  },
  {
    id: "6",
    name: "Client Portal",
    description: "Customer dashboard and portal",
    tags: ["portal", "dashboard"],
    isFavourite: false,
    isArchived: false,
    updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    status: "published",
  },
];
