interface BrandLogoProps {
  size?: number;
  glow?: boolean;
  className?: string;
}

/**
 * Geometric SYEDCORE monogram mark echoing the crisp angular white emblem
 * used in the navigation bar and central orbital core.
 */
export function BrandLogo({ size = 34, glow = false, className = '' }: BrandLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
      style={
        glow
          ? { filter: 'drop-shadow(0 0 12px rgba(255, 255, 255, 0.72))' }
          : undefined
      }
    >
      {/* Top horizontal bar */}
      <path
        d="M11 10H37"
        stroke="#FFFFFF"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      {/* Angular S / Sigma inner spine */}
      <path
        d="M14 10L29 24L14 38"
        stroke="#FFFFFF"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Bottom horizontal bar */}
      <path
        d="M11 38H37"
        stroke="#FFFFFF"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      {/* Subtle geometric accent chevron */}
      <path
        d="M34 17L38 24L34 31"
        stroke="#C59BFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
