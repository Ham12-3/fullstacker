"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition, useEffect, Suspense } from "react";
import { StepIndicator } from "./_components/step-indicator";
import { BrandSettings } from "./_components/brand-settings";

const steps = [
  { number: 1, label: "Prompt" },
  { number: 2, label: "Brand" },
  { number: 3, label: "Pages" },
  { number: 4, label: "Generate" },
];

const quickTags = ["Business", "Portfolio", "Landing page", "Blog"];

function NewProjectContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const templateId = searchParams.get("template");

  const [currentStep, setCurrentStep] = useState(1);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [templateData, setTemplateData] = useState<{
    id: string;
    name: string;
    description: string;
    prompt: string;
    brandSettings: {
      accentColor: string;
      font: string;
      tone: "professional" | "friendly" | "bold";
    };
  } | null>(null);

  // Form state
  const [prompt, setPrompt] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [includeContactForm, setIncludeContactForm] = useState(false);

  // Brand settings
  const [accentColor, setAccentColor] = useState("#2563eb");
  const [font, setFont] = useState("inter");
  const [tone, setTone] = useState<"professional" | "friendly" | "bold">("professional");

  // Load template data if template parameter is present
  useEffect(() => {
    if (templateId) {
      import("@/lib/templates").then(({ getTemplate }) => {
        const template = getTemplate(templateId);
        if (template) {
          setTemplateData(template);
          setPrompt(template.prompt);
          setAccentColor(template.brandSettings.accentColor);
          setFont(template.brandSettings.font);
          setTone(template.brandSettings.tone);
          setSelectedTags(template.tags);
        }
      });
    }
  }, [templateId]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleGenerate = () => {
    if (!prompt.trim() && !templateId) {
      setError("Please describe the website you want to create");
      return;
    }

    setError(null);
    setCurrentStep(4);
    startTransition(async () => {
      try {
        const res = await fetch("/api/projects", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            name: generateProjectName(prompt || templateData?.name || "New Project"),
            description: prompt || templateData?.prompt,
            tags: selectedTags,
            templateId: templateId || undefined,
            brandSettings: {
              accentColor,
              font,
              tone,
              includeContactForm,
            },
          }),
        });

        const json = (await res.json().catch(() => null)) as
          | { project?: { id: string }; warning?: string; error?: string }
          | null;

        if (!res.ok) {
          const errorMsg = json?.error ?? "Failed to create project";
          console.error("Project creation failed:", errorMsg);
          setError(errorMsg);
          setCurrentStep(1);
          return;
        }

        if (json?.warning) {
          console.warn("Project warning:", json.warning);
        }

        const id = json?.project?.id;
        if (id) {
          router.push(`/projects/${id}/workspace`);
        } else {
          router.push("/projects");
        }
      } catch (err) {
        console.error("Request failed:", err);
        setError("Network error. Please check your connection and try again.");
        setCurrentStep(1);
      }
    });
  };

  const clearTemplate = () => {
    setTemplateData(null);
    setPrompt("");
    setSelectedTags([]);
    setAccentColor("#2563eb");
    setFont("inter");
    setTone("professional");
    router.replace("/projects/new");
  };

  return (
    <div className="flex h-full">
      {/* Main content */}
      <div className="flex flex-1 flex-col p-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-[#1e293b]">
            {templateData ? `Using: ${templateData.name}` : "Create a new project"}
          </h1>
          {templateData && (
            <button
              onClick={clearTemplate}
              className="mt-2 text-sm text-[#64748b] hover:text-[#2563eb] transition-colors"
            >
              ← Start from scratch instead
            </button>
          )}
        </div>

        {/* Step Indicator */}
        <div className="mt-6">
          <StepIndicator steps={steps} currentStep={currentStep} />
        </div>

        {/* Main Form Area */}
        <div className="mx-auto mt-8 w-full max-w-2xl flex-1">
          {/* Template Preview */}
          {templateData && (
            <div className="mb-6 rounded-xl border-2 border-[#2563eb] bg-[#eff6ff] p-4">
              <div className="flex items-start gap-4">
                <div
                  className="h-12 w-12 rounded-lg flex items-center justify-center text-white font-bold"
                  style={{ backgroundColor: templateData.brandSettings.accentColor }}
                >
                  {templateData.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-[#1e293b]">{templateData.name}</h3>
                  <p className="text-sm text-[#64748b] mt-1">{templateData.description}</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white px-2.5 py-0.5 text-xs font-medium text-[#2563eb] ring-1 ring-[#2563eb]/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <svg className="h-6 w-6 text-[#2563eb]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          )}

          {/* Prompt Input */}
          <div className="rounded-xl border border-[#e2e8f0] bg-white p-6">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={templateData ? "Customize your template (optional)..." : "Describe the website you want"}
              className="min-h-32 w-full resize-none border-0 bg-transparent text-[#1e293b] placeholder:text-[#94a3b8] focus:outline-none focus:ring-0"
            />
            <p className="mt-2 text-sm text-[#64748b]">
              {templateData
                ? "You can customize the template by adding specific requirements above."
                : "Example: a landing page for a fintech app with pricing and FAQs."
              }
            </p>
          </div>

          {/* Quick Tags - only show if no template */}
          {!templateData && (
            <div className="mt-4 flex flex-wrap gap-2">
              {quickTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                    selectedTags.includes(tag)
                      ? "border-[#2563eb] bg-[#eff6ff] text-[#2563eb]"
                      : "border-[#e2e8f0] bg-white text-[#64748b] hover:border-[#cbd5e1] hover:text-[#1e293b]"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          )}

          {/* Include Contact Form Toggle */}
          <div className="mt-4 flex items-center gap-3">
            <button
              onClick={() => setIncludeContactForm(!includeContactForm)}
              className={`relative h-6 w-11 rounded-full transition-colors ${
                includeContactForm ? "bg-[#2563eb]" : "bg-[#e2e8f0]"
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
                  includeContactForm ? "left-[22px]" : "left-0.5"
                }`}
              />
            </button>
            <span className="text-sm text-[#64748b]">Include Contact form</span>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          {/* Footer */}
          <div className="mt-6 flex items-center justify-between">
            <p className="text-sm text-[#64748b]">You can edit anything after generation.</p>
            <div className="flex items-center gap-4">
              <button
                onClick={handleGenerate}
                disabled={isPending}
                className="rounded-lg bg-[#2563eb] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1d4ed8] disabled:opacity-60"
              >
                {isPending
                  ? "Generating..."
                  : templateData
                    ? "Generate from template"
                    : "Generate website"
                }
              </button>
              {!templateData && (
                <button
                  onClick={() => router.push("/templates")}
                  className="text-sm font-medium text-[#2563eb] hover:underline"
                >
                  Use a template
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Brand Settings Sidebar */}
      <BrandSettings
        accentColor={accentColor}
        onAccentColorChange={setAccentColor}
        font={font}
        onFontChange={setFont}
        tone={tone}
        onToneChange={setTone}
      />
    </div>
  );
}

export default function NewProjectPage() {
  return (
    <Suspense fallback={
      <div className="flex h-full items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#2563eb] border-t-transparent"></div>
      </div>
    }>
      <NewProjectContent />
    </Suspense>
  );
}

// Helper function to generate a project name from prompt
function generateProjectName(prompt: string): string {
  const words = prompt.trim().split(/\s+/).slice(0, 4);
  if (words.length === 0) return "New Project";
  words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1);
  return words.join(" ");
}
