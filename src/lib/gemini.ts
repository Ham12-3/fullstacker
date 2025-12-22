import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize the Gemini client
const apiKey = process.env.GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

// Get the Gemini model
export function getGeminiModel() {
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured");
  }
  // Use gemini-2.5-flash - latest stable model with best price-performance
  // Alternatives: "gemini-2.5-pro" (best quality), "gemini-2.0-flash" (previous gen)
  return genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
}

// Check if Gemini is configured
export function isGeminiConfigured(): boolean {
  return !!process.env.GEMINI_API_KEY;
}

// System prompt for website generation
const SYSTEM_PROMPT = `You are an expert web developer. Your task is to generate complete, production-ready website code based on user descriptions.

REQUIREMENTS:
- Generate clean, semantic HTML5
- Use modern CSS with flexbox/grid for layouts
- Make it fully responsive (mobile-first approach)
- Include smooth transitions and hover effects
- Use the provided brand colors and fonts
- Add appropriate ARIA labels for accessibility
- Keep JavaScript minimal and vanilla (no frameworks)
- Include all code in a single HTML file with embedded CSS and JS

OUTPUT FORMAT:
Return ONLY valid JSON in this exact structure (no markdown, no code blocks):
{
  "files": {
    "index.html": "<!DOCTYPE html>...(complete HTML with embedded CSS and JS)..."
  },
  "summary": "Brief description of what was generated"
}`;

interface BrandSettings {
  accentColor: string;
  font: string;
  tone: "professional" | "friendly" | "bold";
  includeContactForm?: boolean;
}

interface GenerationResult {
  files: Record<string, string>;
  summary: string;
}

export async function generateWebsite(
  prompt: string,
  brandSettings: BrandSettings,
  tags: string[] = []
): Promise<GenerationResult> {
  const model = getGeminiModel();

  const userPrompt = `
Generate a website based on this description:
"${prompt}"

Brand Settings:
- Primary/Accent Color: ${brandSettings.accentColor}
- Font Family: ${brandSettings.font}
- Tone: ${brandSettings.tone}
- Include Contact Form: ${brandSettings.includeContactForm ? "Yes" : "No"}
${tags.length > 0 ? `- Website Type Tags: ${tags.join(", ")}` : ""}

Create a modern, professional website with:
1. A navigation header with logo and menu links
2. A hero section with headline and call-to-action
3. Features/services section with icons or cards
4. ${brandSettings.includeContactForm ? "A contact form section" : "An about/info section"}
5. A footer with links and copyright

Make sure all colors use the accent color (${brandSettings.accentColor}) for buttons, links, and highlights.
Use ${brandSettings.font} as the primary font family (load from Google Fonts if needed).
The tone should be ${brandSettings.tone} - adjust copy and styling accordingly.`;

  try {
    const result = await model.generateContent([
      { text: SYSTEM_PROMPT },
      { text: userPrompt },
    ]);

    const response = result.response;
    const text = response.text();

    // Clean up the response - remove markdown code blocks if present
    let cleanText = text.trim();
    if (cleanText.startsWith("```json")) {
      cleanText = cleanText.slice(7);
    } else if (cleanText.startsWith("```")) {
      cleanText = cleanText.slice(3);
    }
    if (cleanText.endsWith("```")) {
      cleanText = cleanText.slice(0, -3);
    }
    cleanText = cleanText.trim();

    // Parse the JSON response
    const parsed = JSON.parse(cleanText) as GenerationResult;

    return parsed;
  } catch (error) {
    console.error("Gemini generation error:", error);
    throw new Error("Failed to generate website. Please try again.");
  }
}

// Generate iterative changes based on chat
export async function generateChanges(
  currentCode: string,
  changeRequest: string,
  brandSettings: BrandSettings
): Promise<GenerationResult> {
  const model = getGeminiModel();

  const prompt = `
You have an existing website with this HTML code:

${currentCode}

The user wants to make this change:
"${changeRequest}"

Brand Settings:
- Primary/Accent Color: ${brandSettings.accentColor}
- Font Family: ${brandSettings.font}
- Tone: ${brandSettings.tone}

Apply the requested changes while maintaining the existing design and brand consistency.

Return ONLY valid JSON in this exact structure (no markdown, no code blocks):
{
  "files": {
    "index.html": "<!DOCTYPE html>...(complete updated HTML)..."
  },
  "summary": "Brief description of what was changed"
}`;

  try {
    const result = await model.generateContent([
      { text: SYSTEM_PROMPT },
      { text: prompt },
    ]);

    const response = result.response;
    const text = response.text();

    // Clean up the response
    let cleanText = text.trim();
    if (cleanText.startsWith("```json")) {
      cleanText = cleanText.slice(7);
    } else if (cleanText.startsWith("```")) {
      cleanText = cleanText.slice(3);
    }
    if (cleanText.endsWith("```")) {
      cleanText = cleanText.slice(0, -3);
    }
    cleanText = cleanText.trim();

    const parsed = JSON.parse(cleanText) as GenerationResult;
    return parsed;
  } catch (error) {
    console.error("Gemini change generation error:", error);
    throw new Error("Failed to apply changes. Please try again.");
  }
}
