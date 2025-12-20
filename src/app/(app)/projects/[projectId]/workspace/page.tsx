import Link from "next/link";
import { getCurrentOrgId } from "@/lib/context";
import { getProjectForOrg, getLatestProjectVersion, getProjectVersions } from "@/lib/store";
import { WorkspaceClient } from "./_components/workspace-client";

export default async function WorkspacePage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  const orgId = await getCurrentOrgId();
  const project = orgId ? getProjectForOrg(projectId, orgId) : null;

  if (!project) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="rounded-xl border border-[#e2e8f0] bg-white p-8 text-center">
          <div className="text-lg font-semibold text-[#1e293b]">Project not found</div>
          <p className="mt-2 text-sm text-[#64748b]">
            This project may have been deleted or you don&apos;t have access.
          </p>
          <Link
            href="/projects"
            className="mt-4 inline-block rounded-lg bg-[#2563eb] px-4 py-2 text-sm font-medium text-white hover:bg-[#1d4ed8]"
          >
            Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  // Get the latest version and all versions
  const latestVersion = getLatestProjectVersion(projectId);
  const versions = getProjectVersions(projectId);

  return (
    <WorkspaceClient
      project={project}
      latestVersion={latestVersion}
      versions={versions}
    />
  );
}
