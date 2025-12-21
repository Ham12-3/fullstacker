"use client";

import Link from "next/link";
import { useState } from "react";
import { ChatPanel } from "./chat-panel";
import { PreviewPanel } from "./preview-panel";
import { FilesPanel } from "./files-panel";

interface Project {
  id: string;
  name: string;
  description: string;
  brandSettings?: {
    accentColor: string;
    font: string;
    tone: "professional" | "friendly" | "bold";
    includeContactForm?: boolean;
  };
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

interface WorkspaceClientProps {
  project: Project;
  latestVersion: ProjectVersion | null;
  versions: ProjectVersion[];
}

export function WorkspaceClient({ project, latestVersion, versions }: WorkspaceClientProps) {
  const [currentFiles, setCurrentFiles] = useState<Record<string, string>>(
    latestVersion?.files ?? {}
  );
  const [isGenerating, setIsGenerating] = useState(false);

  // Handle iterative changes from chat
  const handleGenerateChanges = async (changeRequest: string) => {
    if (!currentFiles["index.html"]) return;

    setIsGenerating(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          mode: "change",
          currentCode: currentFiles["index.html"],
          changeRequest,
          brandSettings: project.brandSettings,
          projectId: project.id, // Pass projectId for S3 upload
        }),
      });

      const json = await res.json();
      if (json.files) {
        setCurrentFiles(json.files);
      }
    } catch (error) {
      console.error("Failed to generate changes:", error);
    } finally {
      setIsGenerating(false);
    }
  };
  return (
    <div className="flex h-[calc(100vh-56px)] flex-col">
      {/* Workspace Header */}
      <header className="flex items-center justify-between border-b border-[#e2e8f0] bg-white px-4 py-2">
        <div className="flex items-center gap-3">
          {/* Back button */}
          <Link
            href="/projects"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#64748b] hover:bg-[#f1f5f9] hover:text-[#1e293b]"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          {/* Project name */}
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-[#2563eb]">
              <svg className="h-3 w-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="font-medium text-[#1e293b]">{project.name}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Share preview */}
          <button className="flex items-center gap-2 rounded-lg border border-[#e2e8f0] px-3 py-1.5 text-sm font-medium text-[#64748b] transition-colors hover:border-[#cbd5e1] hover:text-[#1e293b]">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
            Share preview
          </button>

          {/* Publish button */}
          <Link
            href={`/projects/${project.id}/publish`}
            className="rounded-lg bg-[#2563eb] px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-[#1d4ed8]"
          >
            Publish
          </Link>
        </div>
      </header>

      {/* Main workspace area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left - Chat Panel */}
        <ChatPanel
          projectName={project.name}
          initialPrompt={project.description}
          onGenerateChanges={handleGenerateChanges}
          isGenerating={isGenerating}
        />

        {/* Center - Preview Panel */}
        <PreviewPanel
          projectName={project.name}
          htmlContent={currentFiles["index.html"]}
          isGenerating={isGenerating}
        />

        {/* Right - Files Panel */}
        <FilesPanel files={currentFiles} versions={versions} />
      </div>
    </div>
  );
}
