export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Ethno-modern symbol */}
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="20" r="18" fill="#40E0D0" opacity="0.1"/>
        <path
          d="M20 8 L26 14 L32 12 L28 20 L32 28 L26 26 L20 32 L14 26 L8 28 L12 20 L8 12 L14 14 L20 8Z"
          fill="url(#logo-gradient)"
          stroke="#40E0D0"
          strokeWidth="1.5"
        />
        <circle cx="20" cy="20" r="6" fill="white"/>
        <circle cx="20" cy="20" r="4" fill="#4A90E2"/>
        <defs>
          <linearGradient id="logo-gradient" x1="8" y1="8" x2="32" y2="32">
            <stop offset="0%" stopColor="#40E0D0"/>
            <stop offset="100%" stopColor="#4A90E2"/>
          </linearGradient>
        </defs>
      </svg>
      
      {/* Typography */}
      <div className="flex flex-col">
        <span className="tracking-tight text-[#1a1a1a]" style={{ fontSize: '24px', fontWeight: 600, lineHeight: 1 }}>
          Toi App
        </span>
        <span className="text-[11px] tracking-wider text-[#4A90E2] uppercase" style={{ fontWeight: 500 }}>
          Event Organizer
        </span>
      </div>
    </div>
  );
}
