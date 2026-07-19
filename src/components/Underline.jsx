export default function Underline({ children, color = 'var(--yellow)' }) {
  return (
    <span className="underline-stroke reveal">
      {children}
      <svg viewBox="0 0 120 14" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M2 9C20 3 40 3 60 8C80 13 100 13 118 6"
          stroke={color}
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </span>
  )
}
