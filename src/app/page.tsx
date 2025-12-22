import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUserId } from "@/lib/context";

export default async function Home() {
  // Redirect logged-in users to dashboard
  const userId = await getCurrentUserId();
  if (userId) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="font-semibold text-gray-900">PromptSite</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Features</Link>
            <Link href="#how-it-works" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">How it works</Link>
            <Link href="#templates" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Templates</Link>
            <Link href="#pricing" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Pricing</Link>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/sign-in" className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">
              Sign in
            </Link>
            <Link
              href="/sign-up"
              className="h-9 px-4 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors flex items-center"
            >
              Get started free
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-50 rounded-full text-sm text-emerald-700 font-medium mb-6">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                AI-Powered Website Builder
              </div>

              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight tracking-tight">
                Build Websites
                <span className="block text-emerald-600">for the Future</span>
              </h1>

              <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-lg">
                Create stunning, professional websites in minutes with AI. Just describe what you want,
                and watch your vision come to life. No coding required.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/sign-up"
                  className="h-12 px-6 bg-emerald-600 text-white font-medium rounded-xl hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/25"
                >
                  Start building free
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
                <Link
                  href="#how-it-works"
                  className="h-12 px-6 border border-gray-200 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Watch demo
                </Link>
              </div>

              {/* Stats */}
              <div className="mt-12 flex gap-10">
                <div>
                  <div className="text-3xl font-bold text-gray-900">50K+</div>
                  <div className="text-sm text-gray-500 mt-1">Websites created</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">12K</div>
                  <div className="text-sm text-gray-500 mt-1">Happy users</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">99%</div>
                  <div className="text-sm text-gray-500 mt-1">Satisfaction</div>
                </div>
              </div>
            </div>

            {/* Right - Hero Image */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-gray-900/10 animate-pulse-glow">
                <div className="aspect-[4/3] bg-gradient-to-br from-emerald-100 via-teal-50 to-cyan-100 relative">
                  {/* Browser mockup */}
                  <div className="absolute inset-4 bg-white rounded-xl shadow-xl overflow-hidden">
                    <div className="h-8 bg-gray-100 flex items-center gap-2 px-4">
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400"></div>
                      </div>
                      <div className="flex-1 mx-4">
                        <div className="h-5 bg-gray-200 rounded-md w-full max-w-xs"></div>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="h-6 bg-gray-100 rounded w-1/3 mb-4"></div>
                      <div className="h-4 bg-gray-100 rounded w-2/3 mb-2"></div>
                      <div className="h-4 bg-gray-100 rounded w-1/2 mb-4"></div>
                      <div className="morph-grid-wrapper">
                        <div className="bg-gradient-to-br from-emerald-300 to-teal-400 morph-box-1 shadow-lg"></div>
                        <div className="bg-gradient-to-br from-blue-300 to-indigo-400 morph-box-2 shadow-lg"></div>
                        <div className="bg-gradient-to-br from-amber-300 to-orange-400 morph-box-3 shadow-lg"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-emerald-500 rounded-2xl opacity-20 animate-float"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-teal-500 rounded-full opacity-10 animate-float-reverse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Logos Section */}
      <section className="py-12 border-y border-gray-100 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-sm text-gray-500 mb-8">Trusted by teams at innovative companies</p>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6 opacity-60">
            {["Vercel", "Stripe", "Linear", "Notion", "Figma", "Framer"].map((company) => (
              <div key={company} className="text-xl font-semibold text-gray-400">{company}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
              Focusing on quality, <span className="text-gray-400">we</span>
              <br />
              <span className="text-gray-400">maintain customer trust.</span>
            </h2>
            <p className="mt-4 text-gray-600">
              Everything you need to create professional websites without writing a single line of code.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                ),
                title: "AI-Powered",
                description: "Describe your vision in plain English. Our AI transforms your words into stunning websites."
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                  </svg>
                ),
                title: "Beautiful Templates",
                description: "Start with professionally designed templates and customize them to match your brand."
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                ),
                title: "Fully Responsive",
                description: "Every website looks perfect on desktop, tablet, and mobile devices automatically."
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                ),
                title: "SEO Optimized",
                description: "Built-in SEO best practices help your website rank higher in search results."
              }
            ].map((feature, idx) => (
              <div key={idx} className="group p-6 rounded-2xl bg-white border border-gray-100 hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-100/50 transition-all">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4 group-hover:bg-emerald-100 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                We offer quality, <span className="text-emerald-600">with the</span>
                <br />
                <span className="text-emerald-600">best materials and service.</span>
              </h2>
              <p className="text-gray-600 mb-8">
                Our AI understands your needs and creates pixel-perfect websites that convert visitors into customers.
              </p>

              <div className="space-y-4">
                {[
                  { title: "Describe your website", desc: "Tell us what you want in plain English" },
                  { title: "AI generates your site", desc: "Watch as your website comes to life in seconds" },
                  { title: "Customize and launch", desc: "Fine-tune the details and publish instantly" },
                ].map((step, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-semibold shrink-0">
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{step.title}</h4>
                      <p className="text-sm text-gray-600">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Image Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-emerald-200 to-teal-300 overflow-hidden">
                  <div className="w-full h-full bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.15%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] flex items-center justify-center">
                    <div className="bg-white/90 backdrop-blur rounded-xl p-4 shadow-lg">
                      <div className="text-2xl font-bold text-emerald-600">AI</div>
                    </div>
                  </div>
                </div>
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-blue-200 to-indigo-300"></div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-amber-200 to-orange-300"></div>
                <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-purple-200 to-pink-300"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Templates Section */}
      <section id="templates" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
              Trusted service, <span className="text-gray-400">for your</span>
              <br />
              <span className="text-gray-400">various needs.</span>
            </h2>
            <p className="mt-4 text-gray-600">
              Choose from our collection of professionally designed templates, or let AI create something unique for you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              {[
                { icon: "🏢", title: "Business & Corporate", desc: "Professional templates for companies and enterprises" },
                { icon: "🛍️", title: "E-commerce & Stores", desc: "Beautiful storefronts to sell your products online" },
                { icon: "📝", title: "Portfolios & Blogs", desc: "Showcase your work and share your thoughts" },
                { icon: "🎨", title: "Creative & Agency", desc: "Bold designs for creative professionals" },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer group">
                  <div className="text-3xl">{item.icon}</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors">{item.title}</h4>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                  <svg className="w-5 h-5 text-gray-300 group-hover:text-emerald-600 ml-auto self-center transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              ))}
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl shadow-gray-900/10">
                <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 p-6">
                  <div className="bg-white rounded-xl h-full shadow-lg p-4">
                    <div className="h-4 bg-gray-100 rounded w-1/4 mb-4"></div>
                    <div className="h-24 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-lg mb-4"></div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="h-20 bg-gray-100 rounded-lg"></div>
                      <div className="h-20 bg-gray-100 rounded-lg"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
              See how we solve
              <br />
              <span className="text-emerald-600">problems,</span> <span className="text-gray-400">not on target</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "from-rose-200 to-pink-300",
              "from-amber-200 to-yellow-300",
              "from-emerald-200 to-teal-300",
              "from-blue-200 to-indigo-300",
            ].map((gradient, idx) => (
              <div
                key={idx}
                className={`aspect-square rounded-2xl bg-gradient-to-br ${gradient} hover:scale-105 transition-transform cursor-pointer shadow-lg`}
              ></div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-4 mt-4">
            {[
              "from-purple-200 to-violet-300",
              "from-cyan-200 to-sky-300",
              "from-lime-200 to-green-300",
            ].map((gradient, idx) => (
              <div
                key={idx}
                className={`aspect-[16/9] rounded-2xl bg-gradient-to-br ${gradient} hover:scale-105 transition-transform cursor-pointer shadow-lg`}
              ></div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            It&apos;s time to build amazing websites
            <br />
            <span className="text-emerald-400">with AI-powered design</span>
          </h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Join thousands of creators, entrepreneurs, and businesses who are building the future of the web with PromptSite.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/sign-up"
              className="h-12 px-8 bg-emerald-500 text-white font-medium rounded-xl hover:bg-emerald-400 transition-colors flex items-center justify-center gap-2"
            >
              Get started for free
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
            <Link
              href="/sign-in"
              className="h-12 px-8 border border-gray-700 text-white font-medium rounded-xl hover:bg-gray-800 transition-colors flex items-center justify-center"
            >
              Sign in to your account
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-gray-900 border-t border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="font-semibold text-white">PromptSite</span>
            </div>

            <div className="flex items-center gap-6 text-sm text-gray-400">
              <Link href="#" className="hover:text-white transition-colors">Terms</Link>
              <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
              <Link href="#" className="hover:text-white transition-colors">Contact</Link>
            </div>

            <div className="text-sm text-gray-500">
              © 2024 PromptSite. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
