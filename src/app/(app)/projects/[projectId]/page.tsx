import Link from "next/link";
import { getCurrentOrgId } from "@/lib/context";
import { getProjectForOrg } from "@/lib/store";

export default async function ProjectOverviewPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  const orgId = await getCurrentOrgId();
  const project = orgId ? getProjectForOrg(projectId, orgId) : null;

  if (!project) {
    return (
      <div className="rounded-lg border border-zinc-200 bg-white p-6">
        <div className="text-sm font-medium">Project not found</div>
        <div className="mt-2 text-sm text-zinc-600">
          Go back to <Link href="/projects" className="underline">Projects</Link>.
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="truncate text-xl font-semibold tracking-tight">{project.name}</h1>
          <p className="mt-1 text-sm text-zinc-600">{project.description || "No description"}</p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href={`/projects/${project.id}/workspace`}
            className="inline-flex h-9 items-center rounded-md bg-zinc-900 px-3 text-sm font-medium text-white hover:bg-zinc-800"
          >
            Open workspace
          </Link>
          <Link
            href={`/projects/${project.id}/publish`}
            className="inline-flex h-9 items-center rounded-md border border-zinc-200 bg-white px-3 text-sm font-medium hover:bg-zinc-50"
          >
            Publish
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-zinc-200 bg-white p-4">
          <div className="text-xs font-medium text-zinc-500">Last build</div>
          <div className="mt-2 text-sm font-semibold">Succeeded</div>
          <div className="mt-1 text-xs text-zinc-500">2 minutes ago</div>
        </div>
        <div className="rounded-lg border border-zinc-200 bg-white p-4">
          <div className="text-xs font-medium text-zinc-500">Last publish</div>
          <div className="mt-2 text-sm font-semibold">Staging</div>
          <div className="mt-1 text-xs text-zinc-500">Not deployed yet</div>
        </div>
        <div className="rounded-lg border border-zinc-200 bg-white p-4">
          <div className="text-xs font-medium text-zinc-500">Usage</div>
          <div className="mt-2 text-sm font-semibold">12k tokens</div>
          <div className="mt-1 text-xs text-zinc-500">4 builds, 120MB storage</div>
        </div>
      </div>

      <div className="rounded-lg border border-zinc-200 bg-white p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold">Activity</div>
            <div className="mt-1 text-sm text-zinc-600">Who changed what, and when.</div>
          </div>
          <Link href="/audit" className="text-sm font-medium text-zinc-900 underline">
            View audit log
          </Link>
        </div>
        <div className="mt-4 grid gap-2 text-sm">
          <div className="flex items-center justify-between rounded-md border border-zinc-200 px-3 py-2">
            <div className="text-zinc-800">Created project</div>
            <div className="text-xs text-zinc-500">demo@fullstacker.dev</div>
          </div>
          <div className="flex items-center justify-between rounded-md border border-zinc-200 px-3 py-2">
            <div className="text-zinc-800">Last build succeeded</div>
            <div className="text-xs text-zinc-500">2 minutes ago</div>
          </div>
        </div>
      </div>
    </div>
  );
}
