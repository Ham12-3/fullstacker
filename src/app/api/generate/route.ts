import { NextResponse } from "next/server";
import { generateWebsite, generateChanges } from "@/lib/gemini";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { prompt, brandSettings, tags, mode, currentCode, changeRequest } = body;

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
