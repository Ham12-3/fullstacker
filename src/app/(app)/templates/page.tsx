"use client";

import Link from "next/link";
import { useState } from "react";

type Template = {
  id: string;
  name: string;
  description: string;
  category: string;
  tags: string[];
  preview: string;
  colors: string[];
  isNew?: boolean;
  isPro?: boolean;
};

const templates: Template[] = [
  {
    id: "startup-landing",
    name: "Startup Landing",
    description: "Modern landing page for SaaS products with hero, features, pricing, and testimonials sections.",
    category: "Marketing",
    tags: ["SaaS", "Landing Page", "Modern"],
    preview: "from-violet-500 to-purple-600",
    colors: ["#8B5CF6", "#7C3AED", "#6D28D9"],
    isNew: true,
  },
  {
    id: "portfolio-minimal",
    name: "Portfolio Minimal",
    description: "Clean and minimal portfolio template for designers and developers to showcase their work.",
    category: "Portfolio",
    tags: ["Personal", "Minimal", "Creative"],
    preview: "from-slate-700 to-slate-900",
    colors: ["#334155", "#1E293B", "#0F172A"],
  },
  {
    id: "ecommerce-store",
    name: "E-Commerce Store",
    description: "Full-featured online store with product grid, cart, checkout, and account pages.",
    category: "E-Commerce",
    tags: ["Shop", "Products", "Cart"],
    preview: "from-emerald-500 to-teal-600",
    colors: ["#10B981", "#14B8A6", "#0D9488"],
    isPro: true,
  },
  {
    id: "agency-creative",
    name: "Agency Creative",
    description: "Bold and creative agency website with case studies, team section, and contact form.",
    category: "Business",
    tags: ["Agency", "Creative", "Bold"],
    preview: "from-orange-500 to-red-600",
    colors: ["#F97316", "#EF4444", "#DC2626"],
  },
  {
    id: "blog-magazine",
    name: "Blog Magazine",
    description: "Content-focused blog template with featured posts, categories, and newsletter signup.",
    category: "Blog",
    tags: ["Content", "Magazine", "Articles"],
    preview: "from-blue-500 to-cyan-500",
    colors: ["#3B82F6", "#06B6D4", "#0891B2"],
  },
  {
    id: "restaurant-menu",
    name: "Restaurant & Menu",
    description: "Elegant restaurant website with menu display, reservations, and gallery sections.",
    category: "Business",
    tags: ["Restaurant", "Food", "Menu"],
    preview: "from-amber-500 to-orange-600",
    colors: ["#F59E0B", "#EA580C", "#C2410C"],
  },
  {
    id: "fitness-gym",
    name: "Fitness & Gym",
    description: "Energetic gym website with class schedules, trainer profiles, and membership pricing.",
    category: "Health",
    tags: ["Fitness", "Sports", "Health"],
    preview: "from-red-500 to-pink-600",
    colors: ["#EF4444", "#EC4899", "#DB2777"],
    isNew: true,
  },
  {
    id: "real-estate",
    name: "Real Estate",
    description: "Property listing website with search filters, property details, and agent profiles.",
    category: "Business",
    tags: ["Property", "Listings", "Real Estate"],
    preview: "from-sky-500 to-blue-600",
    colors: ["#0EA5E9", "#2563EB", "#1D4ED8"],
    isPro: true,
  },
  {
    id: "event-conference",
    name: "Event & Conference",
    description: "Event landing page with schedule, speakers, venue info, and ticket purchasing.",
    category: "Marketing",
    tags: ["Event", "Conference", "Tickets"],
    preview: "from-fuchsia-500 to-purple-600",
    colors: ["#D946EF", "#A855F7", "#9333EA"],
  },
  {
    id: "education-course",
    name: "Online Course",
    description: "Course platform template with curriculum, instructor bio, and enrollment features.",
    category: "Education",
    tags: ["Course", "Learning", "Education"],
    preview: "from-indigo-500 to-blue-600",
    colors: ["#6366F1", "#3B82F6", "#2563EB"],
  },
  {
    id: "nonprofit-charity",
    name: "Nonprofit & Charity",
    description: "Charity website with donation forms, cause highlights, and volunteer signup.",
    category: "Nonprofit",
    tags: ["Charity", "Donate", "Cause"],
    preview: "from-green-500 to-emerald-600",
    colors: ["#22C55E", "#10B981", "#059669"],
  },
  {
    id: "photography",
    name: "Photography Studio",
    description: "Visual-first photography portfolio with gallery, booking, and pricing packages.",
    category: "Portfolio",
    tags: ["Photography", "Gallery", "Visual"],
    preview: "from-gray-700 to-gray-900",
    colors: ["#374151", "#1F2937", "#111827"],
  },
];

