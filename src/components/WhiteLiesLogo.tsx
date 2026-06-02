import React from "react";

interface WhiteLiesLogoProps {
  className?: string;
  size?: number | string;
}

export default function WhiteLiesLogo({ className = "", size = "100%" }: WhiteLiesLogoProps) {
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`} style={{ width: size, height: size }}>
      {/* SVG Recreating the exact White Lies Party College Tour logo branding */}
      <svg
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_0_20px_rgba(236,72,153,0.25)] hover:scale-[1.03] transition-all duration-300"
      >
        {/* Definition for text path alignment */}
        <defs>
          <path id="bottomCurve" d="M 100,390 A 185,185 0 0,0 400,390" />
          
          {/* Subtle metal radial gradient for buttons/badges */}
          <radialGradient id="ringBg" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
            <stop offset="0%" stopColor="#09090b" />
            <stop offset="85%" stopColor="#040405" />
            <stop offset="100%" stopColor="#0a0507" />
          </radialGradient>

          {/* Seductive shadow for text */}
          <filter id="textShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="3" dy="5" stdDeviation="4" floodColor="#000000" floodOpacity="1" />
          </filter>
          
          <filter id="pinkGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* 1. Concentric Black Badge Frame Layers */}
        <circle cx="250" cy="250" r="235" fill="url(#ringBg)" stroke="#18181b" strokeWidth="6" />
        <circle cx="250" cy="250" r="222" stroke="#ffffff" strokeWidth="4" />
        <circle cx="250" cy="250" r="215" stroke="#000000" strokeWidth="2.5" />
        
        {/* Pink Ring Accents */}
        <circle cx="250" cy="250" r="202" stroke="#ec4899" strokeWidth="1.5" strokeDasharray="18 5" opacity="0.8" />
        <circle cx="250" cy="250" r="192" stroke="#18181b" strokeWidth="1" />

        {/* 2. Sparkles (✦) on Left and Right Sides */}
        {/* Left Sparkle Group */}
        <g transform="translate(90, 248)">
          <path d="M 0,-18 C 0,-4 4,0 18,0 C 4,0 0,4 0,18 C 0,4 -4,0 -18,0 C -4,0 0,-4 0,-18 Z" fill="#ffffff" />
          <path d="M 0,-6 C 0,-1 1,0 6,0 C 1,0 0,1 0,6 C 0,1 -1,0 -6,0 C -1,0 0,-1 0,-6 Z" fill="#ec4899" opacity="0.7" />
        </g>
        
        {/* Right Sparkle Group */}
        <g transform="translate(410, 248)">
          <path d="M 0,-18 C 0,-4 4,0 18,0 C 4,0 0,4 0,18 C 0,4 -4,0 -18,0 C -4,0 0,-4 0,-18 Z" fill="#ffffff" />
          <path d="M 0,-6 C 0,-1 1,0 6,0 C 1,0 0,1 0,6 C 0,1 -1,0 -6,0 C -1,0 0,-1 0,-6 Z" fill="#ec4899" opacity="0.7" />
        </g>

        {/* 3. INTRICATE VECTOR GIRL ILLUSTRATION (Blonde pin-up profile) */}
        {/* Vector Background Sassy Circle Shape */}
        <g id="girl-vector-group">
          {/* Back Hair Mass */}
          <path
            d="M 280,75 C 310,75 350,90 380,130 C 400,160 415,200 405,250 C 395,290 365,310 350,325 C 340,310 320,300 290,290 C 270,285 245,285 230,292 C 180,315 150,280 142,260 C 130,225 150,180 185,150 C 172,185 168,230 195,255 C 205,264 216,260 220,248 C 225,235 220,205 210,185 C 200,165 198,140 215,115 C 230,95 255,75 280,75 Z"
            fill="#e4e4e7"
            stroke="#000000"
            strokeWidth="4"
            strokeLinejoin="round"
          />

          {/* Sassy hair flow swoops */}
          <path
            d="M 240,82 C 195,95 165,135 155,180 C 145,210 135,260 180,270 C 172,250 168,220 182,192 C 191,175 210,150 240,140 C 248,160 252,195 240,225 C 235,237 245,245 250,230 C 260,200 262,150 252,100"
            fill="#e4e4e7"
            stroke="#000000"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          
          {/* Left flowing lock */}
          <path
            d="M 270,75 C 230,110 200,160 198,220 C 197,250 206,275 225,282"
            stroke="#000000"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />

          {/* Seductive Back Shape & Shoulder (Looking over shoulder) */}
          {/* Shoulder skin */}
          <path
            d="M 285,180 C 285,180 322,175 330,190 C 342,210 320,250 300,285 C 295,290 280,280 270,270"
            fill="#ffffff"
            stroke="#000000"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />

          {/* Sassy hand holding hair or cheek */}
          <path
            d="M 220,220 C 215,200 178,212 172,230 C 160,250 152,272 165,290 C 178,300 200,275 210,255 C 212,250 221,240 220,220 Z"
            fill="#ffffff"
            stroke="#000000"
            strokeWidth="4"
          />
          {/* Sassy fingers detail */}
          <path d="M 200,240 C 190,230 185,225 182,212 C 188,214 200,230 200,240 Z" fill="#e4e4e7" stroke="#000000" strokeWidth="2.5" />
          <path d="M 208,245 C 200,235 195,230 192,216 C 198,218 208,235 208,245 Z" fill="#e4e4e7" stroke="#000000" strokeWidth="2.5" />
          
          {/* Dress Strap (Vibrant Hot Pink) */}
          <path
            d="M 282,185 L 295,212 C 295,212 284,213 282,213 Z"
            fill="#ec4899"
            stroke="#000000"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M 285,208 C 298,210 320,205 328,212 C 322,235 305,265 292,282"
            fill="#ffffff"
            stroke="#000000"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* Hot pink strap dress lining */}
          <path
            d="M 285,208 C 298,210 315,206 324,212"
            stroke="#ec4899"
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Seductive Eyes, Brows, and Face Linework */}
          {/* Face profile mask contour */}
          <path
            d="M 252,150 C 265,152 278,162 282,176 C 285,185 282,192 270,198 C 258,203 245,201 242,188 L 243,180"
            fill="#ffffff"
            stroke="#000000"
            strokeWidth="3.5"
            strokeLinejoin="round"
            opacity="0.95"
          />
          
          {/* Glamorous eyebrow */}
          <path d="M 252,152 C 260,147 268,148 272,152" stroke="#000000" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          
          {/*Bedroom Seductive Eye (High eyeliner, wink) */}
          <path d="M 253,162 C 260,158 270,158 274,163" stroke="#000000" strokeWidth="5.5" strokeLinecap="round" fill="none" />
          <path d="M 271,160 L 277,157" stroke="#000000" strokeWidth="3" strokeLinecap="round" />
          <path d="M 273,163 L 278,162" stroke="#000000" strokeWidth="3" strokeLinecap="round" />
          
          {/* Playful Smirk Lips with Pink lipstick */}
          <path d="M 255,182 C 262,182 268,181 270,177" stroke="#000000" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M 258,181 C 262,185 266,184 268,181" fill="#ec4899" stroke="#000000" strokeWidth="2.5" />

          {/* Seductive Hoop Earring (Sterling Silver) */}
          <circle cx="282" cy="190" r="13" stroke="#d4d4d8" strokeWidth="4.5" fill="none" filter="url(#textShadow)" />
          {/* Hoop latch line */}
          <path d="M 276,177 L 278,184" stroke="#000000" strokeWidth="2.5" />
        </g>

        {/* 4. TILTED BOLD VARSITY STYLED 'WHITE LIES' BANNER LAYOUT */}
        <g transform="rotate(-8 250 310)" filter="url(#textShadow)">
          {/* Deep Black Text block backing to offset transparency */}
          <text
            x="250"
            y="318"
            fontFamily="Impact, Arial Black, sans-serif"
            fontWeight="950"
            fontSize="82"
            fill="#000000"
            textAnchor="middle"
            letterSpacing="2"
          >
            WHITE LIES
          </text>
          
          {/* Solid White collegiate foreground text */}
          <text
            x="252"
            y="315"
            fontFamily="Impact, Arial Black, sans-serif"
            fontWeight="950"
            fontSize="82"
            fill="#ffffff"
            stroke="#000000"
            strokeWidth="3.5"
            textAnchor="middle"
            letterSpacing="2"
          >
            WHITE LIES
          </text>
        </g>

        {/* 5. PINK BRUSH CURSIVE 'PARTY' OVERLAY */}
        {/* Decorative brush underline sweep */}
        <path
          d="M 125,372 C 210,380 295,362 385,338"
          stroke="#ec4899"
          strokeWidth="11"
          strokeLinecap="round"
          fill="none"
          filter="url(#pinkGlow)"
        />
        <path
          d="M 128,373 C 210,380 295,362 380,340"
          stroke="#ffffff"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />

        <g transform="rotate(-6 250 355)" filter="url(#textShadow)">
          {/* Underlay text for thickness and readability */}
          <text
            x="264"
            y="370"
            fontFamily="'Brush Script MT', 'Apple Chancery', 'Comic Sans MS', cursive"
            fontWeight="900"
            fontSize="86"
            fill="#18181b"
            textAnchor="middle"
          >
            Party
          </text>
          {/* Floating vibrant pink script text */}
          <text
            x="260"
            y="366"
            fontFamily="'Brush Script MT', 'Apple Chancery', 'Comic Sans MS', cursive"
            fontWeight="900"
            fontSize="86"
            fill="#f472b6"
            stroke="#18181b"
            strokeWidth="2.5"
            textAnchor="middle"
            filter="url(#pinkGlow)"
          >
            Party
          </text>
        </g>

        {/* 6. BASE 'COLLEGE TOUR' ARCS TEXT */}
        {/* Curving alignment matching the circular outline bottom */}
        <text fontStyle="normal" filter="url(#textShadow)">
          <textPath
            href="#bottomCurve"
            startOffset="50%"
            textAnchor="middle"
            fill="#e4e4e7"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize="18"
            fontWeight="900"
            letterSpacing="8"
          >
            ● COLLEGE TOUR ●
          </textPath>
        </text>
      </svg>
    </div>
  );
}
