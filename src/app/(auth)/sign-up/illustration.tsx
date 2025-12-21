export function SignUpIllustration() {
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

      {/* Rocket - symbolizing getting started */}
      <g transform="translate(90, 80)">
        <path
          d="M30 60 L45 20 L60 60 Z"
          fill="#2563eb"
        />
        <rect x="35" y="55" width="20" height="25" rx="4" fill="#2563eb" />
        <circle cx="45" cy="45" r="8" fill="white" />
        <circle cx="45" cy="45" r="4" fill="#2563eb" />
        {/* Flames */}
        <path d="M38 80 L45 95 L52 80" fill="#f97316" />
        <path d="M40 80 L45 90 L50 80" fill="#fbbf24" />
      </g>

      {/* User profile card */}
      <g transform="translate(130, 130)">
        {/* Card frame */}
        <rect x="0" y="0" width="160" height="150" rx="12" fill="white" stroke="#e2e8f0" strokeWidth="2" />

        {/* Avatar circle */}
        <circle cx="80" cy="45" r="28" fill="#dbeafe" />
        <circle cx="80" cy="40" r="12" fill="#2563eb" />
        <ellipse cx="80" cy="62" rx="16" ry="10" fill="#2563eb" />

        {/* Name field */}
        <rect x="20" y="85" width="120" height="12" rx="4" fill="#f1f5f9" />
        <rect x="25" y="88" width="60" height="6" rx="2" fill="#cbd5e1" />

        {/* Email field */}
        <rect x="20" y="105" width="120" height="12" rx="4" fill="#f1f5f9" />
        <rect x="25" y="108" width="80" height="6" rx="2" fill="#cbd5e1" />

        {/* Button */}
        <rect x="20" y="125" width="120" height="16" rx="6" fill="#2563eb" />
      </g>

      {/* Checkmark badge */}
      <g transform="translate(270, 140)">
        <circle cx="20" cy="20" r="20" fill="#22c55e" />
        <path
          d="M12 20 L18 26 L28 14"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>

      {/* Stars decoration */}
      <g transform="translate(280, 220)">
        <path
          d="M10 0 L12 7 L20 7 L14 12 L16 20 L10 15 L4 20 L6 12 L0 7 L8 7 Z"
          fill="#fbbf24"
        />
      </g>
      <g transform="translate(90, 250)">
        <path
          d="M8 0 L10 6 L16 6 L11 10 L13 16 L8 12 L3 16 L5 10 L0 6 L6 6 Z"
          fill="#2563eb"
          fillOpacity="0.4"
        />
      </g>

      {/* Decorative dots */}
      <circle cx="100" cy="300" r="4" fill="#2563eb" fillOpacity="0.3" />
      <circle cx="320" cy="100" r="3" fill="#2563eb" fillOpacity="0.4" />
      <circle cx="340" cy="280" r="5" fill="#2563eb" fillOpacity="0.2" />
      <circle cx="70" cy="170" r="3" fill="#2563eb" fillOpacity="0.3" />

      {/* Plus icons */}
      <g transform="translate(310, 180)">
        <rect x="8" y="0" width="4" height="20" rx="2" fill="#2563eb" fillOpacity="0.3" />
        <rect x="0" y="8" width="20" height="4" rx="2" fill="#2563eb" fillOpacity="0.3" />
      </g>
      <g transform="translate(70, 120)">
        <rect x="6" y="0" width="3" height="15" rx="1.5" fill="#2563eb" fillOpacity="0.2" />
        <rect x="0" y="6" width="15" height="3" rx="1.5" fill="#2563eb" fillOpacity="0.2" />
      </g>
    </svg>
  );
}
