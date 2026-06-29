interface DuckMascotProps {
  color: string;
  size?: number;
  className?: string;
}

/**
 * A simple, friendly duck mascot drawn as inline SVG so it can be tinted to
 * any result color and rendered without external assets.
 */
export default function DuckMascot({
  color,
  size = 160,
  className,
}: DuckMascotProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="มาสคอตเป็ด JelloDucks"
      className={className}
    >
      {/* soft shadow */}
      <ellipse cx="100" cy="178" rx="56" ry="10" fill={color} opacity="0.18" />

      {/* body */}
      <path
        d="M44 118c0-31 25-56 56-56s56 25 56 56c0 27-22 46-56 46s-56-19-56-46z"
        fill={color}
      />

      {/* head */}
      <circle cx="100" cy="78" r="40" fill={color} />

      {/* belly highlight */}
      <ellipse cx="100" cy="128" rx="34" ry="30" fill="#ffffff" opacity="0.22" />

      {/* wing */}
      <path
        d="M132 116c10 6 14 18 9 27-7 12-24 12-33 5 8-4 16-13 18-22 1-4 3-8 6-10z"
        fill="#000000"
        opacity="0.12"
      />

      {/* eyes */}
      <circle cx="88" cy="74" r="6.5" fill="#1f2933" />
      <circle cx="112" cy="74" r="6.5" fill="#1f2933" />
      <circle cx="90" cy="72" r="2.2" fill="#ffffff" />
      <circle cx="114" cy="72" r="2.2" fill="#ffffff" />

      {/* cheeks */}
      <circle cx="74" cy="86" r="6" fill="#ffffff" opacity="0.35" />
      <circle cx="126" cy="86" r="6" fill="#ffffff" opacity="0.35" />

      {/* beak */}
      <path
        d="M90 90h20c5 0 9 4 9 9s-4 9-9 9H90c-5 0-9-4-9-9s4-9 9-9z"
        fill="#f4a623"
      />
      <path d="M84 99h32" stroke="#d98c12" strokeWidth="2.5" strokeLinecap="round" />

      {/* tiny tuft */}
      <path
        d="M100 38c4-6 10-9 16-8-3 5-3 11-1 16-6-2-12-3-15-8z"
        fill={color}
      />

      {/* feet */}
      <path
        d="M82 162c-3 6-3 12 0 14M118 162c3 6 3 12 0 14"
        stroke="#f4a623"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}
