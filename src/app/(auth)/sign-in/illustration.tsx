export function SignInIllustration() {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-md"
    >
      {/* Background circle */}
      <circle cx="200" cy="200" r="160" fill="#dbeafe" fillOpacity="0.5" />
      <circle cx="200" cy="200" r="120" fill="#bfdbfe" fillOpacity="0.4" />

      {/* Chat bubble - top left */}
      <g transform="translate(80, 100)">
        <rect x="0" y="0" width="80" height="45" rx="8" fill="#2563eb" />
        <circle cx="20" cy="22" r="5" fill="white" fillOpacity="0.8" />
        <circle cx="40" cy="22" r="5" fill="white" fillOpacity="0.8" />
        <circle cx="60" cy="22" r="5" fill="white" fillOpacity="0.8" />
        {/* Tail */}
        <path d="M10 45 L0 60 L25 45" fill="#2563eb" />
      </g>

      {/* Browser window - main */}
      <g transform="translate(120, 140)">
        {/* Window frame */}
        <rect x="0" y="0" width="180" height="140" rx="8" fill="white" stroke="#e2e8f0" strokeWidth="2" />

        {/* Title bar */}
        <rect x="0" y="0" width="180" height="28" rx="8" fill="#f8fafc" />
        <rect x="0" y="20" width="180" height="8" fill="#f8fafc" />

        {/* Window dots */}
        <circle cx="16" cy="14" r="4" fill="#94a3b8" />
        <circle cx="30" cy="14" r="4" fill="#94a3b8" />
        <circle cx="44" cy="14" r="4" fill="#94a3b8" />

        {/* Content - header bar */}
        <rect x="12" y="38" width="156" height="20" rx="4" fill="#2563eb" />

        {/* Content - hero section */}
        <rect x="12" y="66" width="80" height="8" rx="2" fill="#e2e8f0" />
        <rect x="12" y="80" width="60" height="6" rx="2" fill="#e2e8f0" />

        {/* Content - image placeholder */}
        <rect x="100" y="66" width="68" height="50" rx="4" fill="#dbeafe" />

        {/* Content - bottom section */}
        <rect x="12" y="100" width="40" height="24" rx="4" fill="#2563eb" />
        <rect x="58" y="106" width="30" height="6" rx="2" fill="#e2e8f0" />
        <rect x="58" y="116" width="25" height="6" rx="2" fill="#e2e8f0" />
      </g>

      {/* Small chat bubble - bottom right */}
      <g transform="translate(260, 270)">
        <rect x="0" y="0" width="60" height="35" rx="6" fill="#f1f5f9" stroke="#e2e8f0" strokeWidth="1" />
        <rect x="10" y="10" width="40" height="4" rx="2" fill="#cbd5e1" />
        <rect x="10" y="20" width="30" height="4" rx="2" fill="#cbd5e1" />
        {/* Tail */}
        <path d="M50 35 L60 48 L40 35" fill="#f1f5f9" stroke="#e2e8f0" strokeWidth="1" />
      </g>

      {/* Decorative dots */}
      <circle cx="100" cy="280" r="4" fill="#2563eb" fillOpacity="0.3" />
      <circle cx="320" cy="140" r="3" fill="#2563eb" fillOpacity="0.4" />
      <circle cx="340" cy="200" r="5" fill="#2563eb" fillOpacity="0.2" />
      <circle cx="80" cy="180" r="3" fill="#2563eb" fillOpacity="0.3" />
    </svg>
  );
}
