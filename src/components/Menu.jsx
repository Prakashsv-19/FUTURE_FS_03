import { useState } from 'react'
import { Info, MessageCircle } from 'lucide-react'
import { CAFE_INFO, MENU_CATEGORIES } from '../data/cafeData'

export default function Menu() {
  const [activeCategoryId, setActiveCategoryId] = useState(
    MENU_CATEGORIES[0].id
  )

  const activeCategory =
    MENU_CATEGORIES.find((cat) => cat.id === activeCategoryId) ||
    MENU_CATEGORIES[0]

  return (
    <section
      id="menu"
      className="section section--surface"
      aria-labelledby="menu-heading"
    >
      <div className="container">
        <div className="menu-header">
          <div>
            <span className="eyebrow">Curated Selections</span>
            <h2 id="menu-heading" className="section-title">
              Our Café Menu
            </h2>
          </div>
          <p className="section-lead">
            Explore coffee, tea, chilled beverages, snacks, and desserts —
            arranged by category for easy browsing.
          </p>
        </div>

        <div className="menu-notice" role="note" aria-label="Menu disclaimer">
          <Info size={18} className="menu-notice__icon" aria-hidden="true" />
          <p>
            <strong>Illustrative Proposal Menu:</strong> The items and prices
            (*) shown below are sample/demo entries created for this website
            concept and await verification with SAGO CAFE before publishing as
            confirmed offerings.
          </p>
        </div>

        <div
          className="menu-tabs"
          role="tablist"
          aria-label="Menu categories"
        >
          {MENU_CATEGORIES.map((category) => {
            const isSelected = category.id === activeCategory.id
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                id={`tab-${category.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${category.id}`}
                className={`menu-tab ${isSelected ? 'menu-tab--active' : ''}`}
                onClick={() => setActiveCategoryId(category.id)}
              >
                {category.label}
              </button>
            )
          })}
        </div>

        <div
          id={`panel-${activeCategory.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeCategory.id}`}
          className="menu-layout"
        >
          <div className="menu-showcase">
            <figure className="menu-showcase__frame">
              <img
                key={activeCategory.id}
                src={activeCategory.image}
                alt={activeCategory.imageAlt}
                className="menu-showcase__img"
              />
            </figure>
            <div className="menu-showcase__caption">
              <span className="menu-showcase__category">
                {activeCategory.label}
              </span>
              <span>{activeCategory.caption}</span>
            </div>
          </div>

          <div className="menu-list">
            <div className="menu-list__header">
              <h3 className="menu-list__title">{activeCategory.label}</h3>
              <span className="menu-list__tag">Illustrative Sample</span>
            </div>

            <ul>
              {activeCategory.items.map((item) => (
                <li key={item.name} className="menu-item">
                  <div className="menu-item__info">
                    <h4 className="menu-item__name">{item.name}</h4>
                    <p className="menu-item__desc">{item.description}</p>
                  </div>
                  <div className="menu-item__meta">
                    <span className="menu-item__price">{item.price}</span>
                    <span className="menu-item__sample">Sample price</span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="menu-list__footer">
              <span>
                * Sample pricing &amp; items pending café confirmation.
              </span>
              <a
                href={CAFE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline-dark"
              >
                <MessageCircle size={16} />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
