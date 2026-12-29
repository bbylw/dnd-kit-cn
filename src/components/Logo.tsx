interface LogoMarkProps {
  size?: number;
}

export function LogoMark({ size = 36 }: LogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className="logo-mark-svg"
    >
      <rect x="2" y="2" width="36" height="36" rx="11" fill="#12131a" stroke="currentColor" strokeWidth="2" />
      <rect x="8.5" y="8.5" width="10" height="10" rx="3" fill="#d8f36b" />
      <rect x="21.5" y="8.5" width="10" height="10" rx="3" fill="#fffdf8" />
      <rect x="8.5" y="21.5" width="10" height="10" rx="3" fill="#fffdf8" />
      <rect x="21.5" y="21.5" width="10" height="10" rx="3" fill="#2f4bff" />
      <circle cx="28" cy="10" r="4.2" fill="#ff6b4a" stroke="#12131a" strokeWidth="1.8" />
    </svg>
  );
}

interface BrandProps {
  compact?: boolean;
}

export function Brand({ compact = false }: BrandProps) {
  return (
    <span className="brand-lockup">
      <LogoMark size={36} />
      {!compact && (
        <>
          <span className="brand-name">dnd-kit</span>
          <span className="brand-pill">中文站</span>
        </>
      )}
    </span>
  );
}
