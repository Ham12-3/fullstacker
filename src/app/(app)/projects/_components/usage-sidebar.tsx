interface UsageSidebarProps {
  tokens: { used: number; total: number };
  buildMinutes: { used: number; total: number };
  teamMembers: { name: string; avatar?: string }[];
}

export function UsageSidebar({ tokens, buildMinutes, teamMembers }: UsageSidebarProps) {
  return (
    <aside className="w-64 shrink-0 border-l border-[#e2e8f0] bg-white p-5">
      <h3 className="text-sm font-semibold text-[#1e293b]">Usage</h3>

      {/* Tokens */}
      <div className="mt-4">
        <div className="flex items-center justify-between text-xs">
          <span className="text-[#64748b]">Tokens</span>
          <span className="font-medium text-[#1e293b]">
            {formatNumber(tokens.used)} / {formatNumber(tokens.total)}
          </span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#e2e8f0]">
          <div
            className="h-full rounded-full bg-[#2563eb]"
            style={{ width: `${Math.min((tokens.used / tokens.total) * 100, 100)}%` }}
          />
        </div>
      </div>

      {/* Build minutes */}
      <div className="mt-5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-[#64748b]">Build minutes</span>
          <span className="font-medium text-[#1e293b]">
            {buildMinutes.used} / {buildMinutes.total}
          </span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#e2e8f0]">
          <div
            className="h-full rounded-full bg-[#2563eb]"
            style={{ width: `${Math.min((buildMinutes.used / buildMinutes.total) * 100, 100)}%` }}
          />
        </div>
      </div>

      {/* Team members */}
      <div className="mt-8">
        <div className="flex -space-x-2">
          {teamMembers.slice(0, 5).map((member, i) => (
            <div
              key={member.name}
              className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#e2e8f0] text-xs font-medium text-[#64748b]"
              title={member.name}
              style={{ zIndex: teamMembers.length - i }}
            >
              {member.avatar || getInitials(member.name)}
            </div>
          ))}
          {teamMembers.length > 5 && (
            <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#f1f5f9] text-xs font-medium text-[#64748b]">
              +{teamMembers.length - 5}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

function formatNumber(num: number): string {
  if (num >= 1000) {
    return `${(num / 1000).toFixed(0)}k`;
  }
  return num.toString();
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}
