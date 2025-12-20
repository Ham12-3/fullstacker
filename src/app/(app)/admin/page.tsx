"use client";

import { useState } from "react";

type Role = "Owner" | "Admin" | "Editor" | "Viewer";

interface Member {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: "Active" | "Inactive" | "Pending";
  avatar?: string;
}

interface AuditEvent {
  id: string;
  action: string;
  actor: string;
  timeAgo: string;
}

const mockMembers: Member[] = [
  { id: "1", name: "Wim Clark", email: "wim.clark@email.com", role: "Owner", status: "Active" },
  { id: "2", name: "Abdulhamid", email: "abdulhamid@email.com", role: "Admin", status: "Active" },
  { id: "3", name: "Sophie Tang", email: "sophie.tang@email.com", role: "Admin", status: "Active" },
  { id: "4", name: "Jenna Patel", email: "jenna.patel@email.com", role: "Editor", status: "Active" },
  { id: "5", name: "Gary Murphy", email: "gary.murphy@email.com", role: "Viewer", status: "Active" },
];

const mockAuditEvents: AuditEvent[] = [
  { id: "1", action: "changed environment", actor: "Wim Clark", timeAgo: "32 min ago" },
  { id: "2", action: "invited member", actor: "Abdulhamid", timeAgo: "1h ago" },
  { id: "3", action: "invited member", actor: "Abdulhamid", timeAgo: "1h ago" },
];

const navItems = [
  { key: "general", label: "General", icon: "⚙️" },
  { key: "members", label: "Members", icon: "👥" },
  { key: "roles", label: "Roles", icon: "🔑" },
  { key: "security", label: "Security", icon: "🛡️" },
  { key: "integrations", label: "Integrations", icon: "🔗" },
  { key: "billing", label: "Billing", icon: "💳" },
];

const roleColors: Record<Role, { bg: string; text: string }> = {
  Owner: { bg: "bg-[#dbeafe]", text: "text-[#2563eb]" },
  Admin: { bg: "bg-[#f3e8ff]", text: "text-[#7c3aed]" },
  Editor: { bg: "bg-[#dcfce7]", text: "text-[#16a34a]" },
  Viewer: { bg: "bg-[#f1f5f9]", text: "text-[#64748b]" },
};

export default function OrganizationSettingsPage() {
  const [activeTab, setActiveTab] = useState("members");
  const [members, setMembers] = useState<Member[]>(mockMembers);
  const [searchQuery, setSearchQuery] = useState("");
  const [requireMFA, setRequireMFA] = useState(true);
  const [enforceSSO, setEnforceSSO] = useState(false);

  const filteredMembers = members.filter(
    (m) =>
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-[calc(100vh-56px)]">
      {/* Left Sidebar - Navigation */}
      <aside className="w-56 shrink-0 border-r border-[#e2e8f0] bg-white p-4">
        <h2 className="text-sm font-semibold text-[#1e293b]">Organisation settings</h2>
        <nav className="mt-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.key}
              onClick={() => setActiveTab(item.key)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                activeTab === item.key
                  ? "bg-[#eff6ff] text-[#2563eb]"
                  : "text-[#64748b] hover:bg-[#f1f5f9] hover:text-[#1e293b]"
              }`}
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content - Members Table */}
      <div className="flex-1 overflow-auto p-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-[#1e293b]">Members</h1>
          <button className="rounded-lg bg-[#2563eb] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1d4ed8]">
            Invite member
          </button>
        </div>

        {/* Search */}
        <div className="mt-6">
          <div className="relative max-w-sm">
            <svg
              className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94a3b8]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="All members"
              className="h-9 w-full rounded-lg border border-[#e2e8f0] bg-white pl-10 pr-4 text-sm outline-none placeholder:text-[#94a3b8] focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/20"
            />
          </div>
        </div>

        {/* Members Table */}
        <div className="mt-6 overflow-hidden rounded-xl border border-[#e2e8f0] bg-white">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#e2e8f0] bg-[#f8fafc]">
                <th className="px-4 py-3 text-left text-xs font-medium text-[#64748b]">Name</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#64748b]">Email</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#64748b]">Role</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#64748b]">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredMembers.map((member) => (
                <tr key={member.id} className="border-b border-[#e2e8f0] last:border-0">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e2e8f0] text-xs font-medium text-[#64748b]">
                        {member.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <span className="text-sm font-medium text-[#1e293b]">{member.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-[#64748b]">{member.email}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${roleColors[member.role].bg} ${roleColors[member.role].text}`}
                    >
                      {member.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <div
                        className={`h-2 w-2 rounded-full ${
                          member.status === "Active"
                            ? "bg-[#22c55e]"
                            : member.status === "Pending"
                              ? "bg-[#f59e0b]"
                              : "bg-[#94a3b8]"
                        }`}
                      />
                      <span className="text-sm text-[#64748b]">{member.status}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="border-t border-[#e2e8f0] px-4 py-3">
            <span className="text-xs text-[#64748b]">1-{filteredMembers.length} of 24</span>
          </div>
        </div>
      </div>

      {/* Right Sidebar - Security & Audit */}
      <aside className="w-72 shrink-0 border-l border-[#e2e8f0] bg-white p-5">
        {/* Security */}
        <div>
          <h3 className="text-sm font-semibold text-[#1e293b]">Security</h3>
          <div className="mt-4 space-y-4">
            {/* Require MFA */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#64748b]">Require MFA</span>
              <button
                onClick={() => setRequireMFA(!requireMFA)}
                className={`relative h-6 w-11 rounded-full transition-colors ${
                  requireMFA ? "bg-[#2563eb]" : "bg-[#e2e8f0]"
                }`}
              >
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
                    requireMFA ? "left-[22px]" : "left-0.5"
                  }`}
                />
              </button>
            </div>

            {/* Enforce SSO */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#64748b]">Enforce SSO</span>
              <button
                onClick={() => setEnforceSSO(!enforceSSO)}
                className={`relative h-6 w-11 rounded-full transition-colors ${
                  enforceSSO ? "bg-[#2563eb]" : "bg-[#e2e8f0]"
                }`}
              >
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
                    enforceSSO ? "left-[22px]" : "left-0.5"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Audit Log */}
        <div className="mt-8">
          <h3 className="text-sm font-semibold text-[#1e293b]">Audit log</h3>
          <div className="mt-4 space-y-3">
            {mockAuditEvents.map((event) => (
              <div key={event.id} className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e2e8f0] text-xs font-medium text-[#64748b]">
                  {event.actor.split(" ").map((n) => n[0]).join("")}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-[#1e293b]">
                    <span className="font-medium">{event.actor}</span>{" "}
                    <span className="text-[#64748b]">{event.action}</span>
                  </p>
                  <p className="text-xs text-[#94a3b8]">{event.timeAgo}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-4 text-sm font-medium text-[#2563eb] hover:underline">
            View all
          </button>
        </div>
      </aside>
    </div>
  );
}
