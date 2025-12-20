import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-6">
      <main className="w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-8">
        <div className="flex flex-col gap-3">
          <div className="text-xs font-medium text-zinc-500">Fullstacker</div>
          <h1 className="text-3xl font-semibold tracking-tight">
            Collaboration app + secure build platform
          </h1>
          <p className="text-sm text-zinc-600">
            This repo contains the starting UI shell for organisations, projects, a builder
            workspace, publishing, and admin.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/projects"
            className="inline-flex h-10 items-center justify-center rounded-md bg-zinc-900 px-4 text-sm font-medium text-white hover:bg-zinc-800"
          >
            Open dashboard
          </Link>
          <Link
            href="/sign-in"
            className="inline-flex h-10 items-center justify-center rounded-md border border-zinc-200 bg-white px-4 text-sm font-medium hover:bg-zinc-50"
          >
            Sign in
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 text-sm text-zinc-700 sm:grid-cols-2">
          <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4">
            <div className="font-semibold text-zinc-900">Collaboration</div>
            <div className="mt-1">Projects, teams, roles, and audit logs.</div>
          </div>
          <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4">
            <div className="font-semibold text-zinc-900">Build platform</div>
            <div className="mt-1">Workspace, previews, releases, and environments.</div>
          </div>
        </div>
      </main>
    </div>
  );
}
