"use client";

import { useTransition } from "react";

type Org = { id: string; name: string; slug: string };

export default function OrgSwitcher({
  orgs,
  currentOrgId,
}: {
  orgs: Org[];
  currentOrgId: string | null;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs font-medium text-zinc-600">Organisation</label>
      <select
        disabled={isPending}
        value={currentOrgId ?? ""}
        onChange={(e) => {
          const organisationId = e.target.value;
          startTransition(async () => {
            await fetch("/api/context/org", {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({ organisationId }),
            });
            window.location.assign("/projects");
          });
        }}
        className="h-9 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm text-zinc-900 outline-none ring-zinc-300 focus:ring-2 disabled:opacity-60"
      >
        {orgs.map((o) => (
          <option key={o.id} value={o.id}>
            {o.name}
          </option>
        ))}
      </select>
    </div>
  );
}

