export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden>
      <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M10 18c2 3 10 3 12 0M12 13.5h.01M20 13.5h.01"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M16 7v3M16 22v3M7 16h3M22 16h3"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}

export function HighFiveScreens({ className = "h-20 w-24" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 96 80" fill="none" aria-hidden>
      <rect x="8" y="18" width="42" height="48" rx="4" stroke="currentColor" strokeWidth="2" />
      <rect x="42" y="8" width="42" height="48" rx="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="24" cy="40" r="7" stroke="currentColor" strokeWidth="1.6" />
      <path d="M18 52c2.5-4 9.5-4 12 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="64" cy="30" r="7" stroke="currentColor" strokeWidth="1.6" />
      <path d="M58 42c2.5-4 9.5-4 12 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M34 36l8-4 8 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 66h16M50 56h16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}

export function FlowerLaptop({ className = "h-36 w-40" }: { className?: string }) {
  return (
    <svg className={`illustration-svg ${className}`} viewBox="0 0 160 140" fill="none" aria-hidden>
      <rect x="28" y="72" width="90" height="52" rx="6" stroke="currentColor" strokeWidth="2.2" />
      <path d="M28 88h90" stroke="currentColor" strokeWidth="2" />
      <circle cx="48" cy="104" r="4" fill="currentColor" />
      <circle cx="68" cy="104" r="4" fill="currentColor" />
      <circle cx="88" cy="104" r="4" fill="currentColor" />
      <path d="M110 104h-8M110 112h-12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M78 72c4-28 22-42 38-44" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="120" cy="28" r="16" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="120" cy="28" r="6" fill="currentColor" />
      <path d="M120 8v6M120 42v6M100 28h6M134 28h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M108 16c4 4 4 12 0 16M132 16c-4 4-4 12 0 16"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <ellipse cx="96" cy="52" rx="10" ry="6" stroke="currentColor" strokeWidth="1.8" transform="rotate(-30 96 52)" />
      <ellipse cx="108" cy="58" rx="9" ry="5" stroke="currentColor" strokeWidth="1.8" transform="rotate(20 108 58)" />
    </svg>
  );
}

export function ShirtFriends({ className = "h-36 w-44" }: { className?: string }) {
  return (
    <svg className={`illustration-svg ${className}`} viewBox="0 0 176 140" fill="none" aria-hidden>
      <ellipse cx="62" cy="122" rx="36" ry="8" fill="currentColor" opacity="0.08" />
      <path d="M40 70c0-18 12-32 28-32s28 14 28 32v40H40V70z" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="68" cy="30" r="14" stroke="currentColor" strokeWidth="2.2" />
      <path d="M56 28h.01M78 28h.01M62 36c2 3 10 3 12 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M48 78h40M52 90h32" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.5" />
      <circle cx="68" cy="72" r="8" stroke="currentColor" strokeWidth="1.6" />
      <path d="M100 55l42-8 8 38-42 10-8-40z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="124" cy="72" r="7" stroke="currentColor" strokeWidth="1.6" />
      <path d="M112 58c6-2 18-4 26-2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M148 78c6 4 14 18 10 28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="158" cy="108" r="8" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function GrowthPlant({ className = "h-36 w-40" }: { className?: string }) {
  return (
    <svg className={`illustration-svg ${className}`} viewBox="0 0 160 140" fill="none" aria-hidden>
      <path d="M40 118c20-40 40-58 70-68" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="118" cy="42" r="14" stroke="currentColor" strokeWidth="2" />
      <circle cx="118" cy="42" r="5" fill="currentColor" />
      <path d="M78 88c-8-14-4-28 8-34M92 74c8-10 22-12 30-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="52" cy="98" r="10" stroke="currentColor" strokeWidth="2" />
      <path d="M46 96h.01M56 96h.01M48 102c1.5 2 6 2 8 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M38 118h50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M70 50c-2-14 8-28 22-30" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M28 70l8 6 8-10 8 12 8-8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.55" />
      <circle cx="100" cy="22" r="2" fill="currentColor" />
      <circle cx="132" cy="28" r="2" fill="currentColor" />
      <circle cx="140" cy="52" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function ExpertCash({ className = "h-36 w-36" }: { className?: string }) {
  return (
    <svg className={`illustration-svg ${className}`} viewBox="0 0 140 140" fill="none" aria-hidden>
      <circle cx="70" cy="32" r="16" stroke="currentColor" strokeWidth="2.2" />
      <path d="M54 58c0-10 8-18 16-18s16 8 16 18v10H54V58z" stroke="currentColor" strokeWidth="2.2" />
      <path d="M48 68h44l6 40H42l6-40z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="30" y="78" width="36" height="24" rx="3" stroke="currentColor" strokeWidth="1.8" transform="rotate(-12 30 78)" />
      <circle cx="48" cy="90" r="6" stroke="currentColor" strokeWidth="1.4" />
      <path d="M42 90h12M48 84v12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M86 100h18M90 108h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.5" />
      <path d="M58 28c8-4 16-4 24 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function WorldCreative({ className = "h-36 w-36" }: { className?: string }) {
  return (
    <svg className={`illustration-svg ${className}`} viewBox="0 0 140 140" fill="none" aria-hidden>
      <circle cx="70" cy="72" r="34" stroke="currentColor" strokeWidth="2.2" />
      <ellipse cx="70" cy="72" rx="16" ry="34" stroke="currentColor" strokeWidth="1.6" />
      <path d="M36 72h68M42 54h56M42 90h56" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M92 38c14 6 22 18 24 32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M108 48l10-2-2 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M48 104c-12-8-18-22-16-36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M40 90l-10 4 4-10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M70 28v-8M70 124v-8M28 72h-8M120 72h-8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />
      <circle cx="96" cy="48" r="3" fill="currentColor" />
      <circle cx="46" cy="94" r="3" fill="currentColor" />
    </svg>
  );
}

export function GrowthStairs({ className = "h-36 w-36" }: { className?: string }) {
  return (
    <svg className={`illustration-svg ${className}`} viewBox="0 0 140 140" fill="none" aria-hidden>
      <path d="M30 118h28v-22h28V74h28V48h18" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="98" cy="28" r="12" stroke="currentColor" strokeWidth="2" />
      <path d="M90 26h.01M104 26h.01M94 32c1.5 2 6 2 8 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M88 42c-2 8 2 16 10 20l8-14c-8-2-14-4-18-6z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M108 62l10 28M88 64l-6 26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M118 48l8-10M122 54l10-2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function ProcessChair({ className = "h-36 w-36" }: { className?: string }) {
  return (
    <svg className={`illustration-svg ${className}`} viewBox="0 0 140 140" fill="none" aria-hidden>
      <circle cx="72" cy="30" r="14" stroke="currentColor" strokeWidth="2.2" />
      <path d="M62 28h.01M80 28h.01M66 34c2 3 10 3 12 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M52 58c0-10 10-16 20-16s20 6 20 16v28H52V58z" stroke="currentColor" strokeWidth="2.2" />
      <rect x="48" y="86" width="48" height="10" rx="3" stroke="currentColor" strokeWidth="2" />
      <path d="M56 96v20M88 96v20M48 116h48" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M40 70h12M88 66h18v24H88" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="72" cy="62" r="6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function NoContract({ className = "h-36 w-36" }: { className?: string }) {
  return (
    <svg className={`illustration-svg ${className}`} viewBox="0 0 140 140" fill="none" aria-hidden>
      <rect x="38" y="28" width="64" height="84" rx="6" stroke="currentColor" strokeWidth="2.2" />
      <path d="M50 28v-8c0-4 4-8 12-8h16c8 0 12 4 12 8v8" stroke="currentColor" strokeWidth="2" />
      <path d="M52 52h36M52 66h36M52 80h24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="88" cy="96" r="16" stroke="currentColor" strokeWidth="2" />
      <path d="M80 96h16M88 88v16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M78 88c4 2 8 6 10 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}

export function HappinessGuaranteed({ className = "h-36 w-40" }: { className?: string }) {
  return (
    <svg className={`illustration-svg ${className}`} viewBox="0 0 160 140" fill="none" aria-hidden>
      <circle cx="52" cy="48" r="16" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="108" cy="48" r="16" stroke="currentColor" strokeWidth="2.2" />
      <path d="M40 46h.01M60 46h.01M44 54c2.5 3 11 3 14 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M96 46h.01M116 46h.01M100 54c2.5 3 11 3 14 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M68 58c4 14 20 14 24 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M36 78c8 20 28 32 44 32s36-12 44-32" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="96" y="78" width="40" height="32" rx="4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="116" cy="94" r="8" stroke="currentColor" strokeWidth="1.5" />
      <path d="M24 90h16M24 100h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.45" />
    </svg>
  );
}

export function ChestIcon({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <path
        d="M8 20h32v18a3 3 0 01-3 3H11a3 3 0 01-3-3V20z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path d="M6 20l4-10h28l4 10" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M8 28h32" stroke="currentColor" strokeWidth="2" />
      <rect x="20" y="24" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="24" cy="28" r="1.5" fill="currentColor" />
    </svg>
  );
}
