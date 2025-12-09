export function KyrgyzPattern({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Koshkar Muyuz (ram horn) pattern */}
      <path
        d="M100 50 Q120 60, 130 50 Q140 40, 150 50 Q140 60, 130 70 Q120 80, 100 70 Q80 80, 70 70 Q60 60, 50 50 Q60 40, 70 50 Q80 60, 100 50Z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        opacity="0.3"
      />
      <path
        d="M100 150 Q120 160, 130 150 Q140 140, 150 150 Q140 160, 130 170 Q120 180, 100 170 Q80 180, 70 170 Q60 160, 50 150 Q60 140, 70 150 Q80 160, 100 150Z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        opacity="0.3"
      />
      <circle cx="100" cy="100" r="30" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.2"/>
      <circle cx="100" cy="100" r="20" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.3"/>
      
      {/* Decorative lines */}
      <line x1="50" y1="100" x2="70" y2="100" stroke="currentColor" strokeWidth="1.5" opacity="0.3"/>
      <line x1="130" y1="100" x2="150" y2="100" stroke="currentColor" strokeWidth="1.5" opacity="0.3"/>
    </svg>
  );
}

export function KyrgyzBorder({ className = "" }: { className?: string }) {
  return (
    <div className={`${className} overflow-hidden`}>
      <svg className="w-full h-full" viewBox="0 0 1200 40" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <pattern id="ethno-pattern" x="0" y="0" width="60" height="40" patternUnits="userSpaceOnUse">
          <path
            d="M10 20 Q15 10, 20 20 Q25 30, 30 20 Q35 10, 40 20 Q45 30, 50 20"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
          <circle cx="30" cy="20" r="3" fill="currentColor"/>
        </pattern>
        <rect width="1200" height="40" fill="url(#ethno-pattern)" opacity="0.15"/>
      </svg>
    </div>
  );
}
