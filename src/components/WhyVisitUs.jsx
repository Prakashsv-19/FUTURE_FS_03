import { Coffee, Sparkles, Utensils } from 'lucide-react'
import { WHY_VISIT_ITEMS } from '../data/cafeData'

const ICON_MAP = {
  coffee: Coffee,
  utensils: Utensils,
  sparkles: Sparkles,
}

export default function WhyVisitUs() {
  return (
    <section
      id="why-visit"
      className="section section--dark"
      aria-labelledby="why-visit-heading"
    >
      <div className="container">
        <div className="highlights-header">
          <div>
            <span className="eyebrow">The Sago Experience</span>
            <h2 id="why-visit-heading" className="section-title">
              Why Visit Us
            </h2>
          </div>
          <p className="section-lead">
            A relaxed neighborhood rhythm built around simple comforts, warm
            hospitality, and time well spent.
          </p>
        </div>

        <div className="highlights-grid">
          {WHY_VISIT_ITEMS.map((item) => {
            const Icon = ICON_MAP[item.icon] || Coffee
            return (
              <article key={item.number} className="highlight-card">
                <div className="highlight-card__top">
                  <span className="highlight-card__num">{item.number}</span>
                  <span className="highlight-card__icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                </div>
                <h3 className="highlight-card__title">{item.title}</h3>
                <p className="highlight-card__desc">{item.description}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
