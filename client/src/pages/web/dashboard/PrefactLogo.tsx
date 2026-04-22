export function PrefactLogo({ className }: { className?: string }) {
  return (
    <div
      className={className}
      aria-hidden
      role="img"
    >
      <svg
        viewBox="0 0 48 48"
        className="h-12 w-12 drop-shadow-sm"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="24" cy="24" r="22" fill="white" stroke="#0f0f0f" strokeWidth="1.25" />
        <rect
          x="22"
          y="26"
          width="16"
          height="11"
          rx="2"
          fill="#4C8C4A"
        />
        <rect
          x="14"
          y="10"
          width="14"
          height="18"
          rx="2"
          fill="white"
          stroke="#0f0f0f"
          strokeWidth="1.1"
        />
        <text
          x="17.5"
          y="24"
          fill="#4C8C4A"
          fontSize="12"
          fontWeight="800"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          P
        </text>
        <path
          d="M10 32c3-4 6-6 8-7"
          stroke="#4C8C4A"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
