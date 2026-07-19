export default function Squiggle({ className = '', color = 'var(--coral)', flip = false }) {
  return (
    <svg
      className={`${className} reveal`}
      viewBox="0 0 400 60"
      fill="none"
      preserveAspectRatio="none"
      style={{ transform: flip ? 'scaleX(-1)' : 'none' }}
      aria-hidden="true"
    >
      <path
        d="M2 30C40 4 70 4 100 30C130 56 160 56 190 30C220 4 250 4 280 30C310 56 340 56 370 30"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  )
}
