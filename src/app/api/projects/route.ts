import { NextResponse } from "next/server";
import { getCurrentOrgId, getCurrentUser } from "@/lib/context";
import {
  createProject,
  listProjects,
  updateProjectBrandSettings,
  updateProjectStatus,
  createProjectVersion,
  type BrandSettings,
} from "@/lib/store";
import { getRoleForOrg, hasRoleAtLeast } from "@/lib/rbac";
import { generateWebsite } from "@/lib/gemini";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const orgId = url.searchParams.get("orgId") ?? (await getCurrentOrgId());

  if (!orgId) return NextResponse.json({ projects: [] });

  return NextResponse.json({ projects: listProjects(orgId) });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  const orgId = await getCurrentOrgId();

  if (!orgId) return NextResponse.json({ error: "No organisation selected" }, { status: 400 });
  if (!user) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });

  const role = getRoleForOrg(user.id, orgId);
  if (!role || !hasRoleAtLeast(role, "EDITOR")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = (await request.json().catch(() => null)) as unknown as {
    name?: string;
    description?: string;
    tags?: string[];
    brandSettings?: BrandSettings;
  } | null;

  const name = body?.name?.trim();
  if (!name) return NextResponse.json({ error: "Name is required" }, { status: 400 });

  // Create the project first
  const project = createProject({
    organisationId: orgId,
    name,
    description: body?.description,
    tags: Array.isArray(body?.tags) ? body?.tags : undefined,
    actorEmail: user.email,
  });

  // Save brand settings if provided
  if (body?.brandSettings) {
    updateProjectBrandSettings(project.id, body.brandSettings);
  }

  // If there's a description (prompt), trigger generation
  if (body?.description?.trim()) {
    try {
      // Set status to generating
      updateProjectStatus(project.id, "generating");

      const brandSettings: BrandSettings = body?.brandSettings ?? {
        accentColor: "#2563eb",
        font: "Inter",
        tone: "professional",
        includeContactForm: false,
      };

      // Generate the website
      const result = await generateWebsite(
        body.description,
        brandSettings,
        Array.isArray(body?.tags) ? body.tags : []
      );

      // Save the generated version
      createProjectVersion({
        projectId: project.id,
        files: result.files,
        prompt: body.description,
        summary: result.summary,
      });

      // Status is automatically set to "ready" by createProjectVersion
    } catch (error) {
      console.error("Generation failed:", error);
      updateProjectStatus(project.id, "draft");
      // Don't fail the project creation, just log the error
    }
  }

  return NextResponse.json({ project }, { status: 201 });
}
