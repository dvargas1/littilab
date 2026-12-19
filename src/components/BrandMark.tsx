import React from "react";

/**
 * Exact mathematical half of the "Encontro Criativo" symbol (viewBox 0 0 200 220, center 100 110).
 * Rotating this path 180deg around (100, 110) produces an airtight kiss-fit seam
 * while leaving a crisp 4-pointed sparkle in pure negative space at the center.
 */
export const ENCONTRO_HALF_PATH =
  "M 20 115 L 20 44 A 32 32 0 0 1 84 44 L 84 72 C 96 56, 113 50, 132 50 C 161 50, 180 69, 180 98 L 180 105 C 180 86, 166 72, 148 72 C 132 72, 122 84, 112 99 Q 104 94, 100 75 C 96 102, 92 106, 65 110 Q 81 113, 88 121 C 78 136, 68 148, 52 148 C 34 148, 20 134, 20 115 Z";

/** Soft rounded 5-pointed star for the dots of the two "i"s in "litti" */
function SoftStar({ cx, cy, size = 14, fill = "#FF6B0A" }: { cx: number; cy: number; size?: number; fill?: string }) {
  const points: string[] = [];
  const outerR = size;
  const innerR = size * 0.52;
  for (let i = 0; i < 10; i++) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    points.push(`${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return (
    <polygon
      points={points.join(" ")}
      fill={fill}
      stroke={fill}
      strokeWidth={size * 0.36}
      strokeLinejoin="round"
    />
  );
}

interface EncontroSymbolProps {
  className?: string;
  size?: number;
  pinkColor?: string;
  orangeColor?: string;
}

export const EncontroSymbol: React.FC<EncontroSymbolProps> = ({
  className = "",
  size = 44,
  pinkColor = "#FF3A6B",
  orangeColor = "#FF6B0A",
}) => {
  const height = Math.round(size * 1.1);
  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 200 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      shapeRendering="geometricPrecision"
    >
      <path d={ENCONTRO_HALF_PATH} fill={pinkColor} />
      <path
        d={ENCONTRO_HALF_PATH}
        transform="rotate(180 100 110)"
        fill={orangeColor}
      />
    </svg>
  );
};

interface LittiSignatureProps {
  variant?: "dark" | "light";
  className?: string;
  symbolSize?: number;
  stacked?: boolean;
}

/**
 * Official Litti Lab Signature:
 * Encontro Criativo symbol + bespoke vector "litti" (lighter hooked stems + 2 soft orange stars) + "lab" (bold rounded)
 */
export const LittiSignature: React.FC<LittiSignatureProps> = ({
  variant = "dark",
  className = "",
  symbolSize = 38,
  stacked = false,
}) => {
  const wordColor = variant === "dark" ? "#48105B" : "#FFF8F2";

  const wordmark = (
    <svg
      viewBox="0 0 404 118"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={stacked ? "h-12 w-auto" : "h-8 sm:h-9 w-auto"}
      aria-label="litti lab"
    >
      {/* --- "litti" (lighter rounded tubular stroke with subtle curved baseline hooks) --- */}
      {/* l */}
      <path
        d="M 18 18 L 18 86 C 18 98, 25 102.5, 36 102.5"
        stroke={wordColor}
        strokeWidth="15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* first i stem + soft orange star */}
      <path
        d="M 60 50 L 60 102.5"
        stroke={wordColor}
        strokeWidth="15"
        strokeLinecap="round"
      />
      <SoftStar cx={60} cy={23} size={11.5} fill="#FF6B0A" />

      {/* first t */}
      <path
        d="M 96 28 L 96 86 C 96 98, 103 102.5, 114 102.5"
        stroke={wordColor}
        strokeWidth="15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 81 50 L 113 50"
        stroke={wordColor}
        strokeWidth="14"
        strokeLinecap="round"
      />

      {/* second t */}
      <path
        d="M 142 28 L 142 86 C 142 98, 149 102.5, 160 102.5"
        stroke={wordColor}
        strokeWidth="15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 127 50 L 159 50"
        stroke={wordColor}
        strokeWidth="14"
        strokeLinecap="round"
      />

      {/* second i stem + soft orange star */}
      <path
        d="M 184 50 L 184 102.5"
        stroke={wordColor}
        strokeWidth="15"
        strokeLinecap="round"
      />
      <SoftStar cx={184} cy={23} size={11.5} fill="#FF6B0A" />

      {/* --- "lab" (chunkier, bolder rounded geometric strokes aligned to y=10..110) --- */}
      {/* bold l */}
      <path
        d="M 222 22 L 222 98"
        stroke={wordColor}
        strokeWidth="24"
        strokeLinecap="round"
      />

      {/* bold a */}
      <circle
        cx="275"
        cy="75"
        r="24"
        stroke={wordColor}
        strokeWidth="22"
      />
      <path
        d="M 299 51 L 299 99"
        stroke={wordColor}
        strokeWidth="22"
        strokeLinecap="round"
      />

      {/* bold b */}
      <path
        d="M 334 21 L 334 99"
        stroke={wordColor}
        strokeWidth="22"
        strokeLinecap="round"
      />
      <circle
        cx="358"
        cy="75"
        r="24"
        stroke={wordColor}
        strokeWidth="22"
      />
    </svg>
  );

  if (stacked) {
    return (
      <div className={`inline-flex flex-col items-center gap-3 select-none ${className}`}>
        <EncontroSymbol size={symbolSize * 1.45} />
        {wordmark}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <EncontroSymbol size={symbolSize} className="shrink-0" />
      {wordmark}
    </div>
  );
};

/**
 * Four-pointed negative-space star motif used as editorial divider/sparkle
 */
export const FourPointSparkle: React.FC<{
  className?: string;
  size?: number;
  fill?: string;
}> = ({ className = "", size = 18, fill = "#FF6B0A" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M20 0C21.5 14.5 25.5 18.5 40 20C25.5 21.5 21.5 25.5 20 40C18.5 25.5 14.5 21.5 0 20C14.5 18.5 18.5 14.5 20 0Z"
      fill={fill}
    />
  </svg>
);

/**
 * Brand Pattern: "Encontros repetidos"
 * Subtle geometric pattern repeating the Encontro symbol alternated with generous breathing room.
 */
export const EncontrosPattern: React.FC<{
  id: string;
  opacity?: number;
  variant?: "light" | "dark" | "color";
  className?: string;
}> = ({ id, opacity = 0.14, variant = "color", className = "" }) => {
  const pink =
    variant === "dark" ? "#FFF8F2" : variant === "light" ? "#48105B" : "#FF3A6B";
  const orange =
    variant === "dark" ? "#FFE1E9" : variant === "light" ? "#FF3A6B" : "#FF6B0A";

  return (
    <svg
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={id}
          width="132"
          height="132"
          patternUnits="userSpaceOnUse"
        >
          {/* Primary Encontro */}
          <g transform="translate(16, 14) scale(0.17)">
            <path d={ENCONTRO_HALF_PATH} fill={pink} />
            <path
              d={ENCONTRO_HALF_PATH}
              transform="rotate(180 100 110)"
              fill={orange}
            />
          </g>
          {/* Alternated rotated Encontro with generous breathing space */}
          <g transform="translate(82, 80) scale(0.17) rotate(90 100 110)">
            <path d={ENCONTRO_HALF_PATH} fill={orange} />
            <path
              d={ENCONTRO_HALF_PATH}
              transform="rotate(180 100 110)"
              fill={pink}
            />
          </g>
          {/* Subtle micro four-point dot accent */}
          <circle cx="98" cy="32" r="2" fill={pink} fillOpacity="0.45" />
          <circle cx="32" cy="98" r="2" fill={orange} fillOpacity="0.45" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
};

/**
 * Tactile SVG Paper Grain Overlay (zero external asset, ultra-lightweight)
 */
export const PaperGrainOverlay: React.FC = () => (
  <svg
    className="pointer-events-none fixed inset-0 z-50 h-full w-full opacity-[0.032] mix-blend-multiply"
    aria-hidden="true"
  >
    <filter id="litti-paper-grain">
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.82"
        numOctaves="3"
        stitchTiles="stitch"
      />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="100%" height="100%" filter="url(#litti-paper-grain)" />
  </svg>
);
