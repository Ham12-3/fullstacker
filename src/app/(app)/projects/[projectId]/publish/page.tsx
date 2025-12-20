"use client";

import { useState } from "react";

interface Environment {
  name: string;
  version: string;
  badge: string;
  lastDeploy: string;
  status: "active" | "inactive";
}

interface DeployRecord {
  id: string;
  version: string;
  environment: "Preview" | "Staging" | "Production";
  status: "Active" | "Idle" | "Success" | "Failed";
  time: string;
  author: string;
}

const environments: Environment[] = [
  { name: "Preview", version: "v13", badge: "dev", lastDeploy: "Latest", status: "active" },
  { name: "Staging", version: "v11", badge: "stg", lastDeploy: "Yesterday", status: "active" },
  { name: "Production", version: "v9", badge: "---", lastDeploy: "3 days ago", status: "inactive" },
];

const deployHistory: DeployRecord[] = [
  { id: "1", version: "v13", environment: "Preview", status: "Active", time: "Now", author: "Wim Clark" },
  { id: "2", version: "v12", environment: "Staging", status: "Idle", time: "16 minutes ago", author: "Wim Clark" },
  { id: "3", version: "v11", environment: "Staging", status: "Success", time: "Yesterday", author: "Wim Clark" },
  { id: "4", version: "v11", environment: "Staging", status: "Success", time: "10 days ago", author: "Wim Clark" },
  { id: "5", version: "v9", environment: "Production", status: "Success", time: "22 days ago", author: "Wim Clark" },
];

export default function DeploymentsPage() {
  const [selectedEnv, setSelectedEnv] = useState<string>("Preview");

  return (
    <div className="flex h-[calc(100vh-56px)]">
      {/* Main Content */}
      <div className="flex-1 overflow-auto p-6">
        <h1 className="text-2xl font-semibold text-[#1e293b]">Deployments</h1>

        {/* Environment Cards */}
        <div className="mt-6 grid grid-cols-3 gap-4">
          {environments.map((env) => (
            <div
              key={env.name}
              className={`rounded-xl border-2 bg-white p-4 transition-colors ${
                selectedEnv === env.name
                  ? "border-[#2563eb]"
                  : "border-[#e2e8f0] hover:border-[#cbd5e1]"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  {/* Radio indicator */}
                  <button
                    onClick={() => setSelectedEnv(env.name)}
                    className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                      selectedEnv === env.name
                        ? "border-[#2563eb]"
                        : "border-[#e2e8f0]"
                    }`}
                  >
                    {selectedEnv === env.name && (
                      <div className="h-2.5 w-2.5 rounded-full bg-[#2563eb]" />
                    )}
                  </button>
                  <div>
                    <div className="font-semibold text-[#1e293b]">{env.name}</div>
                    <div className="mt-0.5 flex items-center gap-2 text-sm text-[#64748b]">
                      <span className="font-medium text-[#2563eb]">{env.version}</span>
                      <span className="rounded bg-[#f1f5f9] px-1.5 py-0.5 text-xs text-[#64748b]">
                        {env.badge}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#64748b]">{env.lastDeploy}</span>
                  <div className="flex items-center gap-1">
                    <div
                      className={`h-2 w-2 rounded-full ${
                        env.status === "active" ? "bg-[#22c55e]" : "bg-[#94a3b8]"
                      }`}
                    />
                    <span className="text-xs text-[#64748b]">
                      {env.status === "active" ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                {env.name === "Production" ? (
                  <button className="w-full rounded-lg bg-[#2563eb] py-2 text-sm font-medium text-white transition-colors hover:bg-[#1d4ed8]">
                    Deploy to Production
                  </button>
                ) : (
                  <button className="w-full rounded-lg border border-[#e2e8f0] py-2 text-sm font-medium text-[#1e293b] transition-colors hover:bg-[#f8fafc]">
                    Open
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Deploy History */}
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-[#1e293b]">Deploy history</h2>

          <div className="mt-4 overflow-hidden rounded-xl border border-[#e2e8f0] bg-white">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#e2e8f0] bg-[#f8fafc]">
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#64748b]">Version</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#64748b]">Environment</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#64748b]">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#64748b]">Time</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#64748b]">Author</th>
                </tr>
              </thead>
              <tbody>
                {deployHistory.map((record) => (
                  <tr key={record.id} className="border-b border-[#e2e8f0] last:border-0">
                    <td className="px-4 py-3">
                      <span className="text-sm font-medium text-[#2563eb]">{record.version}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-[#1e293b]">{record.environment}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ${
                          record.status === "Active"
                            ? "bg-[#dcfce7] text-[#16a34a]"
                            : record.status === "Success"
                              ? "bg-[#dcfce7] text-[#16a34a]"
                              : record.status === "Failed"
                                ? "bg-[#fee2e2] text-[#dc2626]"
                                : "bg-[#f1f5f9] text-[#64748b]"
                        }`}
                      >
                        <div
                          className={`h-1.5 w-1.5 rounded-full ${
                            record.status === "Active" || record.status === "Success"
                              ? "bg-[#16a34a]"
                              : record.status === "Failed"
                                ? "bg-[#dc2626]"
                                : "bg-[#64748b]"
                          }`}
                        />
                        {record.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-[#64748b]">{record.time}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e2e8f0] text-xs font-medium text-[#64748b]">
                          {record.author.split(" ").map(n => n[0]).join("")}
                        </div>
                        <span className="text-sm text-[#1e293b]">{record.author}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination */}
            <div className="border-t border-[#e2e8f0] px-4 py-3">
              <span className="text-xs text-[#64748b]">1-5 of 32</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Sidebar */}
      <aside className="w-72 shrink-0 border-l border-[#e2e8f0] bg-white p-5">
        {/* Domain */}
        <div>
          <h3 className="text-sm font-semibold text-[#1e293b]">Domain</h3>
          <div className="mt-2 rounded-lg bg-[#f8fafc] px-3 py-2">
            <span className="text-sm text-[#1e293b]">finpay.promptsite.app</span>
          </div>
          <button className="mt-2 text-sm font-medium text-[#2563eb] hover:underline">
            Add custom domain
          </button>
        </div>

        {/* Environment Variables */}
        <div className="mt-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-[#1e293b]">Environment variables</h3>
            <button className="text-sm font-medium text-[#2563eb] hover:underline">
              Manage
            </button>
          </div>
        </div>

        {/* Deploy to Production */}
        <div className="mt-8">
          <button className="w-full rounded-lg bg-[#2563eb] py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1d4ed8]">
            Deploy to Production
          </button>
          <p className="mt-2 text-center text-xs text-[#64748b]">Requires approval by Admin</p>
        </div>
      </aside>
    </div>
  );
}
