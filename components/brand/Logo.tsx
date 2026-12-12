export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#0B0F1A" />
      <path d="M16 5.5 L18.2 13.8 L26.5 16 L18.2 18.2 L16 26.5 L13.8 18.2 L5.5 16 L13.8 13.8 Z" fill="#FFFFFF" />
      <circle cx="16" cy="16" r="2.1" fill="#2563EB" />
      <circle cx="24.5" cy="7.5" r="1.3" fill="#0EA5E9" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5 font-semibold tracking-tight">
      <LogoMark />
      <span className="text-lg leading-none">
        Альтаир <span className="text-blue">Live</span>
      </span>
    </span>
  );
}
