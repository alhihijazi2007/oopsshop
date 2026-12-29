import React from 'react';

export type FloatingKind =
  | 'perfume'
  | 'brush'
  | 'compact'
  | 'pencils'
  | 'shampoo'
  | 'mug'
  | 'giftbox';

interface FloatingArtProps {
  kind: FloatingKind;
  className?: string;
}

/**
 * Frameless, zero-border, editorial studio-shaded visual cutouts.
 * Uses our real transparent PNG cutouts where generated (`cutout-perfume.png`, `oops-logo-sticker.png`)
 * and hyper-detailed layered glossy vector illustrations with metallic gradients & shadows
 * so every floating object integrates seamlessly onto vibrant magenta, butter & lilac backgrounds
 * with ZERO rectangular frames!
 */
export const FloatingArt: React.FC<FloatingArtProps> = ({ kind, className = '' }) => {
  if (kind === 'perfume') {
    return (
      <img
        src="/images/cutout-perfume.png"
        alt="Tilted crystal perfume bottle pouring golden scent"
        draggable={false}
        className={`object-contain drop-shadow-[0_24px_34px_rgba(110,8,56,0.34)] ${className}`}
      />
    );
  }

  if (kind === 'brush') {
    // Plush angled rose-gold & berry ombré blush makeup brush
    return (
      <svg
        viewBox="0 0 260 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`drop-shadow-[0_22px_28px_rgba(138,9,68,0.28)] ${className}`}
        aria-label="Fluffy angled makeup blush brush"
      >
        <defs>
          <linearGradient id="brushHandle" x1="32" y1="228" x2="148" y2="112" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7D1442" />
            <stop offset="45%" stopColor="#C8296B" />
            <stop offset="85%" stopColor="#ED6B9F" />
            <stop offset="100%" stopColor="#C8296B" />
          </linearGradient>
          <linearGradient id="brushFerrule" x1="126" y1="134" x2="176" y2="84" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B87A2B" />
            <stop offset="30%" stopColor="#FFE5A3" />
            <stop offset="55%" stopColor="#F5B74C" />
            <stop offset="80%" stopColor="#FFF2C8" />
            <stop offset="100%" stopColor="#A6651D" />
          </linearGradient>
          <radialGradient id="brushBristles" cx="68%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#FFF3F8" />
            <stop offset="42%" stopColor="#FF9EC9" />
            <stop offset="78%" stopColor="#E32277" />
            <stop offset="100%" stopColor="#8F0B47" />
          </radialGradient>
        </defs>

        <g transform="rotate(-4 130 130)">
          {/* Tapered glossy magenta handle */}
          <path
            d="M36 226 C28 218 32 204 42 194 L126 112 L150 136 L66 218 C56 228 44 234 36 226 Z"
            fill="url(#brushHandle)"
          />
          {/* Glossy highlight strip down handle */}
          <path
            d="M46 206 L126 126"
            stroke="#FFC6DF"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* Metallic champagne-gold ferrule */}
          <path
            d="M122 114 L152 84 L182 114 L152 144 Z"
            fill="url(#brushFerrule)"
          />
          {/* Crisp metallic crimp rings */}
          <path d="M128 108 L158 138" stroke="#8C5314" strokeWidth="2.5" opacity="0.55" />
          <path d="M144 92 L174 122" stroke="#8C5314" strokeWidth="2.5" opacity="0.55" />

          {/* Lush angled fluffy bristles */}
          <path
            d="M150 86 C158 46 184 22 214 24 C236 26 246 48 236 74 C226 100 202 114 180 116 Z"
            fill="url(#brushBristles)"
          />
          {/* Delicate hair bristle texture strokes */}
          <path d="M164 88 C178 62 196 42 216 32" stroke="#FFF4FA" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
          <path d="M172 95 C190 72 208 54 226 44" stroke="#FFD6E9" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
          <path d="M180 102 C198 84 214 68 230 58" stroke="#FFB2D4" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
          {/* Floating berry powder puff specks */}
          <circle cx="236" cy="24" r="4" fill="#E8287C" opacity="0.85" />
          <circle cx="248" cy="40" r="2.6" fill="#FF73B0" opacity="0.8" />
          <circle cx="222" cy="14" r="2.4" fill="#D8156B" opacity="0.7" />
        </g>
      </svg>
    );
  }

  if (kind === 'compact') {
    // Open Velvet Blush Compact + Glossy Lip Tube floating together
    return (
      <svg
        viewBox="0 0 260 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`drop-shadow-[0_22px_30px_rgba(138,9,68,0.28)] ${className}`}
        aria-label="Open velvet blush compact and glossy lip tint"
      >
        <defs>
          <linearGradient id="compactShell" x1="40" y1="50" x2="210" y2="210" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF6AA8" />
            <stop offset="50%" stopColor="#D8156B" />
            <stop offset="100%" stopColor="#8E0B46" />
          </linearGradient>
          <linearGradient id="mirrorGrad" x1="70" y1="30" x2="180" y2="115" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF7DE" />
            <stop offset="45%" stopColor="#FFD2E8" />
            <stop offset="70%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E1C2FF" />
          </linearGradient>
          <radialGradient id="blushPan" cx="42%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#FF9E9E" />
            <stop offset="55%" stopColor="#F24C7C" />
            <stop offset="100%" stopColor="#C8185B" />
          </radialGradient>
          <linearGradient id="lipCap" x1="172" y1="108" x2="224" y2="160" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFE9AF" />
            <stop offset="50%" stopColor="#E5A238" />
            <stop offset="100%" stopColor="#9E5E12" />
          </linearGradient>
          <linearGradient id="lipGloss" x1="158" y1="145" x2="205" y2="232" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF6AA8" />
            <stop offset="55%" stopColor="#E61C73" />
            <stop offset="100%" stopColor="#940B49" />
          </linearGradient>
        </defs>

        {/* Open Top Mirror Lid */}
        <g transform="rotate(-12 115 95)">
          <ellipse cx="112" cy="72" rx="68" ry="44" fill="url(#compactShell)" />
          <ellipse cx="112" cy="72" rx="57" ry="34" fill="url(#mirrorGrad)" />
          {/* Mirror diagonal shine */}
          <path d="M74 92 L126 42 L144 46 L90 98 Z" fill="#FFFDF5" opacity="0.65" />
          {/* Gold hinge */}
          <rect x="94" y="110" width="36" height="9" rx="4.5" fill="#F5B94E" />

          {/* Lower Compact Base */}
          <ellipse cx="112" cy="166" rx="72" ry="50" fill="#8A0944" />
          <ellipse cx="112" cy="158" rx="72" ry="48" fill="url(#compactShell)" />
          {/* Gold rim around blush pan */}
          <ellipse cx="112" cy="156" rx="56" ry="36" fill="#F8C864" />
          {/* Silky pressed blush powder with subtle wave ridges */}
          <ellipse cx="112" cy="156" rx="51" ry="32" fill="url(#blushPan)" />
          <path d="M72 150 Q112 138 152 150" stroke="#FFB5C8" strokeWidth="2.5" opacity="0.45" />
          <path d="M70 162 Q112 150 154 162" stroke="#FFB5C8" strokeWidth="2.5" opacity="0.4" />
          <path d="M78 172 Q112 162 146 172" stroke="#FFB5C8" strokeWidth="2" opacity="0.35" />
        </g>

        {/* Floating Glossy Lip Tube angled alongside */}
        <g transform="translate(185 162) rotate(24)">
          <rect x="-15" y="-56" width="30" height="42" rx="7" fill="url(#lipCap)" />
          <rect x="-16" y="-16" width="32" height="72" rx="10" fill="url(#lipGloss)" />
          <rect x="-10" y="-10" width="6" height="58" rx="3" fill="#FFD6E8" opacity="0.65" />
        </g>
      </svg>
    );
  }

  if (kind === 'pencils') {
    // Vibrant fanned pastel & berry wooden colored art pencils + sparkle
    return (
      <svg
        viewBox="0 0 260 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`drop-shadow-[0_22px_28px_rgba(138,9,68,0.26)] ${className}`}
        aria-label="Fanned colorful wooden art pencils"
      >
        {[
          { rot: -28, body: '#D8156B', shade: '#990C4B', tip: '#D8156B', dx: -16 },
          { rot: -10, body: '#9B4DFF', shade: '#6A22CC', tip: '#9B4DFF', dx: -4 },
          { rot: 8, body: '#2BC2E8', shade: '#138FB3', tip: '#2BC2E8', dx: 8 },
          { rot: 26, body: '#FF6B9D', shade: '#D63872', tip: '#FF6B9D', dx: 20 },
        ].map((p, idx) => (
          <g key={idx} transform={`translate(${124 + p.dx} 145) rotate(${p.rot})`}>
            {/* Sharpened pale wood cone */}
            <polygon points="-11,-82 11,-82 0,-118" fill="#F8D8A8" />
            {/* Colored pigment lead tip */}
            <polygon points="-4.2,-104 4.2,-104 0,-118" fill={p.tip} />
            {/* Hexagonal pencil body */}
            <rect x="-11" y="-82" width="22" height="162" rx="3" fill={p.body} />
            <rect x="2" y="-82" width="9" height="162" rx="2" fill={p.shade} opacity="0.55" />
            <rect x="-8" y="-80" width="4" height="156" rx="2" fill="#FFF7EC" opacity="0.38" />
            {/* Gold ferrule + pink eraser */}
            <rect x="-11" y="74" width="22" height="12" fill="#F5C054" />
            <rect x="-10" y="85" width="20" height="12" rx="4" fill="#FF9AC5" />
          </g>
        ))}
      </svg>
    );
  }

  if (kind === 'shampoo') {
    // Sleek colorful botanical shampoo & silk hair ritual bottle with gold pump
    return (
      <svg
        viewBox="0 0 240 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`drop-shadow-[0_22px_28px_rgba(98,15,168,0.28)] ${className}`}
        aria-label="Botanical shampoo ritual pump bottle"
      >
        <defs>
          <linearGradient id="shampooBody" x1="58" y1="86" x2="182" y2="238" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#59D2F3" />
            <stop offset="48%" stopColor="#28A9D6" />
            <stop offset="100%" stopColor="#146F9E" />
          </linearGradient>
          <linearGradient id="goldPump" x1="90" y1="24" x2="150" y2="86" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF0BD" />
            <stop offset="50%" stopColor="#E6A538" />
            <stop offset="100%" stopColor="#A6651A" />
          </linearGradient>
        </defs>
        {/* Pump spout */}
        <path d="M108 38 L156 32 C164 31 168 38 164 44 L152 47 L128 47 L128 66 L108 66 Z" fill="url(#goldPump)" />
        {/* Collar */}
        <rect x="96" y="64" width="48" height="22" rx="6" fill="url(#goldPump)" />
        {/* Frosted glass body */}
        <rect x="58" y="84" width="124" height="154" rx="34" fill="url(#shampooBody)" />
        {/* Vertical translucent glass sheen */}
        <rect x="74" y="98" width="18" height="122" rx="9" fill="#DDF8FF" opacity="0.52" />
        {/* Minimal silk-beige botanical label */}
        <rect x="74" y="128" width="92" height="66" rx="14" fill="#F5E6D3" />
        <text
          x="120"
          y="160"
          textAnchor="middle"
          fill="#C8296B"
          fontFamily="Anton, Impact, sans-serif"
          fontSize="24"
          letterSpacing="1"
        >
          OOPS
        </text>
        <text
          x="120"
          y="179"
          textAnchor="middle"
          fill="#7D1442"
          fontFamily="Georgia, serif"
          fontStyle="italic"
          fontSize="12"
        >
          Silk Ritual
        </text>
        {/* Floating bubbles */}
        <circle cx="46" cy="116" r="10" fill="#F5E6D3" opacity="0.88" />
        <circle cx="196" cy="144" r="7" fill="#FF77B4" opacity="0.85" />
      </svg>
    );
  }

  if (kind === 'mug') {
    // Cute pastel pink glazed ceramic cloud mug (directly inspired by @oops.shop1!)
    return (
      <svg
        viewBox="0 0 240 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`drop-shadow-[0_20px_28px_rgba(138,9,68,0.28)] ${className}`}
        aria-label="Cute pink ceramic cloud mug"
      >
        <defs>
          <linearGradient id="mugPink" x1="40" y1="48" x2="176" y2="188" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFB0D4" />
            <stop offset="55%" stopColor="#FF6AA8" />
            <stop offset="100%" stopColor="#D8156B" />
          </linearGradient>
        </defs>
        {/* Chunky cute handle */}
        <path
          d="M168 78 C206 78 212 146 168 148"
          stroke="#FF6AA8"
          strokeWidth="22"
          strokeLinecap="round"
        />
        <path
          d="M170 82 C196 84 200 138 170 142"
          stroke="#FFC2DF"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.6"
        />
        {/* Mug body */}
        <path
          d="M42 62 C42 52 174 52 174 62 L166 164 C164 186 52 186 50 164 Z"
          fill="url(#mugPink)"
        />
        {/* Rim */}
        <ellipse cx="108" cy="60" rx="66" ry="15" fill="#FFE39E" />
        <ellipse cx="108" cy="61" rx="56" ry="10" fill="#B5125B" />
        {/* Cute raised butter-cream cloud motif */}
        <path
          d="M78 134 H134 C142 134 146 126 142 119 C139 114 134 113 130 114 C128 102 114 96 104 103 C97 99 86 104 86 113 C76 114 71 124 78 134 Z"
          fill="#FFF3CF"
        />
      </svg>
    );
  }

  // Open lush pink-and-butter OOPS Ribboned Gift Box (Band 3 landing target!)
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 360 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-[0_30px_42px_rgba(92,5,44,0.45)]"
        aria-label="Open ribboned OOPS gift box"
      >
        <defs>
          <linearGradient id="boxFront" x1="40" y1="100" x2="320" y2="275" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E65792" />
            <stop offset="55%" stopColor="#C8296B" />
            <stop offset="100%" stopColor="#94184D" />
          </linearGradient>
          <linearGradient id="boxInner" x1="60" y1="44" x2="300" y2="128" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6D113A" />
            <stop offset="100%" stopColor="#460824" />
          </linearGradient>
          <linearGradient id="ribbonGold" x1="150" y1="90" x2="210" y2="270" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FBF3E8" />
            <stop offset="55%" stopColor="#F5E6D3" />
            <stop offset="100%" stopColor="#DFC4A6" />
          </linearGradient>
        </defs>

        {/* Back rim of open gift box */}
        <polygon points="54,100 306,100 330,62 78,62" fill="url(#boxInner)" />
        {/* Fluffy silk-beige shredded tissue peeking out of box mouth */}
        <path
          d="M72 98 C86 72 112 88 128 70 C146 56 170 84 190 66 C214 54 236 86 258 72 C276 62 292 80 302 98 Z"
          fill="#F5E6D3"
        />
        <path
          d="M92 100 C110 80 132 94 152 78 C176 64 200 92 222 76 C244 66 266 84 282 100 Z"
          fill="#FBF3E8"
        />

        {/* Box front wall */}
        <rect x="48" y="98" width="264" height="172" rx="18" fill="url(#boxFront)" />
        {/* Subtle side bevel */}
        <path d="M294 98 H312 V252 C312 262 304 270 294 270 Z" fill="#8C1649" opacity="0.55" />

        {/* Satin silk-beige vertical ribbon */}
        <rect x="160" y="98" width="40" height="172" fill="url(#ribbonGold)" />
        {/* Satin horizontal ribbon */}
        <rect x="48" y="166" width="264" height="32" fill="url(#ribbonGold)" />

        {/* Flowing ribbon bow loops on front */}
        <path
          d="M180 182 C152 146 112 154 118 182 C124 206 160 198 180 182 Z"
          fill="#FBF3E8"
          stroke="#CCA983"
          strokeWidth="3"
        />
        <path
          d="M180 182 C208 146 248 154 242 182 C236 206 200 198 180 182 Z"
          fill="#FBF3E8"
          stroke="#CCA983"
          strokeWidth="3"
        />
        <circle cx="180" cy="182" r="14" fill="#F5E6D3" stroke="#C8296B" strokeWidth="3" />
      </svg>

      {/* Authentic OOPS Die-Cut Logo Sticker perched proudly on the gift box */}
      <img
        src="/images/oops-logo-sticker.png"
        alt="OOPS Logo"
        draggable={false}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 w-32 sm:w-40 h-auto object-contain drop-shadow-[0_10px_18px_rgba(92,5,44,0.4)]"
      />
    </div>
  );
};
