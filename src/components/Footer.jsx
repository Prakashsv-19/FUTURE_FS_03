import { MapPin, Phone } from 'lucide-react'
import { InstagramIcon } from './Icons'
import { CAFE_INFO, NAV_LINKS } from '../data/cafeData'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <p className="footer__brand">{CAFE_INFO.name}</p>
            <p className="footer__tagline">
              {CAFE_INFO.tagline} A calm, welcoming café concept crafted for
              Tiruchirappalli, Tamil Nadu.
            </p>
          </div>

          <div>
            <h2 className="footer__heading">Navigation</h2>
            <ul className="footer__list">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={link.href} className="footer__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer__heading">Contact</h2>
            <ul className="footer__list">
              <li>
                <a href={CAFE_INFO.phoneHref} className="footer__link">
                  <Phone size={15} aria-hidden="true" />
                  <span>{CAFE_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={CAFE_INFO.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__link"
                >
                  <InstagramIcon size={15} />
                  <span>{CAFE_INFO.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={CAFE_INFO.mapsDirectionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__link"
                >
                  <MapPin size={15} aria-hidden="true" />
                  <span>{CAFE_INFO.city}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            &copy; {CURRENT_YEAR} {CAFE_INFO.name}. All rights reserved.
          </p>
          <p>
            Website concept prepared for {CAFE_INFO.name}, Trichy.
          </p>
        </div>
      </div>
    </footer>
  )
}
