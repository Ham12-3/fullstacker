"use client";

import Link from "next/link";
import { useState } from "react";

interface Version {
  id: string;
  number: string;
  description: string;
  author: string;
  authorAvatar?: string;
  createdAt: string;
  timeAgo: string;
  filesChanged: { name: string; changes: number }[];
  buildStatus: "success" | "failed" | "pending";
}

const mockVersions: Version[] = [
  {
    id: "v12",
    number: "v12",
    description: "added pricing section",
    author: "Wim Clark",
    createdAt: "2024-12-18T10:00:00Z",
    timeAgo: "16 minutes ago",
    filesChanged: [
      { name: "index.html", changes: 1 },
      { name: "custom.css", changes: 2 },
      { name: "script.js", changes: 1 },
    ],
    buildStatus: "success",
  },
  {
    id: "v11",
    number: "v11",
    description: "Updated hero copy",
    author: "Wim Clark",
    createdAt: "2024-12-18T09:00:00Z",
    timeAgo: "1 hour ago",
    filesChanged: [
      { name: "index.html", changes: 3 },
      { name: "styles.css", changes: 1 },
    ],
    buildStatus: "success",
  },
  {
    id: "v10",
    number: "v10",
    description: "Fixed build errors",
    author: "Wim Clark",
    createdAt: "2024-12-18T08:00:00Z",
    timeAgo: "2 hours ago",
    filesChanged: [
      { name: "script.js", changes: 5 },
    ],
    buildStatus: "success",
  },
];

