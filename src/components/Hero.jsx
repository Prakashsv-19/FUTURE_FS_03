import { ArrowRight, MapPin } from 'lucide-react'
import { HERO_MEDIA } from '../data/cafeData'

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="hero__media" aria-hidden="true">
        <img
          src={HERO_MEDIA.image}
          alt={HERO_MEDIA.alt}
          className="hero__image"
        />
        <div className="hero__scrim" />
      </div>

      <div className="container hero__content">
        <div className="hero__inner">
          <p className="hero__kicker">SAGO CAFE · Trichy, Tamil Nadu</p>
          <h1 id="hero-heading" className="hero__title">
            Good Coffee. Good Moments.
          </h1>
          <p className="hero__subtitle">
            Your everyday escape for refreshing drinks, delicious bites and
            memorable moments.
          </p>
          <div className="hero__actions">
            <a href="#menu" className="btn btn--primary">
              <span>Explore Menu</span>
              <ArrowRight size={17} />
            </a>
            <a href="#contact" className="btn btn--outline-light">
              <MapPin size={17} />
              <span>Find Us</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
