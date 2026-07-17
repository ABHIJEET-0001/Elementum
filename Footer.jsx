import Underline from './Underline.jsx'
import FeatureRow from './FeatureRow.jsx'
import Squiggle from './Squiggle.jsx'

function MeetingIllustration() {
  return (
    <svg viewBox="0 0 120 120" width="60%" aria-hidden="true">
      <rect x="18" y="66" width="84" height="8" rx="4" fill="#fff" opacity="0.9" />
      <circle cx="40" cy="46" r="14" fill="#fff" opacity="0.95" />
      <circle cx="80" cy="42" r="17" fill="#fff" opacity="0.75" />
      <path d="M26 74C26 60 32 52 40 52C48 52 54 60 54 74" stroke="#fff" strokeWidth="4" fill="none" />
      <path d="M62 74C62 56 70 45 80 45C90 45 98 56 98 74" stroke="#fff" strokeWidth="4" fill="none" />
    </svg>
  )
}

function WorkshopIllustration() {
  return (
    <svg viewBox="0 0 120 120" width="60%" aria-hidden="true">
      <rect x="14" y="70" width="92" height="6" rx="3" fill="#fff" opacity="0.9" />
      <rect x="24" y="48" width="34" height="24" rx="4" fill="#fff" opacity="0.85" />
      <circle cx="84" cy="42" r="15" fill="#fff" opacity="0.95" />
      <path d="M72 74C72 58 78 48 84 48C90 48 96 58 96 74" stroke="#fff" strokeWidth="4" fill="none" />
      <path d="M28 44L44 44" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}

export default function Approach() {
  return (
    <section id="studio" className="approach section-pad">
      <div className="wrap approach__inner">
        <FeatureRow
          title={
            <>
              <Underline>Tomorrow</Underline> should be better than{' '}
              <span className="mark mark--mint">today</span>
            </>
          }
          text="We're a team of strategists, designers, communicators and researchers. Together, we believe progress only happens when you refuse to play it safe."
          illustration={<MeetingIllustration />}
          shape="triangle"
          tone="coral"
        />

        <Squiggle className="approach__squiggle" />

        <FeatureRow
          reverse
          title={
            <>
              <span className="mark mark--mint">See</span> how we can help you{' '}
              <Underline>progress</Underline>
            </>
          }
          text="We add a layer of fearless insight and action that helps changemakers accelerate progress in brand, design, digital, comms and social research."
          illustration={<WorkshopIllustration />}
          shape="arrow"
          tone="pink"
        />
      </div>
    </section>
  )
}
