import React from 'react';

interface PlateIllustrationProps {
  type: 'banh-xeo' | 'ca-phe-trung';
  className?: string;
}

export const PlateIllustration: React.FC<PlateIllustrationProps> = ({ type, className = '' }) => {
  if (type === 'banh-xeo') {
    return (
      <div
        className={`relative w-full h-full bg-[#EFEAE0] flex items-center justify-center overflow-hidden ${className}`}
        aria-label="越式香脆黃煎餅手繪典藏圖版"
      >
        <svg
          viewBox="0 0 400 300"
          className="w-full h-full max-w-[360px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Ceramic Plate */}
          <circle cx="200" cy="150" r="118" fill="#FBF9F5" stroke="#1C1917" strokeWidth="1.25" />
          <circle cx="200" cy="150" r="102" stroke="#D6CEBE" strokeWidth="0.9" strokeDasharray="3 4" />

          {/* Fresh Lettuce & Herb Leaves */}
          <path
            d="M118 164C98 136 108 100 142 94C160 91 174 108 170 128"
            fill="#14532D"
            fillOpacity="0.14"
            stroke="#14532D"
            strokeWidth="1.25"
          />
          <path
            d="M250 185C278 188 296 158 282 132C270 110 245 112 236 126"
            fill="#14532D"
            fillOpacity="0.14"
            stroke="#14532D"
            strokeWidth="1.25"
          />

          {/* Folded Crispy Turmeric Crepe */}
          <path
            d="M116 168C122 114 172 90 226 98C268 104 290 132 282 162C232 178 168 182 116 168Z"
            fill="#D97706"
            fillOpacity="0.22"
            stroke="#9A3412"
            strokeWidth="1.5"
          />
          {/* Crispy Lacy Edge */}
          <path
            d="M126 169C168 179 224 176 276 161"
            stroke="#9A3412"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          {/* Shrimp & Bean Sprout Fillings Peeking Out */}
          <path
            d="M168 158C176 146 196 146 202 158"
            stroke="#9A3412"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M214 156C222 144 240 145 246 156"
            stroke="#9A3412"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path d="M150 165L162 152M186 166L194 151M228 164L236 150" stroke="#78350F" strokeWidth="1.1" strokeLinecap="round" />

          {/* Small Dipping Bowl (Nước Chấm) */}
          <circle cx="294" cy="212" r="34" fill="#F7F4EE" stroke="#1C1917" strokeWidth="1.25" />
          <circle cx="294" cy="212" r="24" fill="#9A3412" fillOpacity="0.18" stroke="#9A3412" strokeWidth="1" />
          <circle cx="288" cy="208" r="2.5" fill="#9A3412" />
          <circle cx="299" cy="216" r="2" fill="#9A3412" />

          {/* Annotation Marks */}
          <text x="40" y="42" fill="#78716C" fontSize="10" fontFamily="monospace" letterSpacing="0.12em">
            PLATE VII · BÁNH XÈO
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full bg-[#EFEAE0] flex items-center justify-center overflow-hidden ${className}`}
      aria-label="河內焦糖雞蛋咖啡手繪典藏圖版"
    >
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full max-w-[360px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Warm Water Bowl Base */}
        <path
          d="M118 202C126 232 160 246 200 246C240 246 274 232 282 202H118Z"
          fill="#FBF9F5"
          stroke="#1C1917"
          strokeWidth="1.25"
        />
        <ellipse cx="200" cy="202" rx="82" ry="12" fill="#EBE6DF" stroke="#1C1917" strokeWidth="1.1" />

        {/* Ceramic Coffee Cup */}
        <path
          d="M156 120H244L236 198C235 206 220 212 200 212C180 212 165 206 164 198L156 120Z"
          fill="#FBF9F5"
          stroke="#1C1917"
          strokeWidth="1.4"
        />
        {/* Cup Handle */}
        <path
          d="M243 136C262 136 266 168 240 174"
          stroke="#1C1917"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {/* Whipped Egg Foam Layer */}
        <path
          d="M158 122C176 112 224 112 242 122C242 134 238 148 238 148C214 154 186 154 162 148C162 148 158 134 158 122Z"
          fill="#D97706"
          fillOpacity="0.22"
          stroke="#9A3412"
          strokeWidth="1.1"
        />
        {/* Dark Coffee Layer */}
        <path
          d="M163 152C186 157 214 157 237 152L235 192C234 198 218 203 200 203C182 203 166 198 165 192L163 152Z"
          fill="#292524"
          fillOpacity="0.82"
        />

        {/* Steam Lines */}
        <path d="M184 96C180 86 188 78 184 68" stroke="#78716C" strokeWidth="1" strokeLinecap="round" />
        <path d="M202 92C198 80 206 72 202 60" stroke="#78716C" strokeWidth="1" strokeLinecap="round" />
        <path d="M220 96C216 86 224 78 220 68" stroke="#78716C" strokeWidth="1" strokeLinecap="round" />

        {/* Spoon on the left */}
        <path d="M96 226L146 194" stroke="#1C1917" strokeWidth="1.2" strokeLinecap="round" />
        <ellipse cx="92" cy="229" rx="9" ry="5" transform="rotate(-32 92 229)" stroke="#1C1917" strokeWidth="1.2" />

        {/* Annotation */}
        <text x="40" y="42" fill="#78716C" fontSize="10" fontFamily="monospace" letterSpacing="0.12em">
          PLATE VIII · CÀ PHÊ TRỨNG
        </text>
      </svg>
    </div>
  );
};

interface AromaticEmblemProps {
  emblem: 'fish-sauce' | 'herbs' | 'star-anise' | 'lime' | 'rice-paper' | 'coffee';
}

export const AromaticEmblem: React.FC<AromaticEmblemProps> = ({ emblem }) => {
  const stroke = '#14532D';
  switch (emblem) {
    case 'fish-sauce':
      return (
        <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none" aria-hidden="true">
          <path d="M16 7H24V12L28 17V32C28 33.1 27.1 34 26 34H14C12.9 34 12 33.1 12 32V17L16 12V7Z" stroke={stroke} strokeWidth="1.3" />
          <path d="M15 7H25" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M12 23C16 21 24 25 28 23" stroke="#9A3412" strokeWidth="1.2" />
        </svg>
      );
    case 'herbs':
      return (
        <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none" aria-hidden="true">
          <path d="M20 34V12" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" />
          <path d="M20 22C13 22 9 16 12 10C17 11 20 16 20 22Z" stroke={stroke} strokeWidth="1.3" />
          <path d="M20 18C27 18 31 12 28 7C23 8 20 13 20 18Z" stroke={stroke} strokeWidth="1.3" />
          <path d="M20 28C26 28 30 24 28 20C24 20 21 24 20 28Z" stroke={stroke} strokeWidth="1.3" />
        </svg>
      );
    case 'star-anise':
      return (
        <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none" aria-hidden="true">
          <path
            d="M20 6L22.8 14.2L31 11.5L25.5 18.4L33 23.5L24.2 24.4L25.8 33L20 26.5L14.2 33L15.8 24.4L7 23.5L14.5 18.4L9 11.5L17.2 14.2L20 6Z"
            stroke="#9A3412"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="20" r="2.2" fill="#9A3412" />
        </svg>
      );
    case 'lime':
      return (
        <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none" aria-hidden="true">
          <circle cx="20" cy="20" r="12" stroke={stroke} strokeWidth="1.3" />
          <path d="M20 8V32M8 20H32M11.5 11.5L28.5 28.5M28.5 11.5L11.5 28.5" stroke={stroke} strokeWidth="0.9" strokeOpacity="0.6" />
          <circle cx="20" cy="20" r="2" fill={stroke} />
        </svg>
      );
    case 'rice-paper':
      return (
        <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none" aria-hidden="true">
          <circle cx="20" cy="20" r="12" stroke="#1C1917" strokeWidth="1.2" />
          <path d="M10 15H30M9 20H31M10 25H30M15 10V30M20 9V31M25 10V30" stroke="#78716C" strokeWidth="0.7" strokeOpacity="0.65" />
        </svg>
      );
    case 'coffee':
      return (
        <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none" aria-hidden="true">
          <path d="M12 10H28V18H12V10Z" stroke="#1C1917" strokeWidth="1.3" />
          <path d="M9 18H31" stroke="#1C1917" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M13 18L15 32H25L27 18" stroke="#1C1917" strokeWidth="1.3" />
          <path d="M28 12H31C32.1 12 33 12.9 33 14C33 15.1 32.1 16 31 16H28" stroke="#1C1917" strokeWidth="1.2" />
          <circle cx="20" cy="22" r="1" fill="#9A3412" />
        </svg>
      );
  }
};
