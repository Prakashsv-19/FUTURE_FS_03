import { ABOUT_MEDIA } from '../data/cafeData'

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container about-grid">
        <div>
          <figure className="about__media">
            <img
              src={ABOUT_MEDIA.image}
              alt={ABOUT_MEDIA.alt}
              className="about__image"
              loading="lazy"
            />
          </figure>
          <p className="about__caption">
            Illustrative café ambience preview — actual SAGO CAFE photography
            can be featured here.
          </p>
        </div>

        <div className="about__body">
          <span className="eyebrow">Welcome to Sago Cafe</span>
          <h2 id="about-heading" className="section-title">
            A Little Place for Good Moments
          </h2>
          <p className="about__text">
            Set in the heart of Trichy, SAGO CAFE is imagined as a calm,
            welcoming pause in the middle of a busy day — a place to slow down
            over freshly brewed coffee, share refreshing cold beverages, and
            enjoy comforting snacks in a relaxed atmosphere.
          </p>
          <p className="about__text">
            Whether you are dropping by for a morning cup, catching up with
            friends over chilled drinks and light bites, or taking an unhurried
            evening break, every corner is meant to feel warm, approachable, and
            easy to return to.
          </p>

          <div className="about__pillars">
            <div>
              <h3 className="about__pillar-label">Warm Hospitality</h3>
              <p className="about__pillar-desc">
                An unhurried neighborhood setting designed for comfortable
                conversations and everyday visits.
              </p>
            </div>
            <div>
              <h3 className="about__pillar-label">Crafted Pairings</h3>
              <p className="about__pillar-desc">
                Hot brews, chilled coolers, snacks, and sweet treats brought
                together under one roof.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
