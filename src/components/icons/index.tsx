/** Small hand-drawn SVG icons not covered by react-icons. */

export function UkFlag({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 30" className={className} aria-hidden="true">
      <clipPath id="uk-clip">
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#uk-clip)" stroke="#C8102E" strokeWidth="4" />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

/** Outlined double peak mark used on the Vision / Mission / Values cards. */
export function PeakIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 36" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M4 30 L18 6 L26 20 L32 12 L44 30" strokeLinejoin="miter" />
      <path d="M10 30 L18 16 L26 30" strokeLinejoin="miter" />
    </svg>
  );
}

/** Arab League flag (simplified), used for the Arabic language option. */
export function ArabFlag({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
      <rect width="60" height="40" fill="#1f8a5b" />
      <g fill="none" stroke="#fff" strokeWidth="1.8">
        <circle cx="30" cy="20" r="13" strokeDasharray="3 2" />
        <circle cx="30" cy="20" r="8.5" />
        <path d="M33.5 15.5a6 6 0 1 0 0 9 5 5 0 0 1 0-9Z" fill="#fff" stroke="none" />
      </g>
    </svg>
  );
}
