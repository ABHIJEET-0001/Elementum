/* ---------------------------------------------------------------
   Design tokens
   Palette:
   --ink        #16160F  near-black with a warm cast, primary text
   --ink-soft   #55554C  secondary text
   --cream      #FBF9F4  alternating section background
   --paper      #FFFFFF  base background
   --pink       #F6BBD4  highlighter marker (warm)
   --mint       #C9E4CE  highlighter marker (cool)
   --yellow     #F0B429  underline / accent stroke
   --coral      #EF5A38  connective squiggle + shapes
   --violet     #5B3FE0  blob accent
   Type: Bricolage Grotesque (display, quirky/organic) + Inter (body/utility)
------------------------------------------------------------------ */

:root {
  --ink: #16160f;
  --ink-soft: #5c5b52;
  --cream: #fbf9f4;
  --paper: #ffffff;
  --pink: #f6bbd4;
  --mint: #c9e4ce;
  --yellow: #f0b429;
  --coral: #ef5a38;
  --violet: #5b3fe0;

  --font-display: 'Bricolage Grotesque', 'Segoe UI', sans-serif;
  --font-body: 'Inter', 'Segoe UI', sans-serif;

  --container: 1180px;
  --gutter: clamp(20px, 5vw, 64px);
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--font-body);
  -webkit-font-smoothing: antialiased;
  line-height: 1.5;
}

img {
  max-width: 100%;
  display: block;
}

a {
  color: inherit;
  text-decoration: none;
}

button {
  font-family: inherit;
}

:focus-visible {
  outline: 2px solid var(--violet);
  outline-offset: 3px;
  border-radius: 4px;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.001ms !important;
    transition-duration: 0.001ms !important;
    scroll-behavior: auto !important;
  }
}

.wrap {
  max-width: var(--container);
  margin: 0 auto;
  padding: 0 var(--gutter);
}

.eyebrow {
  font-family: var(--font-body);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-soft);
}

/* ---------------- Highlighter marker span ---------------- */
.mark {
  position: relative;
  display: inline-block;
  padding: 0 0.15em;
}
.mark::before {
  content: '';
  position: absolute;
  inset: 12% -2% 6%;
  background: var(--mark-color, var(--pink));
  border-radius: 40% 45% 40% 48% / 55% 50% 55% 45%;
  z-index: -1;
  transform: rotate(-0.6deg);
}
.mark--mint { --mark-color: var(--mint); }
.mark--pink { --mark-color: var(--pink); }

.underline-stroke {
  position: relative;
  display: inline-block;
}
.underline-stroke svg {
  position: absolute;
  left: 2%;
  right: 2%;
  bottom: -0.14em;
  width: 96%;
  height: 0.3em;
}

/* ---------------- Buttons / links ---------------- */
.btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-body);
  font-weight: 600;
  font-size: 15px;
  color: var(--ink);
  cursor: pointer;
  background: none;
  border: none;
  padding: 0;
}
.btn .btn-line {
  width: 34px;
  height: 1px;
  background: var(--ink);
  transition: width 0.25s ease;
}
.btn:hover .btn-line {
  width: 50px;
}

.btn-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--ink);
  color: var(--paper);
  border: none;
  border-radius: 999px;
  padding: 15px 32px;
  font-weight: 600;
  font-size: 15px;
  cursor: pointer;
  transition: transform 0.2s ease, background 0.2s ease;
}
.btn-pill:hover {
  background: var(--violet);
  transform: translateY(-2px);
}

/* ---------------- Hero ---------------- */
.hero {
  overflow: hidden;
  text-align: center;
}
.hero__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
}
.hero__headline {
  font-size: clamp(34px, 6.4vw, 68px);
  max-width: 920px;
}
.hero__callout {
  max-width: 560px;
  border: 1.5px solid var(--yellow);
  border-radius: 18px;
  padding: 18px 24px;
  transform: rotate(-0.4deg);
}
.hero__callout p {
  font-size: 15px;
  color: var(--ink-soft);
}
.hero__blob {
  position: absolute;
  top: 18%;
  right: 6%;
  width: 60px;
  height: 78px;
  background: var(--violet);
  border-radius: 62% 38% 55% 45% / 60% 45% 55% 40%;
  opacity: 0.9;
  display: none;
}
.hero__squiggle {
  position: absolute;
  left: -40px;
  top: 30%;
  width: 90px;
  height: 260px;
  background: none;
  display: none;
}

.avatar-cluster {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  row-gap: 14px;
  padding: 8px 0 4px;
}

@media (min-width: 640px) {
  .hero__blob,
  .hero__squiggle {
    display: block;
  }
}