const categories = ["All", "Marketing", "Portfolio", "E-Commerce", "Business", "Blog", "Health", "Education", "Nonprofit"];

export default function TemplatesPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTemplates = templates.filter((template) => {
    const matchesCategory = activeCategory === "All" || template.category === activeCategory;
    const matchesSearch =
      searchQuery === "" ||
      template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex-1 overflow-auto bg-slate-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-6 py-16 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-4 py-1.5 text-sm font-medium text-blue-400">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
          </svg>
          AI-Powered Templates
        </span>
        <h1 className="mt-6 text-4xl font-bold text-white sm:text-5xl">
          Beautiful Website Templates
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-400">
          Start with a professionally designed template and customize it with AI.
          Every template is fully responsive and ready to deploy.
        </p>

        {/* Search Bar */}
        <div className="mx-auto mt-8 max-w-xl">
          <div className="relative">
            <svg
              className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search templates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border-0 bg-white/10 py-4 pl-12 pr-4 text-white placeholder-slate-400 backdrop-blur-sm ring-1 ring-white/20 transition-all focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur-sm">
        <div className="flex gap-1 overflow-x-auto px-6 py-3 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all ${
                activeCategory === category
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Templates Grid */}
      <div className="p-6">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-slate-500">
            {filteredTemplates.length} template{filteredTemplates.length !== 1 ? "s" : ""} found
          </p>
        </div>

        {filteredTemplates.length === 0 ? (
          <div className="rounded-2xl bg-white p-12 text-center shadow-sm ring-1 ring-slate-200/50">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
              <svg className="h-8 w-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-900">No templates found</h3>
            <p className="mt-2 text-sm text-slate-500">Try adjusting your search or filter criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredTemplates.map((template) => (
              <div
                key={template.id}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/50 transition-all hover:shadow-lg hover:ring-slate-300"
              >
                {/* Preview Image */}
                <div className={`relative h-48 bg-gradient-to-br ${template.preview}`}>
                  {/* Mock Browser Frame */}
                  <div className="absolute inset-4 overflow-hidden rounded-lg bg-white shadow-2xl">
                    <div className="flex h-6 items-center gap-1.5 bg-slate-100 px-3">
                      <div className="h-2 w-2 rounded-full bg-red-400" />
                      <div className="h-2 w-2 rounded-full bg-yellow-400" />
                      <div className="h-2 w-2 rounded-full bg-green-400" />
                      <div className="ml-2 h-3 flex-1 rounded bg-slate-200" />
                    </div>
                    <div className="p-3">
                      <div className="h-4 w-3/4 rounded bg-slate-200" />
                      <div className="mt-2 h-3 w-1/2 rounded bg-slate-100" />
                      <div className="mt-4 grid grid-cols-3 gap-2">
                        <div className="h-12 rounded bg-slate-100" />
                        <div className="h-12 rounded bg-slate-100" />
                        <div className="h-12 rounded bg-slate-100" />
                      </div>
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="absolute right-2 top-2 flex gap-2">
                    {template.isNew && (
                      <span className="rounded-full bg-blue-500 px-2 py-0.5 text-xs font-semibold text-white shadow-lg">
                        NEW
                      </span>
                    )}
                    {template.isPro && (
                      <span className="rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-2 py-0.5 text-xs font-semibold text-white shadow-lg">
                        PRO
                      </span>
                    )}
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
                    <Link
                      href={`/projects/new?template=${template.id}`}
                      className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-slate-900 shadow-lg transition-transform hover:scale-105"
                    >
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      Use Template
                    </Link>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {template.name}
                      </h3>
                      <p className="mt-0.5 text-sm text-slate-500">{template.category}</p>
                    </div>
                    {/* Color Swatches */}
                    <div className="flex -space-x-1">
                      {template.colors.map((color, i) => (
                        <div
                          key={i}
                          className="h-5 w-5 rounded-full ring-2 ring-white"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-slate-600 line-clamp-2">{template.description}</p>

                  {/* Tags */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {template.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action */}
                  <Link
                    href={`/projects/new?template=${template.id}`}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800"
                  >
                    Use this template
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-12 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-8 text-center">
          <h2 className="text-2xl font-bold text-white">Can&apos;t find what you need?</h2>
          <p className="mx-auto mt-2 max-w-lg text-slate-400">
            Create a completely custom website from scratch using AI. Just describe what you want and we&apos;ll build it for you.
          </p>
          <Link
            href="/projects/new"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:shadow-blue-500/40"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Start from Scratch with AI
          </Link>
        </div>
      </div>
    </div>
  );
}
