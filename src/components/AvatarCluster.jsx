import Avatar from './Avatar.jsx'

const TEAM = [
  { initials: 'JM', tone: 'clay', size: 72, lift: 0 },
  { initials: 'RK', tone: 'slate', size: 58, lift: 18 },
  { initials: 'AO', tone: 'moss', size: 76, lift: -6 },
  { initials: 'TN', tone: 'sand', size: 58, lift: 14 },
  { initials: 'DP', tone: 'plum', size: 68, lift: -10 },
  { initials: 'YL', tone: 'sky', size: 56, lift: 16 },
  { initials: 'CB', tone: 'clay', size: 74, lift: -4 },
  { initials: 'MS', tone: 'slate', size: 58, lift: 12 },
]

export default function AvatarCluster() {
  return (
    <div className="avatar-cluster" role="img" aria-label="Photos of eight members of the Elementum team">
      {TEAM.map((member, i) => (
        <Avatar
          key={member.initials}
          initials={member.initials}
          tone={member.tone}
          size={member.size}
          className="reveal reveal-scale-in"
          style={{
            marginTop: member.lift,
            marginLeft: i === 0 ? 0 : -18,
            transitionDelay: `${300 + i * 60}ms`
          }}
        />
      ))}
    </div>
  )
}
