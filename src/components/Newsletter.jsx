import { useState } from 'react'
import Underline from './Underline.jsx'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (!email) return
    setSent(true)
  }

  return (
    <section id="contact" className="newsletter section-pad">
      <div className="wrap newsletter__inner reveal reveal-slide-up">
        <div className="newsletter__blob" aria-hidden="true" />

        <h2 className="newsletter__heading">
          Subscribe to <Underline color="var(--coral)">our newsletter</Underline>
        </h2>
        <p className="newsletter__text">
          Studio notes and project stories, sent every couple of weeks. No spam, unsubscribe anytime.
        </p>

        {sent ? (
          <p className="newsletter__success" role="status">
            You&rsquo;re subscribed — thanks for joining us.
          </p>
        ) : (
          <form className="newsletter__form" onSubmit={handleSubmit}>
            <label className="visually-hidden" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="you@studio.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit" className="btn-pill">
              Subscribe now
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
