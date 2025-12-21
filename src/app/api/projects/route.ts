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
import { uploadWebsiteFiles, isS3Configured } from "@/lib/s3";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const orgId = url.searchParams.get("orgId") ?? (await getCurrentOrgId());

  if (!orgId) return NextResponse.json({ projects: [] });

  return NextResponse.json({ projects: listProjects(orgId) });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  const orgId = await getCurrentOrgId();

  console.log("[POST /api/projects] User:", user?.email, "OrgId:", orgId);

  if (!user) {
    console.log("[POST /api/projects] Not authenticated");
    return NextResponse.json({ error: "Not authenticated. Please sign in again." }, { status: 401 });
  }
  if (!orgId) {
    console.log("[POST /api/projects] No org for user:", user.email);
    return NextResponse.json({ error: "No organisation found. Please sign out and register again." }, { status: 400 });
  }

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
      console.log("[POST /api/projects] Starting generation for:", body.description.slice(0, 50));

      // Set status to generating
      updateProjectStatus(project.id, "generating");

      const brandSettings: BrandSettings = body?.brandSettings ?? {
        accentColor: "#2563eb",
        font: "Inter",
        tone: "professional",
        includeContactForm: false,
      };

      // Generate the website
      console.log("[POST /api/projects] Calling Gemini API...");
      const result = await generateWebsite(
        body.description,
        brandSettings,
        Array.isArray(body?.tags) ? body.tags : []
      );
      console.log("[POST /api/projects] Gemini response received, files:", Object.keys(result.files || {}));

      // Save the generated version
      const version = createProjectVersion({
        projectId: project.id,
        files: result.files,
        prompt: body.description,
        summary: result.summary,
      });
      console.log("[POST /api/projects] Version created:", version?.id);

      // Upload to S3 if configured
      if (version && isS3Configured()) {
        try {
          const s3Result = await uploadWebsiteFiles(
            project.id,
            version.id,
            result.files
          );
          console.log("[POST /api/projects] Uploaded to S3:", s3Result.baseUrl);
        } catch (s3Error) {
          console.error("[POST /api/projects] S3 upload failed:", s3Error);
        }
      }

      // Status is automatically set to "ready" by createProjectVersion
    } catch (error) {
      console.error("[POST /api/projects] Generation failed:", error);
      updateProjectStatus(project.id, "draft");
      // Return error to client so they know what happened
      return NextResponse.json({
        project,
        warning: "Project created but generation failed. You can try again from the workspace."
      }, { status: 201 });
    }
  }

  return NextResponse.json({ project }, { status: 201 });
}
