"use client";

export function IslamicPatternBg({ opacity = 0.04, animate = false }: { opacity?: number; animate?: boolean }) {
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      <svg
        className={`absolute w-full h-full ${animate ? "animate-pattern-drift" : ""}`}
        style={{ opacity, minWidth: "200%", minHeight: "200%" }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="islamic-star" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
            <g fill="none" stroke="#c9a84c" strokeWidth="0.6">
              <polygon points="40,4 49,16 62,10 60,24 74,27 66,38 74,49 60,52 62,66 49,60 40,72 31,60 18,66 20,52 6,49 14,38 6,27 20,24 18,10 31,16" />
              <polygon points="40,18 45,26 54,22 52,31 61,33 56,40 61,47 52,49 54,58 45,54 40,62 35,54 26,58 28,49 19,47 24,40 19,33 28,31 26,22 35,26" />
              <polygon points="40,28 46,34 40,40 34,34" fill="none" />
              <polygon points="40,40 46,46 40,52 34,46" fill="none" />
            </g>
            <g stroke="#c9a84c" strokeWidth="0.4" opacity="0.7">
              <line x1="0" y1="0" x2="14" y2="14" />
              <line x1="80" y1="0" x2="66" y2="14" />
              <line x1="0" y1="80" x2="14" y2="66" />
              <line x1="80" y1="80" x2="66" y2="66" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#islamic-star)" />
      </svg>
    </div>
  );
}

export function IslamicDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <div className="flex-1 gold-line" />
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <polygon
          points="20,2 23.5,10 32,8 29,16 37,20 29,24 32,32 23.5,30 20,38 16.5,30 8,32 11,24 3,20 11,16 8,8 16.5,10"
          stroke="#c9a84c"
          strokeWidth="1"
          fill="none"
        />
        <circle cx="20" cy="20" r="4" stroke="#c9a84c" strokeWidth="1" fill="none" />
      </svg>
      <div className="flex-1 gold-line" />
    </div>
  );
}

export function IslamicStarIcon({ size = 24, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <polygon
        points="20,2 23.5,10 32,8 29,16 37,20 29,24 32,32 23.5,30 20,38 16.5,30 8,32 11,24 3,20 11,16 8,8 16.5,10"
        fill="#c9a84c"
        opacity="0.9"
      />
    </svg>
  );
}

export function GeometricBorderTop() {
  return (
    <div className="w-full overflow-hidden" aria-hidden="true" style={{ height: "3px" }}>
      <svg width="100%" height="3" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="borderGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#c9a84c" stopOpacity="0" />
            <stop offset="20%" stopColor="#c9a84c" stopOpacity="1" />
            <stop offset="50%" stopColor="#e8d08a" stopOpacity="1" />
            <stop offset="80%" stopColor="#c9a84c" stopOpacity="1" />
            <stop offset="100%" stopColor="#c9a84c" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="100%" height="3" fill="url(#borderGrad)" />
      </svg>
    </div>
  );
}
