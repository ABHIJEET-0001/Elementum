import Avatar from './Avatar.jsx'
import Underline from './Underline.jsx'

const LEFT = [
  { initials: 'HD', tone: 'slate', size: 44 },
  { initials: 'IK', tone: 'plum', size: 56 },
  { initials: 'BW', tone: 'sky', size: 40 },
]

const RIGHT = [
  { initials: 'FA', tone: 'clay', size: 42 },
  { initials: 'GS', tone: 'moss', size: 60 },
  { initials: 'NR', tone: 'sand', size: 40 },
  { initials: 'QT', tone: 'clay', size: 70 },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="testimonials section-pad">
      <div className="wrap testimonials__inner">
        <div className="testimonials__avatars testimonials__avatars--left reveal reveal-slide-left reveal-delay-2" aria-hidden="true">
          {LEFT.map((a) => (
            <Avatar key={a.initials} {...a} />
          ))}
        </div>

        <div className="testimonials__body reveal reveal-slide-up">
          <h2 className="testimonials__heading">
            What our customers say <Underline>about us</Underline>
          </h2>

          <blockquote className="testimonials__quote">
            <span className="testimonials__mark" aria-hidden="true">
              &ldquo;
            </span>
            <p>
              Elementum delivered the site within the timeline we needed. By launch, our
              traffic was up fifty percent, and the team stayed easy to reach and reliable
              throughout the whole build.
            </p>
            <footer>Maren Osei &middot; Head of Growth, Faucet &amp; Co.</footer>
          </blockquote>
        </div>

        <div className="testimonials__avatars testimonials__avatars--right reveal reveal-slide-right reveal-delay-2" aria-hidden="true">
          {RIGHT.map((a) => (
            <Avatar key={a.initials} {...a} />
          ))}
        </div>
      </div>
    </section>
  )
}
