export function PulseLogo({ className }: { readonly className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      aria-hidden="true"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        width="40"
        height="40"
        rx="13"
        className="fill-ink dark:fill-[#233a52]"
      />
      <circle cx="27.5" cy="13" r="5.5" fill="#FFD166" />
      <path
        d="M6.5 24h6.2l3.1-7.2 5.2 13 4.2-10.1 2.8 4.3h5.5"
        stroke="#8FD3FF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
