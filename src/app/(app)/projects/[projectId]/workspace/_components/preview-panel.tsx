"use client";

import { useState } from "react";

interface PreviewPanelProps {
  projectName: string;
  htmlContent?: string;
}

export function PreviewPanel({ projectName, htmlContent }: PreviewPanelProps) {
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
            /* Fallback Mock Website Preview */
            <div className="h-full overflow-y-auto">
            {/* Nav */}
            <nav className="flex items-center justify-between border-b border-[#e2e8f0] px-6 py-4">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563eb]">
                  <span className="text-sm font-bold text-white">F</span>
                </div>
                <span className="font-semibold text-[#1e293b]">FinPay</span>
              </div>
              <div className="flex items-center gap-6">
                <span className="text-sm text-[#64748b]">Features</span>
                <span className="text-sm text-[#64748b]">Pricing</span>
                <span className="text-sm text-[#64748b]">About</span>
                <button className="rounded-lg bg-[#2563eb] px-4 py-2 text-sm font-medium text-white">
                  Get Started
                </button>
              </div>
            </nav>

            {/* Hero */}
            <section className="px-6 py-16 text-center">
              <h1 className="text-4xl font-bold text-[#1e293b]">
                Simplify Your Finances
                <br />
                <span className="text-[#2563eb]">with FinPay</span>
              </h1>
              <p className="mx-auto mt-4 max-w-lg text-[#64748b]">
                Track your spending, manage budgets, and achieve your financial goals with our intuitive platform.
              </p>
              <div className="mt-8 flex justify-center gap-4">
                <button className="rounded-lg bg-[#2563eb] px-6 py-3 font-medium text-white">
                  Start Free Trial
                </button>
                <button className="rounded-lg border border-[#e2e8f0] px-6 py-3 font-medium text-[#1e293b]">
                  Watch Demo
                </button>
              </div>
            </section>

            {/* Features */}
            <section className="bg-[#f8fafc] px-6 py-12">
              <div className="grid grid-cols-3 gap-6">
                <div className="rounded-xl bg-white p-6 shadow-sm">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#dbeafe]">
                    <svg className="h-5 w-5 text-[#2563eb]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="mt-4 font-semibold text-[#1e293b]">Secure & Fast</h3>
                  <p className="mt-2 text-sm text-[#64748b]">Bank-level encryption</p>
                </div>
                <div className="rounded-xl bg-white p-6 shadow-sm">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#dbeafe]">
                    <svg className="h-5 w-5 text-[#2563eb]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <h3 className="mt-4 font-semibold text-[#1e293b]">Smart Analytics</h3>
                  <p className="mt-2 text-sm text-[#64748b]">Real-time insights</p>
                </div>
                <div className="rounded-xl bg-white p-6 shadow-sm">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#dbeafe]">
                    <svg className="h-5 w-5 text-[#2563eb]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <h3 className="mt-4 font-semibold text-[#1e293b]">Flexible Payments</h3>
                  <p className="mt-2 text-sm text-[#64748b]">Multiple options</p>
                </div>
              </div>
            </section>

            {/* Pricing */}
            <section className="px-6 py-12">
              <h2 className="text-center text-2xl font-bold text-[#1e293b]">Pricing Plans</h2>
              <div className="mt-8 grid grid-cols-3 gap-6">
                <div className="rounded-xl border border-[#e2e8f0] p-6">
                  <div className="text-sm font-medium text-[#64748b]">Starter</div>
                  <div className="mt-2">
                    <span className="text-3xl font-bold text-[#1e293b]">$9</span>
                    <span className="text-[#64748b]">/mo</span>
                  </div>
                  <button className="mt-4 w-full rounded-lg border border-[#e2e8f0] py-2 text-sm font-medium">
                    Get Started
                  </button>
                </div>
                <div className="rounded-xl border-2 border-[#2563eb] bg-[#eff6ff] p-6">
                  <div className="text-sm font-medium text-[#2563eb]">Standard</div>
                  <div className="mt-2">
                    <span className="text-3xl font-bold text-[#1e293b]">$19</span>
                    <span className="text-[#64748b]">/mo</span>
                  </div>
                  <button className="mt-4 w-full rounded-lg bg-[#2563eb] py-2 text-sm font-medium text-white">
                    Get Started
                  </button>
                </div>
                <div className="rounded-xl border border-[#e2e8f0] p-6">
                  <div className="text-sm font-medium text-[#64748b]">Pro</div>
                  <div className="mt-2">
                    <span className="text-3xl font-bold text-[#1e293b]">$39</span>
                    <span className="text-[#64748b]">/mo</span>
                  </div>
                  <button className="mt-4 w-full rounded-lg border border-[#e2e8f0] py-2 text-sm font-medium">
                    Get Started
                  </button>
                </div>
              </div>
            </section>
          </div>
          )}
        </div>
      </div>
    </div>
  );
}
