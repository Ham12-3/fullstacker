"use client";

import { useState } from "react";

interface PreviewPanelProps {
  projectName: string;
  htmlContent?: string;
  isGenerating?: boolean;
}

export function PreviewPanel({ projectName, htmlContent, isGenerating }: PreviewPanelProps) {
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");

  return (
    <div className="flex flex-1 flex-col bg-[#f1f5f9]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#e2e8f0] bg-white px-4 py-2">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded bg-[#2563eb]">
            <svg className="h-3 w-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span className="text-sm font-medium text-[#1e293b]">{projectName}</span>
        </div>

        {/* Device toggle */}
        <div className="flex items-center gap-1 rounded-lg bg-[#f1f5f9] p-1">
          <button
            onClick={() => setDevice("desktop")}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
              device === "desktop"
                ? "bg-white text-[#1e293b] shadow-sm"
                : "text-[#64748b] hover:text-[#1e293b]"
            }`}
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </button>
          <button
            onClick={() => setDevice("mobile")}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
              device === "mobile"
                ? "bg-white text-[#1e293b] shadow-sm"
                : "text-[#64748b] hover:text-[#1e293b]"
            }`}
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Preview Area */}
      <div className="flex flex-1 items-center justify-center overflow-auto p-6">
        <div
          className={`h-full overflow-hidden rounded-lg bg-white shadow-xl transition-all ${
            device === "mobile" ? "w-[375px]" : "w-full max-w-4xl"
          }`}
        >
          {/* Generated Website Preview via iframe */}
          {htmlContent ? (
            <iframe
              srcDoc={htmlContent}
              className="h-full w-full border-0"
              title="Preview"
              sandbox="allow-scripts"
            />
          ) : (
            /* Empty State */
            <div className="flex h-full flex-col items-center justify-center p-8 text-center">
              {isGenerating ? (
                <>
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#eff6ff]">
                    <svg className="h-8 w-8 animate-spin text-[#2563eb]" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-[#1e293b]">Generating your website...</h3>
                  <p className="mt-2 max-w-sm text-sm text-[#64748b]">
                    AI is creating your website based on your description. This may take a few moments.
                  </p>
                </>
              ) : (
                <>
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f1f5f9]">
                    <svg className="h-8 w-8 text-[#94a3b8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-[#1e293b]">No preview yet</h3>
                  <p className="mt-2 max-w-sm text-sm text-[#64748b]">
                    Use the chat to describe changes you want to make, and your website preview will appear here.
                  </p>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