/* ---------------- Avatar placeholder ---------------- */
.avatar {
  border-radius: 50%;
  border: 3px solid var(--paper);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--paper);
  font-family: var(--font-display);
  font-weight: 600;
  flex-shrink: 0;
  box-shadow: 0 6px 18px rgba(22, 22, 15, 0.12);
}

/* ---------------- Navbar ---------------- */
.navbar {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(255, 255, 255, 0.86);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(22, 22, 15, 0.07);
}
.navbar__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 76px;
}
.navbar__logo {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 22px;
  letter-spacing: -0.02em;
}
.navbar__links {
  display: none;
  gap: 34px;
  font-size: 15px;
  font-weight: 500;
}
.navbar__links a {
  position: relative;
  padding-bottom: 4px;
}
.navbar__links a::after {
  content: '';
  position: absolute;
  left: 0;
  right: 100%;
  bottom: 0;
  height: 2px;
  background: var(--coral);
  transition: right 0.2s ease;
}
.navbar__links a:hover::after {
  right: 0;
}
.navbar__toggle {
  display: flex;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
}
.navbar__toggle span {
  width: 22px;
  height: 2px;
  background: var(--ink);
  border-radius: 2px;
}
.navbar__mobile {
  display: flex;
  flex-direction: column;
  padding: 8px var(--gutter) 20px;
  gap: 4px;
  border-top: 1px solid rgba(22, 22, 15, 0.07);
}
.navbar__mobile a {
  padding: 12px 0;
  font-weight: 500;
  border-bottom: 1px solid rgba(22, 22, 15, 0.06);
}

@media (min-width: 860px) {
  .navbar__links {
    display: flex;
  }
  .navbar__toggle {
    display: none;
  }
}

/* ---------------- Approach / feature rows ---------------- */
.approach__inner {
  display: flex;
  flex-direction: column;
  gap: 56px;
}
.approach__squiggle {
  display: none;
  width: 100%;
  max-width: 420px;
  margin: -20px auto;
  height: 40px;
}

.feature-row {
  display: flex;
  flex-direction: column-reverse;
  align-items: center;
  gap: 32px;
}
.feature-row__copy {
  text-align: center;
  max-width: 460px;
}
.feature-row__title {
  font-size: clamp(26px, 3.4vw, 36px);
  margin-bottom: 14px;
}
.feature-row__text {
  color: var(--ink-soft);
  font-size: 15px;
  margin-bottom: 18px;
}
.feature-row__visual {
  position: relative;
  flex-shrink: 0;
}
.feature-row__glow {
  position: absolute;
  inset: -10%;
  background: radial-gradient(circle, rgba(239, 90, 56, 0.16), transparent 70%);
  z-index: -1;
}
.feature-row__circle {
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: linear-gradient(155deg, #4b4640, #23221d);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 20px 40px rgba(22, 22, 15, 0.16);
}
.feature-row__shape {
  position: absolute;
  width: 34px;
  height: 34px;
}
.feature-row__shape--triangle {
  clip-path: polygon(50% 0, 0 100%, 100% 100%);
  bottom: -10px;
  right: -6px;
  transform: rotate(-8deg);
}
.feature-row__shape--arrow {
  clip-path: polygon(0 35%, 60% 35%, 60% 10%, 100% 50%, 60% 90%, 60% 65%, 0 65%);
  top: -8px;
  left: -10px;
  transform: rotate(6deg);
}
.feature-row__shape--coral { background: var(--coral); }
.feature-row__shape--pink { background: var(--pink); }

@media (min-width: 860px) {
  .approach__squiggle {
    display: block;
  }
  .feature-row {
    flex-direction: row;
    justify-content: space-between;
    text-align: left;
    gap: 60px;
  }
  .feature-row--reverse {
    flex-direction: row-reverse;
  }
  .feature-row__copy {
    text-align: left;
  }
}

/* ---------------- Services ---------------- */
.services__heading {
  font-size: clamp(30px, 4.4vw, 44px);
  margin-bottom: 40px;
}
.services__list {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid rgba(22, 22, 15, 0.12);
}
.services__row {
  display: grid;
  grid-template-columns: 1fr auto;
  grid-template-areas:
    'title arrow'
    'label label';
  align-items: center;
  gap: 6px 16px;
  padding: 22px 0;
  border-bottom: 1px solid rgba(22, 22, 15, 0.12);
  transition: padding-left 0.25s ease;
}
.services__row:hover {
  padding-left: 10px;
  background: var(--cream);
}
.services__label {
  grid-area: label;
  font-size: 13px;
  color: var(--ink-soft);
}
.services__title {
  grid-area: title;
  font-family: var(--font-display);
  font-size: clamp(19px, 2.6vw, 26px);
  font-weight: 500;
}
.services__arrow {
  grid-area: arrow;
  font-size: 20px;
  transition: transform 0.25s ease;
}
.services__row:hover .services__arrow {
  transform: translateX(6px);
  color: var(--coral);
}

@media (min-width: 720px) {
  .services__row {
    grid-template-columns: 260px 1fr auto;
    grid-template-areas: 'label title arrow';
  }
}

/* ---------------- Testimonials ---------------- */
.testimonials__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28px;
}
.testimonials__avatars {
  display: none;
  gap: 16px;
}
.testimonials__body {
  max-width: 620px;
  text-align: center;
}
.testimonials__heading {
  font-size: clamp(26px, 3.6vw, 36px);
  margin-bottom: 28px;
}
.testimonials__quote {
  margin: 0;
  background: var(--cream);
  border-radius: 22px;
  padding: 36px 30px;
  position: relative;
}
.testimonials__mark {
  font-family: var(--font-display);
  font-size: 46px;
  color: var(--ink-soft);
  opacity: 0.5;
  line-height: 0;
  display: block;
  margin-bottom: 6px;
}
.testimonials__quote p {
  font-size: 16px;
  color: var(--ink-soft);
  margin-bottom: 14px;
}
.testimonials__quote footer {
  font-size: 13px;
  font-weight: 600;
  color: var(--ink);
}

