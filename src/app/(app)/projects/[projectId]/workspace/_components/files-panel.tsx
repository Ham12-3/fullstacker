"use client";

import { useState, useMemo } from "react";

type Tab = "files" | "versions" | "logs" | "assets";

interface FileNode {
  name: string;
  type: "file" | "folder";
  children?: FileNode[];
  content?: string;
}

interface ProjectVersion {
  id: string;
  projectId: string;
  number: number;
  files: Record<string, string>;
  prompt: string;
  summary: string;
  createdAt: string;
}

interface FilesPanelProps {
  files?: Record<string, string>;
  versions?: ProjectVersion[];
}

export function FilesPanel({ files = {}, versions = [] }: FilesPanelProps) {
  const [activeTab, setActiveTab] = useState<Tab>("files");
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set());

  // Convert files record to file nodes
  const fileNodes = useMemo<FileNode[]>(() => {
    const nodes: FileNode[] = [];
    for (const [name, content] of Object.entries(files)) {
      nodes.push({ name, type: "file", content });
    }
    // Add placeholder if no files
    if (nodes.length === 0) {
      nodes.push({
        name: "index.html",
        type: "file",
        content: "<!-- No generated content yet -->",
      });
    }
    return nodes;
  }, [files]);

  const [selectedFile, setSelectedFile] = useState<FileNode | null>(fileNodes[0] ?? null);

  const tabs: { key: Tab; label: string }[] = [
    { key: "files", label: "Files" },
    { key: "versions", label: "Versions" },
    { key: "logs", label: "Logs" },
    { key: "assets", label: "Assets" },
  ];

  const toggleFolder = (name: string) => {
    setExpandedFolders((prev) => {
      const next = new Set(prev);
      if (next.has(name)) {
        next.delete(name);
      } else {
        next.add(name);
      }
      return next;
    });
  };

  const renderFileTree = (nodes: FileNode[], depth = 0) => {
    return nodes.map((node) => (
      <div key={node.name}>
        <button
          onClick={() => {
            if (node.type === "folder") {
              toggleFolder(node.name);
            } else {
              setSelectedFile(node);
            }
          }}
          className={`flex w-full items-center gap-2 rounded px-2 py-1 text-left text-sm transition-colors hover:bg-[#f1f5f9] ${
            selectedFile?.name === node.name ? "bg-[#eff6ff] text-[#2563eb]" : "text-[#64748b]"
          }`}
          style={{ paddingLeft: `${depth * 12 + 8}px` }}
        >
          {node.type === "folder" ? (
            <>
              <svg
                className={`h-3 w-3 transition-transform ${expandedFolders.has(node.name) ? "rotate-90" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <svg className="h-4 w-4 text-[#f59e0b]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
              </svg>
            </>
          ) : (
            <>
              <span className="w-3" />
              <svg className="h-4 w-4 text-[#64748b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </>
          )}
          <span className="truncate">{node.name}</span>
        </button>
        {node.type === "folder" && node.children && expandedFolders.has(node.name) && (
          <div>{renderFileTree(node.children, depth + 1)}</div>
        )}
      </div>
    ));
  };

  return (
    <aside className="flex w-80 flex-col border-l border-[#e2e8f0] bg-white">
      {/* Tabs */}
      <div className="flex border-b border-[#e2e8f0]">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex-1 px-3 py-2.5 text-xs font-medium transition-colors ${
              activeTab === tab.key
                ? "border-b-2 border-[#2563eb] text-[#2563eb]"
                : "text-[#64748b] hover:text-[#1e293b]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {activeTab === "files" && (
          <>
            {/* File Tree */}
            <div className="flex-1 overflow-y-auto p-2">{renderFileTree(fileNodes)}</div>

            {/* Code Preview */}
            {selectedFile?.content && (
              <div className="border-t border-[#e2e8f0]">
                <div className="flex items-center justify-between bg-[#1e293b] px-3 py-2">
                  <span className="text-xs text-[#94a3b8]">{selectedFile.name}</span>
                  <button className="text-xs text-[#94a3b8] hover:text-white">Copy</button>
                </div>
                <pre className="h-48 overflow-auto bg-[#0f172a] p-3 text-xs text-[#e2e8f0]">
                  <code>{selectedFile.content}</code>
                </pre>
              </div>
            )}
          </>
        )}

        {activeTab === "versions" && (
          <div className="p-4">
            <div className="space-y-3">
              {versions.length > 0 ? (
                versions.map((v) => (
                  <div key={v.id} className="rounded-lg border border-[#e2e8f0] p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-[#2563eb]">v{v.number}</span>
                      <span className="text-xs text-[#64748b]">
                        {new Date(v.createdAt).toLocaleString()}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#1e293b]">{v.summary}</p>
                    <p className="mt-1 truncate text-xs text-[#64748b]">{v.prompt}</p>
                  </div>
                ))
              ) : (
                <div className="py-8 text-center text-sm text-[#64748b]">
                  No versions yet
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "logs" && (
          <div className="p-4">
            <div className="rounded-lg bg-[#0f172a] p-3">
              <pre className="text-xs text-[#4ade80]">
{`[12:34:56] Building project...
[12:34:57] Compiling HTML...
[12:34:58] Compiling CSS...
[12:34:59] Build complete!
[12:35:00] Preview ready at /preview/abc123`}
              </pre>
            </div>
          </div>
        )}

        {activeTab === "assets" && (
          <div className="p-4">
            <div className="grid grid-cols-2 gap-3">
              {["logo.svg", "hero.png", "icon.svg", "bg.jpg"].map((asset) => (
                <div key={asset} className="rounded-lg border border-[#e2e8f0] p-3 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-[#f1f5f9]">
                    <svg className="h-6 w-6 text-[#64748b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="mt-2 truncate text-xs text-[#64748b]">{asset}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
