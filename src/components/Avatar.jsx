const PALETTE = {
  clay: '#E7A07C',
  moss: '#8FA98A',
  slate: '#7C8AA6',
  plum: '#9C7FB0',
  sand: '#E0C48C',
  sky: '#8CB6C9',
}

export default function Avatar({ initials, tone = 'clay', size = 64, style, className = '' }) {
  return (
    <div
      className={`avatar ${className}`}
      style={{
        width: size,
        height: size,
        background: PALETTE[tone] || PALETTE.clay,
        ...style,
      }}
    >
      <span style={{ fontSize: size * 0.32 }}>{initials}</span>
    </div>
  )
}
