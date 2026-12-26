export function NyayaPathLogo({ variant = 'dark', name = 'NyayaPath', sub = 'Legal Aid Navigation · MP' }) {
  const isLight = variant === 'light';

  return (
    <span className="inline-flex items-center gap-3 shrink-0">
      {/* Original geometric pathway mark — not a government seal or emblem */}
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="40"
          height="40"
          rx="8"
          fill={isLight ? '#FFFFFF' : '#173B66'}
        />
        {/* Clean stepped architectural pathway leading forward */}
        <path
          d="M11 29L17.5 14H22.5L29 29"
          stroke={isLight ? '#173B66' : '#FFFFFF'}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Inner road perspective line */}
        <path
          d="M20 29V21.5"
          stroke={isLight ? '#287C78' : '#7EC4BF'}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Restrained saffron destination marker */}
        <circle cx="20" cy="11" r="2.6" fill="#D99A32" />
      </svg>

      <span className="flex flex-col leading-tight">
        <span
          className={`text-[1.1875rem] font-bold tracking-tight ${
            isLight ? 'text-white' : 'text-[#173B66]'
          }`}
        >
          {name}
        </span>
        <span
          className={`text-[0.6875rem] font-medium tracking-wide ${
            isLight ? 'text-[#DCE5EF]' : 'text-[#4A5968]'
          }`}
        >
          {sub}
        </span>
      </span>
    </span>
  );
}