export default function VersionHistoryPage() {
  const [selectedVersion, setSelectedVersion] = useState<Version>(mockVersions[0]);

  return (
    <div className="flex h-[calc(100vh-56px)]">
      {/* Left Panel - Version List */}
      <aside className="w-64 shrink-0 border-r border-[#e2e8f0] bg-white">
        <div className="flex items-center gap-3 border-b border-[#e2e8f0] px-4 py-3">
          <Link
            href="/projects"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#64748b] hover:bg-[#f1f5f9] hover:text-[#1e293b]"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <h1 className="font-semibold text-[#1e293b]">Version history</h1>
        </div>

        <div className="p-2">
          {mockVersions.map((version) => (
            <button
              key={version.id}
              onClick={() => setSelectedVersion(version)}
              className={`w-full rounded-lg p-3 text-left transition-colors ${
                selectedVersion.id === version.id
                  ? "bg-[#eff6ff] border border-[#2563eb]"
                  : "hover:bg-[#f1f5f9] border border-transparent"
              }`}
            >
              <div className="flex items-center gap-2">
                <span
                  className={`text-sm font-semibold ${
                    selectedVersion.id === version.id ? "text-[#2563eb]" : "text-[#1e293b]"
                  }`}
                >
                  {version.number}
                </span>
                <span className="text-sm text-[#64748b]">{version.description}</span>
              </div>
              <div className="mt-1 text-xs text-[#94a3b8]">{version.timeAgo}</div>
            </button>
          ))}
        </div>
      </aside>

      {/* Center Panel - Compare View */}
      <div className="flex-1 overflow-auto bg-[#f8fafc] p-6">
        <h2 className="text-lg font-semibold text-[#1e293b]">Version history and compare view</h2>

        {/* Before / After Labels */}
        <div className="mt-6 grid grid-cols-2 gap-6">
          <div>
            <div className="mb-3 text-sm font-medium text-[#64748b]">Before</div>
            <div className="overflow-hidden rounded-xl border border-[#e2e8f0] bg-white shadow-sm">
              {/* Mock Preview - Before */}
              <div className="bg-[#f8fafc] p-4">
                <div className="mx-auto w-48 overflow-hidden rounded-lg border border-[#e2e8f0] bg-white shadow-lg">
                  {/* Mini website preview */}
                  <div className="border-b border-[#e2e8f0] px-3 py-2">
                    <div className="flex items-center gap-1">
                      <div className="h-3 w-3 rounded bg-[#2563eb]"></div>
                      <span className="text-[8px] font-semibold">FinPay</span>
                    </div>
                  </div>
                  <div className="p-3">
                    <div className="text-center">
                      <div className="text-[8px] font-bold text-[#1e293b]">Simplify Your Finances</div>
                      <div className="text-[8px] text-[#2563eb]">with FinPay</div>
                    </div>
                    <div className="mt-2 flex justify-center gap-1">
                      <div className="h-4 w-8 rounded bg-[#2563eb]"></div>
                      <div className="h-4 w-8 rounded border border-[#e2e8f0]"></div>
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-1">
                      <div className="h-8 rounded bg-[#f1f5f9]"></div>
                      <div className="h-8 rounded bg-[#f1f5f9]"></div>
                      <div className="h-8 rounded bg-[#f1f5f9]"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="mb-3 text-sm font-medium text-[#64748b]">After</div>
            <div className="overflow-hidden rounded-xl border border-[#e2e8f0] bg-white shadow-sm">
              {/* Mock Preview - After */}
              <div className="bg-[#f8fafc] p-4">
                <div className="mx-auto w-48 overflow-hidden rounded-lg border border-[#e2e8f0] bg-white shadow-lg">
                  {/* Mini website preview */}
                  <div className="border-b border-[#e2e8f0] px-3 py-2">
                    <div className="flex items-center gap-1">
                      <div className="h-3 w-3 rounded bg-[#2563eb]"></div>
                      <span className="text-[8px] font-semibold">FinPay</span>
                    </div>
                  </div>
                  <div className="p-3">
                    <div className="text-center">
                      <div className="text-[8px] font-bold text-[#1e293b]">Simplify Your Finances</div>
                      <div className="text-[8px] text-[#2563eb]">with FinPay</div>
                    </div>
                    <div className="mt-2 flex justify-center gap-1">
                      <div className="h-4 w-8 rounded bg-[#2563eb]"></div>
                      <div className="h-4 w-8 rounded border border-[#e2e8f0]"></div>
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-1">
                      <div className="h-8 rounded bg-[#f1f5f9]"></div>
                      <div className="h-8 rounded bg-[#f1f5f9]"></div>
                      <div className="h-8 rounded bg-[#f1f5f9]"></div>
                    </div>
                    {/* New pricing section indicator */}
                    <div className="mt-2 text-center text-[6px] font-medium text-[#1e293b]">Pricing Plans</div>
                    <div className="mt-1 grid grid-cols-3 gap-1">
                      <div className="rounded border border-[#e2e8f0] p-1 text-center">
                        <div className="text-[5px] text-[#64748b]">Starter</div>
                        <div className="text-[6px] font-bold">$9</div>
                      </div>
                      <div className="rounded border-2 border-[#2563eb] bg-[#eff6ff] p-1 text-center">
                        <div className="text-[5px] text-[#2563eb]">Standard</div>
                        <div className="text-[6px] font-bold">$19</div>
                      </div>
                      <div className="rounded border border-[#e2e8f0] p-1 text-center">
                        <div className="text-[5px] text-[#64748b]">Pro</div>
                        <div className="text-[6px] font-bold">$39</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Files Changed */}
        <div className="mt-6 rounded-xl border border-[#e2e8f0] bg-white p-4">
          <div className="text-sm font-medium text-[#1e293b]">
            {selectedVersion.filesChanged.length} files changed
          </div>
          <div className="mt-3 space-y-2">
            {selectedVersion.filesChanged.map((file) => (
              <div key={file.name} className="flex items-center justify-between rounded-lg bg-[#f8fafc] px-3 py-2">
                <div className="flex items-center gap-2">
                  <svg className="h-4 w-4 text-[#64748b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span className="text-sm text-[#1e293b]">{file.name}</span>
                </div>
                <span className="text-xs text-[#64748b]">+{file.changes}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel - Version Details */}
      <aside className="w-72 shrink-0 border-l border-[#e2e8f0] bg-white p-5">
        <h2 className="text-xl font-bold text-[#1e293b]">{selectedVersion.number}</h2>

        {/* Author */}
        <div className="mt-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2563eb] text-sm font-medium text-white">
            {selectedVersion.author.split(" ").map(n => n[0]).join("")}
          </div>
          <div>
            <div className="text-sm font-medium text-[#1e293b]">{selectedVersion.author}</div>
            <div className="text-xs text-[#64748b]">{selectedVersion.timeAgo}</div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 space-y-3">
          <button className="w-full rounded-lg bg-[#2563eb] py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1d4ed8]">
            Restore this version
          </button>
          <button className="w-full text-sm font-medium text-[#2563eb] hover:underline">
            Create release note
          </button>
        </div>

        {/* Build Status */}
        <div className="mt-6">
          <div className="flex items-center gap-2">
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#dcfce7]">
              <svg className="h-3 w-3 text-[#16a34a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-sm font-medium text-[#1e293b]">Build status</span>
          </div>
        </div>

        {/* Activity */}
        <div className="mt-6">
          <div className="space-y-3">
            {selectedVersion.filesChanged.map((file, i) => (
              <div key={file.name} className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e2e8f0] text-xs font-medium text-[#64748b]">
                  {selectedVersion.author.split(" ").map(n => n[0]).join("")}
                </div>
                <div className="flex-1">
                  <div className="text-sm text-[#1e293b]">{file.name}</div>
                  <div className="text-xs text-[#64748b]">{selectedVersion.timeAgo}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
