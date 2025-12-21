import { NextResponse } from "next/server";
import { generateWebsite, generateChanges } from "@/lib/gemini";
import { uploadWebsiteFiles, isS3Configured } from "@/lib/s3";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { prompt, brandSettings, tags, mode, currentCode, changeRequest, projectId } = body;

    // Validate API key
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "Gemini API key not configured. Please add GEMINI_API_KEY to your environment variables." },
        { status: 500 }
      );
    }

    // Handle iterative changes
    if (mode === "change" && currentCode && changeRequest) {
      const result = await generateChanges(currentCode, changeRequest, brandSettings);

      // Upload to S3 if configured and projectId is provided
      if (projectId && isS3Configured() && result.files) {
        try {
          const versionId = `ver_${Date.now()}`;
          const s3Result = await uploadWebsiteFiles(projectId, versionId, result.files);
          return NextResponse.json({
            ...result,
            s3Url: s3Result.baseUrl,
            versionId,
          });
        } catch (s3Error) {
          console.error("S3 upload failed:", s3Error);
          // Return result without S3 URL if upload fails
        }
      }

      return NextResponse.json(result);
    }

    // Handle initial generation
    if (!prompt) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    const defaultBrandSettings = {
      accentColor: brandSettings?.accentColor || "#2563eb",
      font: brandSettings?.font || "Inter",
      tone: brandSettings?.tone || "professional",
      includeContactForm: brandSettings?.includeContactForm || false,
    };

    const result = await generateWebsite(prompt, defaultBrandSettings, tags || []);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Generation API error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Generation failed" },
      { status: 500 }
    );
  }
}
