import type { SVGProps } from "react";

export function BowlLogoMark({ className = "w-9 h-9", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Warm steam wisps */}
      <path
        d="M14 14.5C13.2 12.6 15.2 11.2 14.2 9.2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M20 13.5C19.2 11.5 21.2 10 20.2 7.8"
        stroke="#B85016"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M26 14.5C25.2 12.6 27.2 11.2 26.2 9.2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Chopsticks */}
      <path
        d="M23.5 18.5L35 9.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M26 20L36.5 13.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      {/* Bowl body */}
      <path
        d="M7 20H33C33 27.4 27.5 32.5 20 32.5C12.5 32.5 7 27.4 7 20Z"
        fill="currentColor"
      />
      {/* Foot ring */}
      <rect x="15.5" y="32" width="9" height="2.4" rx="1" fill="currentColor" />
    </svg>
  );
}

export function UtensilsSolidIcon({ className = "w-7 h-7", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M7.5 4.5V12.5C7.5 14.4 9 15.9 10.8 16.1V27.5H13.2V16.1C15 15.9 16.5 14.4 16.5 12.5V4.5H14.5V11H13V4.5H11V11H9.5V4.5H7.5Z"
        fill="currentColor"
      />
      <path
        d="M22.5 4.5C20.2 4.5 18.8 7 18.8 10.6C18.8 13.4 19.9 15.6 21.5 16.1V27.5H24V4.5H22.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SealCheckIcon({ className = "w-7 h-7", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M16 3.5L19.1 5.8L22.9 5.5L24.2 9.1L27.5 11L26.9 14.8L28.8 18.1L26.1 20.8L25.7 24.6L22 25.4L19.6 28.4L16 27.1L12.4 28.4L10 25.4L6.3 24.6L5.9 20.8L3.2 18.1L5.1 14.8L4.5 11L7.8 9.1L9.1 5.5L12.9 5.8L16 3.5Z"
        fill="currentColor"
      />
      <path
        d="M11.8 16.2L14.7 19.1L20.5 13.2"
        stroke="#F5F1EB"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WalletSolidIcon({ className = "w-7 h-7", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M5.5 9.5C5.5 7.8 6.8 6.5 8.5 6.5H23.5C24.6 6.5 25.5 7.4 25.5 8.5V10.5H8.5C7.7 10.5 7.2 11 7.2 11.7C7.2 12.4 7.7 12.9 8.5 12.9H26.5C27.3 12.9 28 13.6 28 14.4V23.5C28 25.2 26.7 26.5 25 26.5H8.5C6.8 26.5 5.5 25.2 5.5 23.5V9.5Z"
        fill="currentColor"
      />
      <circle cx="22.8" cy="19.5" r="1.8" fill="#F5F1EB" />
    </svg>
  );
}

export function ClockOutlineIcon({ className = "w-5 h-5", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.75" />
      <path d="M12 7.2V12.2L15.4 14" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

export function PinIcon({ className = "w-4 h-4", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M10 2.2C6.8 2.2 4.2 4.8 4.2 8C4.2 12.3 10 17.8 10 17.8C10 17.8 15.8 12.3 15.8 8C15.8 4.8 13.2 2.2 10 2.2ZM10 10.2C8.8 10.2 7.8 9.2 7.8 8C7.8 6.8 8.8 5.8 10 5.8C11.2 5.8 12.2 6.8 12.2 8C12.2 9.2 11.2 10.2 10 10.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function BagIcon({ className = "w-5 h-5", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M6.5 8.5H17.5L18.8 20H5.2L6.5 8.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9 8.5V6.8C9 5.1 10.3 3.8 12 3.8C13.7 3.8 15 5.1 15 6.8V8.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SearchIcon({ className = "w-4 h-4", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
      <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.75" />
      <path d="M13.2 13.2L17 17" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

export function QrisGlyph({ className = "w-5 h-5", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <rect x="3" y="3" width="7" height="7" stroke="currentColor" strokeWidth="1.8" />
      <rect x="5.5" y="5.5" width="2" height="2" fill="currentColor" />
      <rect x="14" y="3" width="7" height="7" stroke="currentColor" strokeWidth="1.8" />
      <rect x="16.5" y="5.5" width="2" height="2" fill="currentColor" />
      <rect x="3" y="14" width="7" height="7" stroke="currentColor" strokeWidth="1.8" />
      <rect x="5.5" y="16.5" width="2" height="2" fill="currentColor" />
      <path d="M14 14H17V17H14V14ZM18 18H21V21H18V18ZM14 19H16V21H14V19ZM19 14H21V16H19V14Z" fill="currentColor" />
    </svg>
  );
}
