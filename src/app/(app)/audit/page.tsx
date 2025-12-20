"use client";

import { useEffect, useMemo, useState } from "react";

type AuditEvent = {
  id: string;
  actorEmail: string;
  action: string;
  target: string;
  createdAt: string;
  ip?: string;
};

export default function AuditPage() {
  const [query, setQuery] = useState("");
  const [events, setEvents] = useState<AuditEvent[]>([]);
  const [loading, setLoading] = useState(true);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return events;
    return events.filter(
      (e) =>
        e.action.toLowerCase().includes(q) ||
        e.target.toLowerCase().includes(q) ||
        e.actorEmail.toLowerCase().includes(q),
    );
  }, [events, query]);

  const exportCsv = () => {
    const header = ["createdAt", "action", "target", "actorEmail", "ip"].join(",");
    const rows = filtered.map((e) =>
      [
        e.createdAt,
        e.action,
        e.target,
        e.actorEmail,
        e.ip ?? "",
      ]
        .map((v) => `"${String(v).replaceAll('"', '""')}"`)
        .join(","),
    );
    const csv = [header, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `audit-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    let alive = true;
    fetch("/api/audit")
      .then((r) => r.json())
      .then((json: { events?: AuditEvent[] }) => {
        if (!alive) return;
        setEvents(json.events ?? []);
      })
      .finally(() => {
        if (!alive) return;
        setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Audit logs</h1>
          <p className="mt-1 text-sm text-zinc-600">Filter and export sensitive events.</p>
        </div>
        <button
          onClick={exportCsv}
          className="h-9 rounded-md border border-zinc-200 bg-white px-3 text-sm font-medium hover:bg-zinc-50"
        >
          Export CSV
        </button>
      </div>

      <div className="rounded-lg border border-zinc-200 bg-white p-4">
        <div className="flex items-center gap-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by actor, action, target…"
            className="h-9 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm outline-none ring-zinc-300 focus:ring-2"
          />
          <div className="text-xs text-zinc-500">{loading ? "Loading…" : `${filtered.length}`}</div>
        </div>
        <div className="mt-4 grid gap-2">
          {filtered.map((e) => (
            <div
              key={e.id}
              className="grid grid-cols-1 gap-2 rounded-md border border-zinc-200 px-3 py-2 text-sm md:grid-cols-[140px_1fr_220px_120px]"
            >
              <div className="font-medium text-zinc-900">{e.action}</div>
              <div className="text-zinc-700">{e.target}</div>
              <div className="text-zinc-600">{e.actorEmail}</div>
              <div className="text-zinc-500">{new Date(e.createdAt).toLocaleString()}</div>
            </div>
          ))}
          {!loading && filtered.length === 0 ? (
            <div className="rounded-md border border-zinc-200 bg-zinc-50 px-3 py-6 text-center text-sm text-zinc-600">
              No events found.
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
