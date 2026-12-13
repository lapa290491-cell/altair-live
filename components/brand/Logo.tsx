export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#0B3B73" />
      <path d="M16 5.5 L18.2 13.8 L26.5 16 L18.2 18.2 L16 26.5 L13.8 18.2 L5.5 16 L13.8 13.8 Z" fill="#FFFFFF" />
      <circle cx="16" cy="16" r="2.1" fill="#FF5B45" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="logo">
      <LogoMark />
      <span>
        Альтаир<em>.</em>live
      </span>
    </span>
  );
}
