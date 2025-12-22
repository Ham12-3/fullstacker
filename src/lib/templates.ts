export type TemplateData = {
  id: string;
  name: string;
  description: string;
  category: string;
  tags: string[];
  prompt: string;
  brandSettings: {
    accentColor: string;
    font: string;
    tone: "professional" | "friendly" | "bold";
  };
  html: string;
};

export const templates: Record<string, TemplateData> = {
  "startup-landing": {
    id: "startup-landing",
    name: "Startup Landing",
    description: "Modern landing page for SaaS products",
    category: "Marketing",
    tags: ["SaaS", "Landing Page", "Modern"],
    prompt: "A modern SaaS startup landing page with hero section, features grid, pricing tables, testimonials, and call-to-action sections",
    brandSettings: {
      accentColor: "#8B5CF6",
      font: "inter",
      tone: "professional",
    },
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>StartupName - Transform Your Business</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>body { font-family: 'Inter', sans-serif; }</style>
</head>
<body class="bg-white">
  <!-- Navigation -->
  <nav class="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
    <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
      <div class="flex items-center gap-2">
        <div class="w-8 h-8 bg-gradient-to-br from-violet-500 to-purple-600 rounded-lg"></div>
        <span class="text-xl font-bold text-gray-900">StartupName</span>
      </div>
      <div class="hidden md:flex items-center gap-8">
        <a href="#features" class="text-gray-600 hover:text-gray-900 transition">Features</a>
        <a href="#pricing" class="text-gray-600 hover:text-gray-900 transition">Pricing</a>
        <a href="#testimonials" class="text-gray-600 hover:text-gray-900 transition">Testimonials</a>
      </div>
      <div class="flex items-center gap-4">
        <a href="#" class="text-gray-600 hover:text-gray-900 transition">Sign in</a>
        <a href="#" class="bg-violet-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-violet-700 transition">Get Started</a>
      </div>
    </div>
  </nav>

  <!-- Hero Section -->
  <section class="pt-32 pb-20 px-6">
    <div class="max-w-7xl mx-auto text-center">
      <div class="inline-flex items-center gap-2 bg-violet-50 text-violet-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
        <span class="w-2 h-2 bg-violet-500 rounded-full animate-pulse"></span>
        Now with AI-powered features
      </div>
      <h1 class="text-5xl md:text-7xl font-bold text-gray-900 leading-tight max-w-4xl mx-auto">
        Build something <span class="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-purple-600">amazing</span> today
      </h1>
      <p class="mt-6 text-xl text-gray-600 max-w-2xl mx-auto">
        The all-in-one platform that helps teams move faster. Streamline your workflow, collaborate seamlessly, and ship products that customers love.
      </p>
      <div class="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
        <a href="#" class="bg-violet-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-violet-700 transition shadow-lg shadow-violet-500/25">
          Start free trial
        </a>
        <a href="#" class="bg-gray-100 text-gray-900 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-200 transition flex items-center justify-center gap-2">
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"/></svg>
          Watch demo
        </a>
      </div>
      <div class="mt-12 flex items-center justify-center gap-8 text-gray-500">
        <div class="flex items-center gap-2">
          <svg class="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
          Free 14-day trial
        </div>
        <div class="flex items-center gap-2">
          <svg class="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
          No credit card required
        </div>
      </div>
    </div>
  </section>

  <!-- Features Section -->
  <section id="features" class="py-20 px-6 bg-gray-50">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900">Everything you need to succeed</h2>
        <p class="mt-4 text-xl text-gray-600">Powerful features to help you manage everything.</p>
      </div>
      <div class="grid md:grid-cols-3 gap-8">
        <div class="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition">
          <div class="w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center mb-6">
            <svg class="w-6 h-6 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
          </div>
          <h3 class="text-xl font-semibold text-gray-900 mb-3">Lightning Fast</h3>
          <p class="text-gray-600">Optimized for speed so your team can move faster than ever before.</p>
        </div>
        <div class="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition">
          <div class="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-6">
            <svg class="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
          </div>
          <h3 class="text-xl font-semibold text-gray-900 mb-3">Secure by Default</h3>
          <p class="text-gray-600">Enterprise-grade security to keep your data safe and protected.</p>
        </div>
        <div class="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition">
          <div class="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
            <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
          </div>
          <h3 class="text-xl font-semibold text-gray-900 mb-3">Team Collaboration</h3>
          <p class="text-gray-600">Work together seamlessly with real-time collaboration features.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Pricing Section -->
  <section id="pricing" class="py-20 px-6">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900">Simple, transparent pricing</h2>
        <p class="mt-4 text-xl text-gray-600">No hidden fees. Cancel anytime.</p>
      </div>
      <div class="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        <div class="border border-gray-200 rounded-2xl p-8 hover:border-violet-300 transition">
          <h3 class="text-lg font-semibold text-gray-900">Starter</h3>
          <div class="mt-4 flex items-baseline gap-1">
            <span class="text-4xl font-bold text-gray-900">$9</span>
            <span class="text-gray-500">/month</span>
          </div>
          <ul class="mt-8 space-y-4">
            <li class="flex items-center gap-3 text-gray-600"><svg class="w-5 h-5 text-violet-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>5 projects</li>
            <li class="flex items-center gap-3 text-gray-600"><svg class="w-5 h-5 text-violet-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>Basic analytics</li>
            <li class="flex items-center gap-3 text-gray-600"><svg class="w-5 h-5 text-violet-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>Email support</li>
          </ul>
          <a href="#" class="mt-8 block w-full text-center bg-gray-100 text-gray-900 py-3 rounded-xl font-medium hover:bg-gray-200 transition">Get started</a>
        </div>
        <div class="border-2 border-violet-500 rounded-2xl p-8 relative bg-violet-50/50">
          <div class="absolute -top-4 left-1/2 -translate-x-1/2 bg-violet-600 text-white px-4 py-1 rounded-full text-sm font-medium">Most Popular</div>
          <h3 class="text-lg font-semibold text-gray-900">Pro</h3>
          <div class="mt-4 flex items-baseline gap-1">
            <span class="text-4xl font-bold text-gray-900">$29</span>
            <span class="text-gray-500">/month</span>
          </div>
          <ul class="mt-8 space-y-4">
            <li class="flex items-center gap-3 text-gray-600"><svg class="w-5 h-5 text-violet-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>Unlimited projects</li>
            <li class="flex items-center gap-3 text-gray-600"><svg class="w-5 h-5 text-violet-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>Advanced analytics</li>
            <li class="flex items-center gap-3 text-gray-600"><svg class="w-5 h-5 text-violet-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>Priority support</li>
            <li class="flex items-center gap-3 text-gray-600"><svg class="w-5 h-5 text-violet-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>Custom integrations</li>
          </ul>
          <a href="#" class="mt-8 block w-full text-center bg-violet-600 text-white py-3 rounded-xl font-medium hover:bg-violet-700 transition">Get started</a>
        </div>
        <div class="border border-gray-200 rounded-2xl p-8 hover:border-violet-300 transition">
          <h3 class="text-lg font-semibold text-gray-900">Enterprise</h3>
          <div class="mt-4 flex items-baseline gap-1">
            <span class="text-4xl font-bold text-gray-900">$99</span>
            <span class="text-gray-500">/month</span>
          </div>
          <ul class="mt-8 space-y-4">
            <li class="flex items-center gap-3 text-gray-600"><svg class="w-5 h-5 text-violet-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>Everything in Pro</li>
            <li class="flex items-center gap-3 text-gray-600"><svg class="w-5 h-5 text-violet-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>Dedicated support</li>
            <li class="flex items-center gap-3 text-gray-600"><svg class="w-5 h-5 text-violet-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>SLA guarantee</li>
            <li class="flex items-center gap-3 text-gray-600"><svg class="w-5 h-5 text-violet-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>Custom contracts</li>
          </ul>
          <a href="#" class="mt-8 block w-full text-center bg-gray-100 text-gray-900 py-3 rounded-xl font-medium hover:bg-gray-200 transition">Contact sales</a>
        </div>
      </div>
    </div>
  </section>

  <!-- Testimonials -->
  <section id="testimonials" class="py-20 px-6 bg-gray-50">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900">Loved by thousands</h2>
        <p class="mt-4 text-xl text-gray-600">See what our customers have to say.</p>
      </div>
      <div class="grid md:grid-cols-3 gap-8">
        <div class="bg-white p-8 rounded-2xl shadow-sm">
          <div class="flex gap-1 text-yellow-400 mb-4">★★★★★</div>
          <p class="text-gray-600 mb-6">"This product has completely transformed how our team works. We're shipping features 3x faster now."</p>
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-gradient-to-br from-violet-400 to-purple-500 rounded-full"></div>
            <div>
              <p class="font-semibold text-gray-900">Sarah Chen</p>
              <p class="text-sm text-gray-500">CTO at TechCorp</p>
            </div>
          </div>
        </div>
        <div class="bg-white p-8 rounded-2xl shadow-sm">
          <div class="flex gap-1 text-yellow-400 mb-4">★★★★★</div>
          <p class="text-gray-600 mb-6">"The best investment we've made this year. Customer support is also incredibly responsive."</p>
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full"></div>
            <div>
              <p class="font-semibold text-gray-900">Mike Johnson</p>
              <p class="text-sm text-gray-500">Founder at StartupXYZ</p>
            </div>
          </div>
        </div>
        <div class="bg-white p-8 rounded-2xl shadow-sm">
          <div class="flex gap-1 text-yellow-400 mb-4">★★★★★</div>
          <p class="text-gray-600 mb-6">"Intuitive, powerful, and beautifully designed. It's rare to find all three in one product."</p>
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full"></div>
            <div>
              <p class="font-semibold text-gray-900">Emily Davis</p>
              <p class="text-sm text-gray-500">Product Lead at DesignCo</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA Section -->
  <section class="py-20 px-6">
    <div class="max-w-4xl mx-auto text-center bg-gradient-to-br from-violet-600 to-purple-700 rounded-3xl p-12 md:p-16">
      <h2 class="text-3xl md:text-4xl font-bold text-white">Ready to get started?</h2>
      <p class="mt-4 text-xl text-violet-100">Join thousands of teams already using our platform.</p>
      <a href="#" class="mt-8 inline-block bg-white text-violet-700 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-violet-50 transition">Start your free trial</a>
    </div>
  </section>

  <!-- Footer -->
  <footer class="py-12 px-6 border-t border-gray-100">
    <div class="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <div class="flex items-center gap-2">
        <div class="w-8 h-8 bg-gradient-to-br from-violet-500 to-purple-600 rounded-lg"></div>
        <span class="text-xl font-bold text-gray-900">StartupName</span>
      </div>
      <p class="text-gray-500">© 2025 StartupName. All rights reserved.</p>
    </div>
  </footer>
</body>
</html>`,
  },

  "portfolio-minimal": {
    id: "portfolio-minimal",
    name: "Portfolio Minimal",
    description: "Clean and minimal portfolio template",
    category: "Portfolio",
    tags: ["Personal", "Minimal", "Creative"],
    prompt: "A minimal portfolio website for a designer or developer with project showcase, about section, and contact form",
    brandSettings: {
      accentColor: "#1E293B",
      font: "inter",
      tone: "professional",
    },
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>John Doe - Designer & Developer</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>body { font-family: 'Inter', sans-serif; }</style>
</head>
<body class="bg-white text-gray-900">
  <!-- Header -->
  <header class="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
    <div class="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
      <a href="#" class="text-xl font-bold">JD</a>
      <nav class="hidden md:flex items-center gap-8">
        <a href="#work" class="text-gray-600 hover:text-gray-900 transition">Work</a>
        <a href="#about" class="text-gray-600 hover:text-gray-900 transition">About</a>
        <a href="#contact" class="text-gray-600 hover:text-gray-900 transition">Contact</a>
      </nav>
      <a href="#contact" class="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition">Let's talk</a>
    </div>
  </header>

  <!-- Hero -->
  <section class="min-h-screen flex items-center px-6 pt-20">
    <div class="max-w-6xl mx-auto">
      <p class="text-gray-500 mb-4">Hello, I'm John</p>
      <h1 class="text-5xl md:text-7xl font-bold leading-tight max-w-4xl">
        I design & build <span class="text-gray-400">digital experiences</span> that matter.
      </h1>
      <p class="mt-8 text-xl text-gray-600 max-w-2xl">
        A designer and developer based in San Francisco, focused on creating clean, user-centered digital experiences.
      </p>
      <div class="mt-10 flex gap-4">
        <a href="#work" class="bg-gray-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition">View my work</a>
        <a href="#contact" class="border border-gray-300 text-gray-900 px-6 py-3 rounded-lg font-medium hover:border-gray-400 transition">Get in touch</a>
      </div>
    </div>
  </section>

  <!-- Work -->
  <section id="work" class="py-24 px-6">
    <div class="max-w-6xl mx-auto">
      <h2 class="text-3xl font-bold mb-12">Selected Work</h2>
      <div class="grid md:grid-cols-2 gap-8">
        <a href="#" class="group">
          <div class="aspect-[4/3] bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl overflow-hidden mb-4">
            <div class="w-full h-full bg-gradient-to-br from-violet-400 to-purple-500 opacity-80 group-hover:opacity-100 transition"></div>
          </div>
          <h3 class="text-xl font-semibold group-hover:text-gray-600 transition">Brand Identity System</h3>
          <p class="text-gray-500 mt-1">Visual Design, Branding</p>
        </a>
        <a href="#" class="group">
          <div class="aspect-[4/3] bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl overflow-hidden mb-4">
            <div class="w-full h-full bg-gradient-to-br from-blue-400 to-cyan-500 opacity-80 group-hover:opacity-100 transition"></div>
          </div>
          <h3 class="text-xl font-semibold group-hover:text-gray-600 transition">E-Commerce Platform</h3>
          <p class="text-gray-500 mt-1">Web Design, Development</p>
        </a>
        <a href="#" class="group">
          <div class="aspect-[4/3] bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl overflow-hidden mb-4">
            <div class="w-full h-full bg-gradient-to-br from-amber-400 to-orange-500 opacity-80 group-hover:opacity-100 transition"></div>
          </div>
          <h3 class="text-xl font-semibold group-hover:text-gray-600 transition">Mobile App Design</h3>
          <p class="text-gray-500 mt-1">UI/UX, Mobile</p>
        </a>
        <a href="#" class="group">
          <div class="aspect-[4/3] bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl overflow-hidden mb-4">
            <div class="w-full h-full bg-gradient-to-br from-emerald-400 to-teal-500 opacity-80 group-hover:opacity-100 transition"></div>
          </div>
          <h3 class="text-xl font-semibold group-hover:text-gray-600 transition">Dashboard Interface</h3>
          <p class="text-gray-500 mt-1">Product Design, UI</p>
        </a>
      </div>
    </div>
  </section>

  <!-- About -->
  <section id="about" class="py-24 px-6 bg-gray-50">
    <div class="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
      <div class="aspect-square bg-gradient-to-br from-gray-200 to-gray-300 rounded-3xl"></div>
      <div>
        <h2 class="text-3xl font-bold mb-6">About Me</h2>
        <p class="text-gray-600 mb-4">
          I'm a designer and developer with over 8 years of experience creating digital products for startups and established companies alike.
        </p>
        <p class="text-gray-600 mb-8">
          My approach combines clean aesthetics with functional design, always keeping the end user in mind. I believe great design should be invisible – it should just work.
        </p>
        <div class="space-y-4">
          <div class="flex items-center gap-4">
            <span class="text-gray-500 w-24">Experience</span>
            <span class="font-medium">8+ years</span>
          </div>
          <div class="flex items-center gap-4">
            <span class="text-gray-500 w-24">Location</span>
            <span class="font-medium">San Francisco, CA</span>
          </div>
          <div class="flex items-center gap-4">
            <span class="text-gray-500 w-24">Availability</span>
            <span class="font-medium text-emerald-600">Open to projects</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Contact -->
  <section id="contact" class="py-24 px-6">
    <div class="max-w-2xl mx-auto text-center">
      <h2 class="text-3xl font-bold mb-4">Let's work together</h2>
      <p class="text-gray-600 mb-12">Have a project in mind? I'd love to hear about it.</p>
      <form class="space-y-6 text-left">
        <div class="grid md:grid-cols-2 gap-6">
          <input type="text" placeholder="Name" class="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400">
          <input type="email" placeholder="Email" class="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400">
        </div>
        <textarea placeholder="Tell me about your project" rows="5" class="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400"></textarea>
        <button type="submit" class="w-full bg-gray-900 text-white py-4 rounded-lg font-medium hover:bg-gray-800 transition">Send Message</button>
      </form>
    </div>
  </section>

  <!-- Footer -->
  <footer class="py-8 px-6 border-t border-gray-100">
    <div class="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <p class="text-gray-500">© 2025 John Doe. All rights reserved.</p>
      <div class="flex gap-6">
        <a href="#" class="text-gray-500 hover:text-gray-900 transition">Twitter</a>
        <a href="#" class="text-gray-500 hover:text-gray-900 transition">LinkedIn</a>
        <a href="#" class="text-gray-500 hover:text-gray-900 transition">Dribbble</a>
      </div>
    </div>
  </footer>
</body>
</html>`,
  },

  "restaurant-menu": {
    id: "restaurant-menu",
    name: "Restaurant & Menu",
    description: "Elegant restaurant website with menu display",
    category: "Business",
    tags: ["Restaurant", "Food", "Menu"],
    prompt: "An elegant restaurant website with menu display, online reservations, gallery, and contact information",
    brandSettings: {
      accentColor: "#EA580C",
      font: "inter",
      tone: "friendly",
    },
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>La Maison - Fine Dining Restaurant</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
  <style>
    .font-serif { font-family: 'Playfair Display', serif; }
    .font-sans { font-family: 'Inter', sans-serif; }
  </style>
</head>
<body class="bg-stone-50 font-sans text-stone-800">
  <!-- Navigation -->
  <nav class="fixed top-0 left-0 right-0 z-50 bg-stone-50/90 backdrop-blur-md">
    <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
      <a href="#" class="font-serif text-2xl font-bold text-stone-900">La Maison</a>
      <div class="hidden md:flex items-center gap-8">
        <a href="#menu" class="text-stone-600 hover:text-stone-900 transition">Menu</a>
        <a href="#about" class="text-stone-600 hover:text-stone-900 transition">About</a>
        <a href="#gallery" class="text-stone-600 hover:text-stone-900 transition">Gallery</a>
        <a href="#contact" class="text-stone-600 hover:text-stone-900 transition">Contact</a>
      </div>
      <a href="#reservation" class="bg-orange-600 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-orange-700 transition">Reserve a Table</a>
    </div>
  </nav>

  <!-- Hero -->
  <section class="min-h-screen flex items-center px-6 pt-20 bg-gradient-to-br from-stone-100 to-orange-50">
    <div class="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
      <div>
        <p class="text-orange-600 font-medium mb-4">Welcome to La Maison</p>
        <h1 class="font-serif text-5xl md:text-7xl font-bold text-stone-900 leading-tight">
          Where Every Meal is a <span class="text-orange-600">Celebration</span>
        </h1>
        <p class="mt-6 text-xl text-stone-600">
          Experience exquisite French cuisine crafted with passion and the finest ingredients, served in an elegant atmosphere.
        </p>
        <div class="mt-10 flex flex-wrap gap-4">
          <a href="#menu" class="bg-orange-600 text-white px-8 py-4 rounded-full font-medium hover:bg-orange-700 transition">Explore Menu</a>
          <a href="#reservation" class="border-2 border-stone-900 text-stone-900 px-8 py-4 rounded-full font-medium hover:bg-stone-900 hover:text-white transition">Book a Table</a>
        </div>
        <div class="mt-12 flex gap-8">
          <div>
            <p class="text-3xl font-serif font-bold text-stone-900">15+</p>
            <p class="text-stone-500">Years of Excellence</p>
          </div>
          <div>
            <p class="text-3xl font-serif font-bold text-stone-900">50k+</p>
            <p class="text-stone-500">Happy Guests</p>
          </div>
          <div>
            <p class="text-3xl font-serif font-bold text-stone-900">⭐ 4.9</p>
            <p class="text-stone-500">Rating</p>
          </div>
        </div>
      </div>
      <div class="relative">
        <div class="aspect-square bg-gradient-to-br from-orange-200 to-amber-300 rounded-full"></div>
        <div class="absolute inset-8 bg-gradient-to-br from-orange-400 to-red-500 rounded-full opacity-60"></div>
      </div>
    </div>
  </section>

  <!-- Menu Section -->
  <section id="menu" class="py-24 px-6">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <p class="text-orange-600 font-medium mb-2">Our Offerings</p>
        <h2 class="font-serif text-4xl md:text-5xl font-bold text-stone-900">Signature Dishes</h2>
      </div>
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div class="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition group">
          <div class="aspect-[4/3] bg-gradient-to-br from-amber-100 to-orange-200 rounded-xl mb-4 group-hover:scale-105 transition"></div>
          <div class="flex justify-between items-start">
            <div>
              <h3 class="font-serif text-xl font-semibold text-stone-900">Coq au Vin</h3>
              <p class="text-stone-500 mt-1">Braised chicken in red wine</p>
            </div>
            <span class="text-orange-600 font-semibold">$42</span>
          </div>
        </div>
        <div class="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition group">
          <div class="aspect-[4/3] bg-gradient-to-br from-red-100 to-rose-200 rounded-xl mb-4 group-hover:scale-105 transition"></div>
          <div class="flex justify-between items-start">
            <div>
              <h3 class="font-serif text-xl font-semibold text-stone-900">Beef Bourguignon</h3>
              <p class="text-stone-500 mt-1">Slow-cooked beef stew</p>
            </div>
            <span class="text-orange-600 font-semibold">$48</span>
          </div>
        </div>
        <div class="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition group">
          <div class="aspect-[4/3] bg-gradient-to-br from-yellow-100 to-amber-200 rounded-xl mb-4 group-hover:scale-105 transition"></div>
          <div class="flex justify-between items-start">
            <div>
              <h3 class="font-serif text-xl font-semibold text-stone-900">Crème Brûlée</h3>
              <p class="text-stone-500 mt-1">Classic French dessert</p>
            </div>
            <span class="text-orange-600 font-semibold">$16</span>
          </div>
        </div>
      </div>
      <div class="text-center mt-12">
        <a href="#" class="inline-flex items-center gap-2 text-orange-600 font-medium hover:text-orange-700 transition">
          View Full Menu
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
        </a>
      </div>
    </div>
  </section>

  <!-- Reservation -->
  <section id="reservation" class="py-24 px-6 bg-stone-900">
    <div class="max-w-3xl mx-auto text-center">
      <p class="text-orange-400 font-medium mb-2">Make a Reservation</p>
      <h2 class="font-serif text-4xl md:text-5xl font-bold text-white mb-12">Book Your Table</h2>
      <form class="grid md:grid-cols-2 gap-6">
        <input type="text" placeholder="Your Name" class="w-full px-6 py-4 bg-stone-800 text-white border border-stone-700 rounded-xl focus:outline-none focus:border-orange-500 placeholder-stone-500">
        <input type="email" placeholder="Email Address" class="w-full px-6 py-4 bg-stone-800 text-white border border-stone-700 rounded-xl focus:outline-none focus:border-orange-500 placeholder-stone-500">
        <input type="date" class="w-full px-6 py-4 bg-stone-800 text-white border border-stone-700 rounded-xl focus:outline-none focus:border-orange-500">
        <select class="w-full px-6 py-4 bg-stone-800 text-white border border-stone-700 rounded-xl focus:outline-none focus:border-orange-500">
          <option>Number of Guests</option>
          <option>2 Guests</option>
          <option>4 Guests</option>
          <option>6 Guests</option>
          <option>8+ Guests</option>
        </select>
        <button type="submit" class="md:col-span-2 bg-orange-600 text-white py-4 rounded-xl font-semibold hover:bg-orange-700 transition">Reserve Now</button>
      </form>
    </div>
  </section>

  <!-- Footer -->
  <footer class="py-12 px-6 bg-stone-100">
    <div class="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
      <div>
        <h3 class="font-serif text-2xl font-bold text-stone-900 mb-4">La Maison</h3>
        <p class="text-stone-600">Experience the finest French cuisine in an elegant setting.</p>
      </div>
      <div>
        <h4 class="font-semibold text-stone-900 mb-4">Hours</h4>
        <p class="text-stone-600">Mon - Fri: 5pm - 11pm</p>
        <p class="text-stone-600">Sat - Sun: 12pm - 11pm</p>
      </div>
      <div>
        <h4 class="font-semibold text-stone-900 mb-4">Contact</h4>
        <p class="text-stone-600">123 Gourmet Street</p>
        <p class="text-stone-600">San Francisco, CA 94102</p>
        <p class="text-stone-600 mt-2">(415) 555-0123</p>
      </div>
      <div>
        <h4 class="font-semibold text-stone-900 mb-4">Follow Us</h4>
        <div class="flex gap-4">
          <a href="#" class="text-stone-600 hover:text-orange-600 transition">Instagram</a>
          <a href="#" class="text-stone-600 hover:text-orange-600 transition">Facebook</a>
        </div>
      </div>
    </div>
    <div class="max-w-7xl mx-auto mt-12 pt-8 border-t border-stone-200 text-center text-stone-500">
      © 2025 La Maison. All rights reserved.
    </div>
  </footer>
</body>
</html>`,
  },
};

export function getTemplate(id: string): TemplateData | undefined {
  return templates[id];
}

export function getAllTemplates(): TemplateData[] {
  return Object.values(templates);
}
