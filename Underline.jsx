import { useState } from 'react'

const LINKS = ['Home', 'Studio', 'Services', 'Contact', 'FAQs']

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="wrap navbar__inner">
        <a href="#top" className="navbar__logo">
          Elementum
        </a>

        <nav className="navbar__links" aria-label="Primary">
          {LINKS.map((label) => (
            <a key={label} href={`#${label.toLowerCase()}`}>
              {label}
            </a>
          ))}
        </nav>

        <button
          className="navbar__toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {open && (
        <nav className="navbar__mobile" aria-label="Mobile">
          {LINKS.map((label) => (
            <a key={label} href={`#${label.toLowerCase()}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
