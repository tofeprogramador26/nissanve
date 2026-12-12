interface NissanBrandMarkProps {
  className?: string;
}

export function NissanBrandMark({ className = 'w-7 h-7' }: NissanBrandMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M32 7C19.2 7 8.7 16.4 7.1 28.5h5.8C14.4 19.6 22.4 12.8 32 12.8s17.6 6.8 19.1 15.7h5.8C55.3 16.4 44.8 7 32 7zm19.1 28.5C49.6 44.4 41.6 51.2 32 51.2s-17.6-6.8-19.1-15.7H7.1C8.7 47.6 19.2 57 32 57s23.3-9.4 24.9-21.5h-5.8z" />
      <rect x="4" y="29.7" width="56" height="4.6" rx="0.8" />
    </svg>
  );
}
