interface BrandLogoProps {
  inverted?: boolean
  showDemoBadge?: boolean
}

export function BrandLogo({ inverted = false, showDemoBadge = true }: BrandLogoProps) {
  return (
    <a
      href="#top"
      className="inline-flex items-center gap-2.5 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6324F5]"
      aria-label="PalmPay Demo Home"
    >
      <svg
        width="36"
        height="36"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="18"
          fill={inverted ? '#FFFFFF' : 'url(#nav-palmpay-grad)'}
        />
        <path
          d="M21 44V20H34.5C40.299 20 45 24.701 45 30.5C45 36.299 40.299 41 34.5 41H27.5V44H21ZM27.5 34.8H34.2C36.6853 34.8 38.7 32.7853 38.7 30.3C38.7 27.8147 36.6853 25.8 34.2 25.8H27.5V34.8Z"
          fill={inverted ? '#6324F5' : '#FFFFFF'}
        />
        <circle cx="44" cy="44" r="5" fill={inverted ? '#C4B5FD' : '#DDD6FE'} />
        <defs>
          <linearGradient
            id="nav-palmpay-grad"
            x1="0"
            y1="0"
            x2="64"
            y2="64"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#6324F5" />
            <stop offset="1" stopColor="#7B3FF2" />
          </linearGradient>
        </defs>
      </svg>
      <span className="flex items-center gap-2">
        <span
          className={`font-display text-xl font-extrabold tracking-tight ${
            inverted ? 'text-white' : 'text-[#111827] dark:text-white'
          }`}
        >
          PalmPay
        </span>
        {showDemoBadge && (
          <span
            className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
              inverted
                ? 'bg-white/15 text-white/90'
                : 'border border-[#6324F5]/15 bg-[#F5F2FF] text-[#6324F5] dark:border-[#7B3FF2]/30 dark:bg-[#6324F5]/20 dark:text-[#C4B5FD]'
            }`}
          >
            Demo
          </span>
        )}
      </span>
    </a>
  )
}
