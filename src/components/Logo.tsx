"use client";

export function Logo({ className = "", size = "md" }: { className?: string; size?: "sm" | "md" | "lg" }) {
  const dims = { sm: 36, md: 48, lg: 72 };
  const d = dims[size];
  const textScale = size === "sm" ? 0.85 : size === "lg" ? 1.2 : 1;

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* SVG Mark */}
      <svg
        width={d}
        height={d}
        viewBox="0 0 72 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="logoGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e8d08a" />
            <stop offset="50%" stopColor="#c9a84c" />
            <stop offset="100%" stopColor="#9a7a2e" />
          </linearGradient>
          <linearGradient id="logoGoldShine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#c9a84c" />
            <stop offset="50%" stopColor="#e8d08a" />
            <stop offset="100%" stopColor="#c9a84c" />
          </linearGradient>
        </defs>

        <circle cx="36" cy="36" r="34" fill="rgba(201,168,76,0.06)" stroke="url(#logoGold)" strokeWidth="0.5" />

        <g opacity="0.25">
          <polygon
            points="36,10 39,20 49,17 46,27 56,30 48,37 56,44 46,47 49,57 39,54 36,64 33,54 23,57 26,47 16,44 24,37 16,30 26,27 23,17 33,20"
            fill="none"
            stroke="url(#logoGold)"
            strokeWidth="0.7"
          />
        </g>

        <path
          d="M22 44 C22 32 28 24 36 22 C44 24 50 32 50 44"
          stroke="url(#logoGold)"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="36" cy="21" r="2.5" fill="url(#logoGold)" />

        <rect x="19" y="34" width="5" height="14" rx="1" fill="url(#logoGold)" opacity="0.8" />
        <path d="M18 34 L21.5 26 L25 34Z" fill="url(#logoGold)" />
        <circle cx="21.5" cy="25.5" r="1.5" fill="url(#logoGold)" />

        <rect x="48" y="34" width="5" height="14" rx="1" fill="url(#logoGold)" opacity="0.8" />
        <path d="M47 34 L50.5 26 L54 34Z" fill="url(#logoGold)" />
        <circle cx="50.5" cy="25.5" r="1.5" fill="url(#logoGold)" />

        <rect x="22" y="44" width="28" height="12" rx="1" fill="url(#logoGold)" opacity="0.15" stroke="url(#logoGold)" strokeWidth="1" />
        <path d="M33 56 L33 50 A3 4 0 0 1 39 50 L39 56" fill="url(#logoGold)" opacity="0.5" />
        <path d="M25 52 L25 50 A2 2 0 0 1 29 50 L29 52" fill="none" stroke="url(#logoGold)" strokeWidth="0.8" />
        <path d="M43 52 L43 50 A2 2 0 0 1 47 50 L47 52" fill="none" stroke="url(#logoGold)" strokeWidth="0.8" />

        <line x1="16" y1="56" x2="56" y2="56" stroke="url(#logoGoldShine)" strokeWidth="1.5" />

        <g transform="translate(36, 36) scale(0.5)" opacity="0.6">
          <polygon points="0,-8 2.8,-2.8 8,0 2.8,2.8 0,8 -2.8,2.8 -8,0 -2.8,-2.8" fill="url(#logoGold)" />
        </g>
      </svg>

      {/* Text */}
      <div className="flex flex-col" style={{ transform: `scale(${textScale})`, transformOrigin: "left center" }}>
        <span
          className="font-display font-semibold leading-none tracking-wide"
          style={{ color: "#c9a84c", fontSize: size === "sm" ? "1rem" : size === "lg" ? "1.6rem" : "1.25rem" }}
        >
          Gulzare Habib
        </span>
        <span
          className="font-body tracking-widest uppercase"
          style={{
            color: "rgba(201,168,76,0.65)",
            fontSize: size === "sm" ? "0.45rem" : size === "lg" ? "0.65rem" : "0.55rem",
            letterSpacing: "0.2em",
            marginTop: "2px",
          }}
        >
          Crawley Central Mosque
        </span>
      </div>
    </div>
  );
}
