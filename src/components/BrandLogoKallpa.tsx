import React from 'react';

export interface BrandLogoKallpaProps {
  className?: string;
  light?: boolean;
  size?: number;
}

export const BrandLogoKallpa: React.FC<BrandLogoKallpaProps> = ({
  className = 'w-10 h-10',
  light = false,
  size = 64,
}) => {
  const idPrefix = light ? 'kallpa-3d-light' : 'kallpa-3d-dark';

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={size}
      height={size}
      role="img"
      aria-label="Kallpa Sanctuary 3D Emblem"
    >
      <defs>
        {/* Soft Ambient 3D Drop Shadow */}
        <filter id={`${idPrefix}-shadow`} x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#0A1D37" floodOpacity={light ? "0.45" : "0.25"} />
          <feDropShadow dx="0" dy="1" stdDeviation="1" floodColor="#000000" floodOpacity={light ? "0.35" : "0.15"} />
        </filter>

        {/* Specular 3D Lighting Filter for Gold Ingot Effect */}
        <filter id={`${idPrefix}-bevel`} x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="1.5" stdDeviation="1.5" floodColor="#000000" floodOpacity="0.4" />
        </filter>

        {/* Outer Coin Rim Gradient */}
        <linearGradient id={`${idPrefix}-rim`} x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF2B2" />
          <stop offset="25%" stopColor="#D4AF37" />
          <stop offset="50%" stopColor="#996515" />
          <stop offset="75%" stopColor="#E5C158" />
          <stop offset="100%" stopColor="#66460C" />
        </linearGradient>

        {/* Inner Medallion Field Radial Gradient */}
        <radialGradient id={`${idPrefix}-field`} cx="42%" cy="38%" r="65%">
          <stop offset="0%" stopColor={light ? "#0F2847" : "#FFFFFF"} />
          <stop offset="55%" stopColor={light ? "#0A1D37" : "#F7F5EE"} />
          <stop offset="100%" stopColor={light ? "#05101F" : "#E5DEC9"} />
        </radialGradient>

        {/* 3D Gold Light Facet (Left side of 3D peaks & rays) */}
        <linearGradient id={`${idPrefix}-facet-light`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF9D6" />
          <stop offset="40%" stopColor="#F5D061" />
          <stop offset="100%" stopColor="#C99726" />
        </linearGradient>

        {/* 3D Gold Shadow Facet (Right side of 3D peaks & rays) */}
        <linearGradient id={`${idPrefix}-facet-shadow`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#C99726" />
          <stop offset="60%" stopColor="#875708" />
          <stop offset="100%" stopColor="#543301" />
        </linearGradient>

        {/* 3D Gold Specular Center */}
        <linearGradient id={`${idPrefix}-gold-core`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="30%" stopColor="#FFE082" />
          <stop offset="70%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#8C6212" />
        </linearGradient>

        {/* Ray Radiance Shimmer */}
        <linearGradient id={`${idPrefix}-ray`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF5C0" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#7A4E08" />
        </linearGradient>

        {/* Monogram K 3D Chisel */}
        <linearGradient id={`${idPrefix}-chisel`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={light ? "#FFFFFF" : "#0A1D37"} />
          <stop offset="100%" stopColor={light ? "#E2E8F0" : "#1A2E4C"} />
        </linearGradient>
      </defs>

      <g filter={`url(#${idPrefix}-shadow)`}>
        {/* 1. OUTER 3D BEVELED COIN RIM (OCTAGONAL WITH STEPPED ANDEAN CORNERS) */}
        <polygon
          points="22,4 78,4 96,22 96,78 78,96 22,96 4,78 4,22"
          fill={`url(#${idPrefix}-rim)`}
          stroke="#543301"
          strokeWidth="0.8"
        />

        {/* 2. INNER STEPPED RECESSED FRAME (INCAN CHAKANA CONTOUR) */}
        <polygon
          points="24,8 76,8 92,24 92,76 76,92 24,92 8,76 8,24"
          fill="#3D2401"
        />
        <polygon
          points="25,9 75,9 91,25 91,75 75,91 25,91 9,75 9,25"
          fill={`url(#${idPrefix}-field)`}
          stroke={`url(#${idPrefix}-rim)`}
          strokeWidth="1.2"
        />

        {/* 3. 32 PRECISION MILLED GOLDEN BEADS (REAL COIN DETAIL) */}
        {[
          [20, 7], [32, 7], [44, 7], [56, 7], [68, 7], [80, 7],
          [93, 20], [93, 32], [93, 44], [93, 56], [93, 68], [93, 80],
          [80, 93], [68, 93], [56, 93], [44, 93], [32, 93], [20, 93],
          [7, 80], [7, 68], [7, 56], [7, 44], [7, 32], [7, 20]
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="1.2" fill="#FFF2B2" stroke="#66460C" strokeWidth="0.3" />
        ))}

        {/* 4. THE SACRED INTI SUNBURST WITH MULTIFACETED 3D RAYS */}
        {/* Cardinal Diamond Rays (North, East, South, West) */}
        {/* Top Ray (North) */}
        <polygon points="50,14 47,28 50,31" fill={`url(#${idPrefix}-facet-light)`} />
        <polygon points="50,14 53,28 50,31" fill={`url(#${idPrefix}-facet-shadow)`} />

        {/* Bottom Ray (South) */}
        <polygon points="50,56 47,42 50,39" fill={`url(#${idPrefix}-facet-light)`} />
        <polygon points="50,56 53,42 50,39" fill={`url(#${idPrefix}-facet-shadow)`} />

        {/* Right Ray (East) */}
        <polygon points="71,35 57,32 54,35" fill={`url(#${idPrefix}-facet-light)`} />
        <polygon points="71,35 57,38 54,35" fill={`url(#${idPrefix}-facet-shadow)`} />

        {/* Left Ray (West) */}
        <polygon points="29,35 43,32 46,35" fill={`url(#${idPrefix}-facet-shadow)`} />
        <polygon points="29,35 43,38 46,35" fill={`url(#${idPrefix}-facet-light)`} />

        {/* Diagonal Rays (NE, NW, SE, SW) */}
        <polygon points="65,20 54,29 52,27" fill={`url(#${idPrefix}-facet-light)`} />
        <polygon points="65,20 56,31 54,29" fill={`url(#${idPrefix}-facet-shadow)`} />

        <polygon points="35,20 46,29 44,27" fill={`url(#${idPrefix}-facet-shadow)`} />
        <polygon points="35,20 44,31 46,29" fill={`url(#${idPrefix}-facet-light)`} />

        {/* 5. 3D CENTRAL SOLAR JEWEL ORB WITH SPECULAR POINT */}
        <circle cx="50" cy="35" r="7.5" fill={`url(#${idPrefix}-gold-core)`} stroke="#8C6212" strokeWidth="0.8" />
        <circle cx="48" cy="33" r="2.5" fill="#FFFFFF" fillOpacity="0.75" />

        {/* 6. SACRED STEPPED 3D PEAK (HUAYNA PICCHU / MACHU PICCHU PYRAMID) */}
        {/* Left Sunlit Flank */}
        <polygon
          points="50,42 32,72 50,68"
          fill={`url(#${idPrefix}-facet-light)`}
          stroke="#AA771C"
          strokeWidth="0.6"
        />
        {/* Stepped Terraces on Left Flank */}
        <polygon points="50,48 40,65 50,62" fill="#FFE58F" fillOpacity="0.4" />
        <polygon points="50,54 44,65 50,63" fill="#FFF2B2" fillOpacity="0.4" />

        {/* Right Shadow Flank */}
        <polygon
          points="50,42 68,72 50,68"
          fill={`url(#${idPrefix}-facet-shadow)`}
          stroke="#422501"
          strokeWidth="0.6"
        />
        {/* Stepped Terraces on Right Flank */}
        <polygon points="50,48 60,65 50,62" fill="#543301" fillOpacity="0.4" />
        <polygon points="50,54 56,65 50,63" fill="#3D2401" fillOpacity="0.4" />

        {/* Central 3D Ridge Highlight */}
        <line x1="50" y1="42" x2="50" y2="68" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" />

        {/* 7. HERALDIC SCULPTED 3D "K" MONOGRAM EMBOSSED AT BASE */}
        <g filter={`url(#${idPrefix}-bevel)`}>
          {/* Main Stem with 3D Bevel */}
          <path
            d="M39 67H42.5V86H39Z"
            fill={`url(#${idPrefix}-rim)`}
            stroke="#66460C"
            strokeWidth="0.5"
          />
          {/* Diagonal Upper Arm */}
          <path
            d="M42.5 76L52 67H56.5L46 77.5Z"
            fill={`url(#${idPrefix}-rim)`}
            stroke="#66460C"
            strokeWidth="0.5"
          />
          {/* Diagonal Lower Leg with Serif Spur */}
          <path
            d="M44 76L54.5 86H59L48 74.5Z"
            fill={`url(#${idPrefix}-rim)`}
            stroke="#66460C"
            strokeWidth="0.5"
          />
          {/* Serif Caps Top & Bottom */}
          <path d="M37.5 67H44V68.5H37.5Z" fill="#FFF2B2" />
          <path d="M37.5 84.5H44V86H37.5Z" fill="#7A4E08" />
        </g>
      </g>
    </svg>
  );
};
