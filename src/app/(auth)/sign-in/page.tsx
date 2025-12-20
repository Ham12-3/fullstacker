"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { SignInIllustration } from "./illustration";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState("");

  const handleSignIn = () => {
    setError("");
    if (!email || !password) {
      setError("Please enter your email and password");
      return;
    }
    startTransition(async () => {
      await new Promise((r) => setTimeout(r, 400));
      router.push("/projects");
    });
  };

  const handleGoogleSignIn = () => {
    startTransition(async () => {
      await new Promise((r) => setTimeout(r, 400));
      router.push("/projects");
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f8fafc]">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2 text-sm">
          <span className="font-semibold text-[#2563eb]">PromptSite</span>
          <span className="text-[#cbd5e1]">|</span>
          <span className="text-[#64748b]">Acme Studio</span>
        </div>
        <Link
          href="#"
          className="text-sm text-[#2563eb] hover:underline"
        >
          Need help?
        </Link>
      </header>

      {/* Main content */}
      <main className="flex flex-1 items-center justify-center px-6 py-8">
        <div className="grid w-full max-w-5xl grid-cols-1 items-center gap-12 md:grid-cols-2">
          {/* Left side - Illustration */}
          <div className="flex items-center justify-center">
            <SignInIllustration />
          </div>

          {/* Right side - Sign in form */}
          <div className="flex flex-col">
            <h1 className="text-3xl font-semibold text-[#1e293b]">Sign in</h1>

            <div className="mt-8 space-y-5">
              {/* Email field */}
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-[#1e293b]"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11 w-full rounded-lg border border-[#e2e8f0] bg-white px-4 text-sm outline-none transition-all focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/20"
                  placeholder="you@example.com"
                />
              </div>

              {/* Password field */}
              <div className="space-y-2">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-[#1e293b]"
                >
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11 w-full rounded-lg border border-[#e2e8f0] bg-white px-4 text-sm outline-none transition-all focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/20"
                />
              </div>

              {/* Error message */}
              {error && (
                <p className="text-sm text-red-500">{error}</p>
              )}

              {/* Sign in button */}
              <button
                onClick={handleSignIn}
                disabled={isPending}
                className="h-11 w-full rounded-lg bg-[#2563eb] text-sm font-medium text-white transition-colors hover:bg-[#1d4ed8] disabled:opacity-60"
              >
                {isPending ? "Signing in..." : "Sign in"}
              </button>

              {/* Google sign in button */}
              <button
                onClick={handleGoogleSignIn}
                disabled={isPending}
                className="flex h-11 w-full items-center justify-center gap-3 rounded-lg border border-[#e2e8f0] bg-white text-sm font-medium text-[#2563eb] transition-colors hover:bg-[#f8fafc] disabled:opacity-60"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Continue with Google
              </button>

              {/* Links */}
              <div className="flex items-center justify-between text-sm">
                <Link
                  href="#"
                  className="text-[#2563eb] hover:underline"
                >
                  Forgot password
                </Link>
                <Link
                  href="#"
                  className="text-[#2563eb] hover:underline"
                >
                  Create an account
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="flex items-center justify-center gap-6 py-6 text-sm text-[#64748b]">
        <Link href="#" className="hover:text-[#1e293b]">
          Terms
        </Link>
        <span className="text-[#cbd5e1]">|</span>
        <Link href="#" className="hover:text-[#1e293b]">
          Privacy
        </Link>
        <span className="text-[#cbd5e1]">|</span>
        <Link href="#" className="hover:text-[#1e293b]">
          Status
        </Link>
      </footer>
    </div>
  );
}
