const COLUMNS = [
  {
    heading: 'Company',
    links: ['Home', 'Studio', 'Services', 'Blog'],
  },
  {
    heading: 'Terms & policies',
    links: ['Privacy policy', 'Terms & conditions', 'Explore', 'Accessibility'],
  },
  {
    heading: 'Follow us',
    links: ['Instagram', 'LinkedIn', 'YouTube', 'Twitter'],
  },
]

export default function Footer() {
  return (
    <footer id="faqs" className="footer">
      <div className="wrap footer__inner">
        <div className="footer__grid">
          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3 className="footer__heading">{col.heading}</h3>
              <ul className="footer__links">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#top">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="footer__heading">Reach us</h3>
            <address className="footer__address">
              1498 Fulton St, Suite 2D
              <br />
              Chicago, IL 63867
              <br />
              (123) 456 7890
              <br />
              info@elementum.com
            </address>
          </div>
        </div>

        <div className="footer__bottom">
          <span>Elementum</span>
          <span>&copy; {new Date().getFullYear()} Elementum. All rights reserved.</span>
        </div>
      </div>
    </footer>
  )
}
