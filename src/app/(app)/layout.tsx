import { redirect } from "next/navigation";
import { getCurrentOrgId, getCurrentUserId, getCurrentUser } from "@/lib/context";
import { getMembership, listOrgsForUser } from "@/lib/store";
import { Sidebar } from "./_components/sidebar";
import { UserDropdown } from "./_components/user-dropdown";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const userId = await getCurrentUserId();

  // Redirect to sign-in if not authenticated
  if (!userId) {
    redirect("/sign-in");
  }

  const user = await getCurrentUser();
  const orgs = userId ? listOrgsForUser(userId) : [];
  const currentOrgId = await getCurrentOrgId();
  const currentOrg = orgs.find((o) => o.id === currentOrgId);
  const role = currentOrgId && userId ? getMembership(userId, currentOrgId)?.role : undefined;

  return (
    <div className="guide-lines-dotted flex min-h-screen bg-[#f8fafc]">
      {/* Left Sidebar */}
      <Sidebar currentOrgId={currentOrgId ?? undefined} orgName={currentOrg?.name} />

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        {/* Header */}
        <header className="flex h-14 items-center justify-between border-b border-[#e2e8f0] bg-white/80 backdrop-blur-sm px-6">
          <div className="flex flex-1 items-center gap-4">
            <div className="relative max-w-md flex-1">
              <svg
                className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94a3b8]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                type="text"
                placeholder="Search"
                className="h-9 w-full rounded-lg border border-[#e2e8f0] bg-white pl-10 pr-4 text-sm outline-none transition-all placeholder:text-[#94a3b8] focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/20"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            {/* Notification bell */}
            <button className="flex h-9 w-9 items-center justify-center rounded-lg text-[#64748b] hover:bg-[#f1f5f9]">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
            </button>
            {/* User dropdown */}
            <UserDropdown
              user={user ? { name: user.name, email: user.email } : null}
              orgName={currentOrg?.name}
            />
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto content-guide-lines">{children}</main>
      </div>
    </div>
  );
}
