export default function FeatureRow({ reverse = false, title, text, illustration, shape = 'triangle', tone = 'coral' }) {
  return (
    <div className={`feature-row${reverse ? ' feature-row--reverse' : ''}`}>
      <div className="feature-row__copy">
        <h2 className="feature-row__title">{title}</h2>
        <p className="feature-row__text">{text}</p>
        <button className="btn">
          Read more <span className="btn-line" />
        </button>
      </div>

      <div className="feature-row__visual">
        <div className="feature-row__glow" aria-hidden="true" />
        <div className="feature-row__circle">{illustration}</div>
        <span className={`feature-row__shape feature-row__shape--${shape} feature-row__shape--${tone}`} aria-hidden="true" />
      </div>
    </div>
  )
}
