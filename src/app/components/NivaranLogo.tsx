interface NivaranLogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
}

export function NivaranLogo({ variant = "dark", size = "md" }: NivaranLogoProps) {
  const textColor = variant === "light" ? "#FFFFFF" : "#915B24";
  const subColor = variant === "light" ? "#E8C080" : "#915B24";
  const taglineColor = variant === "light" ? "#D4B070" : "#555555";

  const scales: Record<string, number> = { sm: 0.65, md: 0.85, lg: 1 };
  const scale = scales[size];

  return (
    <div className="flex items-center gap-2" style={{ transform: `scale(${scale})`, transformOrigin: "left center" }}>
      {/* Emblem SVG */}
      <div className="flex-shrink-0">
        <svg width="58" height="58" viewBox="0 0 58 58" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="29" cy="29" r="28" fill="url(#logoGrad)" />
          <circle cx="29" cy="29" r="24" fill="url(#logoGrad2)" opacity="0.85" />
          {/* Scale of justice / community emblem */}
          <rect x="28" y="14" width="2" height="22" fill="#8A5723" />
          <rect x="24.5" y="14" width="9" height="1.2" fill="#BE842B" />
          {/* Left pan */}
          <line x1="26" y1="15" x2="20" y2="23" stroke="#BE842B" strokeWidth="1.2" />
          <path d="M16 23 Q20 27 24 23 Z" fill="#CF8429" />
          {/* Right pan */}
          <line x1="32" y1="15" x2="38" y2="23" stroke="#BE842B" strokeWidth="1.2" />
          <path d="M34 23 Q38 27 42 23 Z" fill="#CF8429" />
          {/* Column base */}
          <path d="M22 36 L36 36 L38 40 L20 40 Z" fill="#8A5723" />
          {/* Pillars */}
          <rect x="22" y="36" width="3" height="8" fill="#BE842B" />
          <rect x="26" y="36" width="3" height="8" fill="#BE842B" />
          <rect x="30" y="36" width="3" height="8" fill="#BE842B" />
          {/* Human figures silhouettes */}
          <circle cx="20" cy="33" r="2.5" fill="#E8A020" opacity="0.9" />
          <path d="M18 36 Q20 34.5 22 36 L21.5 41 L18.5 41 Z" fill="#E8A020" opacity="0.9" />
          <circle cx="38" cy="33" r="2.5" fill="#E8A020" opacity="0.9" />
          <path d="M36 36 Q38 34.5 40 36 L39.5 41 L36.5 41 Z" fill="#E8A020" opacity="0.9" />
          <defs>
            <linearGradient id="logoGrad" x1="0" y1="0" x2="58" y2="58" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E39125" />
              <stop offset="0.5" stopColor="#E09D36" />
              <stop offset="1" stopColor="#D9BF67" />
            </linearGradient>
            <radialGradient id="logoGrad2" cx="50%" cy="50%" r="50%">
              <stop offset="0.4" stopColor="#FAD670" />
              <stop offset="0.7" stopColor="#FBDE7F" />
              <stop offset="1" stopColor="#FDEA94" />
            </radialGradient>
          </defs>
        </svg>
      </div>
      {/* Text */}
      <div className="flex flex-col justify-center leading-none">
        <span className="font-bold tracking-wider" style={{ fontSize: "22px", color: textColor, lineHeight: 1 }}>
          NIVARAN
        </span>
        <span className="tracking-widest uppercase" style={{ fontSize: "8px", color: subColor, lineHeight: 1.4 }}>
          RWAWATCH FOUNDATION
        </span>
        <div className="mt-0.5" style={{ width: "100%", height: "0.5px", background: "#949494", opacity: 0.6 }} />
        <span style={{ fontSize: "6.5px", color: taglineColor, lineHeight: 1.4, letterSpacing: "0.03em" }}>
          Empowering Residents and Ensuring Accountability
        </span>
      </div>
    </div>
  );
}
