import {
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Clock,
} from 'lucide-react'
import { InstagramIcon } from './Icons'
import { CAFE_INFO } from '../data/cafeData'

export default function Contact() {
  return (
    <section
      id="contact"
      className="section section--surface"
      aria-labelledby="contact-heading"
    >
      <div className="container contact-grid">
        <div>
          <span className="eyebrow">Visit &amp; Connect</span>
          <h2 id="contact-heading" className="section-title">
            Find SAGO CAFE in Trichy
          </h2>
          <p className="section-lead" style={{ marginTop: '1rem' }}>
            Reach out by phone or WhatsApp for general enquiries, follow along
            on Instagram, or open directions to plan your visit.
          </p>

          <div className="contact-details">
            <div className="contact-row">
              <MapPin
                size={20}
                className="contact-row__icon"
                aria-hidden="true"
              />
              <div>
                <p className="contact-row__label">Location</p>
                <p className="contact-row__value">
                  <strong>{CAFE_INFO.name}</strong>
                  <br />
                  {CAFE_INFO.publicAddress}
                </p>
                <p className="contact-row__note">{CAFE_INFO.addressNote}</p>
              </div>
            </div>

            <div className="contact-row">
              <Phone
                size={20}
                className="contact-row__icon"
                aria-hidden="true"
              />
              <div>
                <p className="contact-row__label">Phone</p>
                <p className="contact-row__value">
                  <a
                    href={CAFE_INFO.phoneHref}
                    className="contact-row__link"
                  >
                    {CAFE_INFO.phoneDisplay}
                  </a>
                </p>
              </div>
            </div>

            <div className="contact-row">
              <InstagramIcon size={20} className="contact-row__icon" />
              <div>
                <p className="contact-row__label">Instagram</p>
                <p className="contact-row__value">
                  <a
                    href={CAFE_INFO.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-row__link"
                  >
                    {CAFE_INFO.instagramHandle}
                  </a>
                </p>
              </div>
            </div>

            <div className="contact-row">
              <Clock
                size={20}
                className="contact-row__icon"
                aria-hidden="true"
              />
              <div>
                <p className="contact-row__label">Opening Hours</p>
                <p className="contact-row__value">
                  To be confirmed with {CAFE_INFO.name}
                </p>
                <p className="contact-row__note">
                  Please call or message on WhatsApp to confirm daily timings.
                </p>
              </div>
            </div>
          </div>
        </div>

        <aside className="contact-card" aria-label="Quick contact actions">
          <div>
            <h3 className="contact-card__title">Plan Your Visit</h3>
            <p className="contact-card__text" style={{ marginTop: '0.65rem' }}>
              Need directions, seating availability, or general café details?
              Connect directly using the options below.
            </p>
          </div>

          <div className="contact-card__actions">
            <a
              href={CAFE_INFO.mapsDirectionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--dark"
            >
              <Navigation size={17} />
              <span>Get Google Maps Directions</span>
            </a>

            <a
              href={CAFE_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              <MessageCircle size={17} />
              <span>WhatsApp Enquiry</span>
            </a>

            <a href={CAFE_INFO.phoneHref} className="btn btn--outline-dark">
              <Phone size={17} />
              <span>Call {CAFE_INFO.phoneDisplay}</span>
            </a>

            <a
              href={CAFE_INFO.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline-dark"
            >
              <InstagramIcon size={17} />
              <span>Follow {CAFE_INFO.instagramHandle}</span>
            </a>
          </div>

          <p className="contact-card__disclaimer">
            WhatsApp is provided for general enquiries only; online ordering is
            not currently offered through this website.
          </p>
        </aside>
      </div>
    </section>
  )
}