@media (min-width: 900px) {
  .testimonials__inner {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
  .testimonials__avatars {
    display: flex;
    flex-direction: column;
  }
  .testimonials__avatars--left { align-items: flex-end; }
  .testimonials__avatars--right { align-items: flex-start; }
}

/* ---------------- Newsletter ---------------- */
.newsletter {
  background: var(--mint);
  text-align: center;
  overflow: hidden;
}
.newsletter__inner {
  position: relative;
  max-width: 560px;
}
.newsletter__blob {
  position: absolute;
  top: -30px;
  right: -10px;
  width: 46px;
  height: 60px;
  background: var(--violet);
  border-radius: 60% 40% 55% 45% / 55% 50% 50% 45%;
  display: none;
}
.newsletter__heading {
  font-size: clamp(28px, 4vw, 40px);
  margin-bottom: 14px;
}
.newsletter__text {
  color: var(--ink-soft);
  font-size: 15px;
  margin-bottom: 26px;
}
.newsletter__form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 420px;
  margin: 0 auto;
}
.newsletter__form input {
  padding: 15px 20px;
  border-radius: 999px;
  border: 1.5px solid rgba(22, 22, 15, 0.18);
  font-size: 15px;
  background: var(--paper);
}
.newsletter__form input:focus-visible {
  border-color: var(--ink);
}
.newsletter__success {
  font-weight: 600;
  color: var(--ink);
}
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

@media (min-width: 560px) {
  .newsletter__form {
    flex-direction: row;
  }
  .newsletter__form input {
    flex: 1;
  }
  .newsletter__blob {
    display: block;
  }
}

/* ---------------- Footer ---------------- */
.footer {
  background: var(--mint);
  border-top: 1px solid rgba(22, 22, 15, 0.1);
  padding: 48px 0 28px;
}
.footer__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 32px;
  padding-bottom: 36px;
}
.footer__heading {
  font-family: var(--font-body);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  margin-bottom: 16px;
}
.footer__links {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 14px;
  color: var(--ink-soft);
}
.footer__links a:hover {
  color: var(--ink);
  text-decoration: underline;
}
.footer__address {
  font-style: normal;
  font-size: 14px;
  color: var(--ink-soft);
  line-height: 1.7;
}
.footer__bottom {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 20px;
  border-top: 1px solid rgba(22, 22, 15, 0.12);
  font-size: 13px;
  color: var(--ink-soft);
}
.footer__bottom span:first-child {
  font-family: var(--font-display);
  font-weight: 700;
  color: var(--ink);
  font-size: 16px;
}

@media (min-width: 720px) {
  .footer__grid {
    grid-template-columns: repeat(4, 1fr);
  }
  .footer__bottom {
    flex-direction: row;
    justify-content: space-between;
  }
}

/* ---------------- Section rhythm ---------------- */
section {
  position: relative;
}

.section-pad {
  padding: clamp(56px, 9vw, 128px) 0;
}

h1, h2, h3 {
  font-family: var(--font-display);
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.01em;
  margin: 0;
}

p {
  margin: 0;
}
