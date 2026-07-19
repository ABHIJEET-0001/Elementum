import Underline from './Underline.jsx'
import AvatarCluster from './AvatarCluster.jsx'

export default function Hero() {
  return (
    <section id="home" className="hero section-pad">
      <div className="hero__blob" aria-hidden="true" />
      <div className="hero__squiggle" aria-hidden="true" />

      <div className="wrap hero__inner">
        <h1 className="hero__headline reveal reveal-slide-up">
          The <Underline>thinkers</Underline> and doers are{' '}
          <span className="mark mark--pink">changing</span> the{' '}
          <span className="mark mark--mint">status</span> quo with us.
        </h1>

        <div className="hero__callout reveal reveal-slide-up reveal-delay-2">
          <p>
            We&rsquo;re a team of strategists, designers, communicators and researchers.
            Together, we believe progress only happens when you refuse to play it safe.
          </p>
        </div>

        <AvatarCluster />
      </div>
    </section>
  )
}
