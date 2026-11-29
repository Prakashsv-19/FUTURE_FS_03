import { GALLERY_ITEMS } from '../data/cafeData'

export default function Gallery() {
  return (
    <section id="gallery" className="section" aria-labelledby="gallery-heading">
      <div className="container">
        <div className="gallery-header">
          <div>
            <span className="eyebrow">Visual Moodboard</span>
            <h2 id="gallery-heading" className="section-title">
              Coffee, Craft &amp; Calm Corners
            </h2>
          </div>
          <p className="section-lead">
            A visual glimpse of specialty coffee pours, chilled drinks, light
            bites, desserts, and cozy café seating.
          </p>
        </div>

        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item) => (
            <figure key={item.id} className="gallery-item">
              <div className="gallery-item__frame">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="gallery-item__img"
                  loading="lazy"
                />
              </div>
              <figcaption className="gallery-item__meta">
                <span className="gallery-item__title">{item.title}</span>
                <span className="gallery-item__category">{item.category}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="gallery-note">
          Note: Gallery visuals above are illustrative editorial café
          photographs prepared for this website proposal and can be replaced
          with official photography of SAGO CAFE.
        </p>
      </div>
    </section>
  )
}
