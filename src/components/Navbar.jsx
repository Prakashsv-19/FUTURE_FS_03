import { useEffect, useState } from 'react'
import { Menu as MenuIcon, X, ArrowUpRight } from 'lucide-react'
import { CAFE_INFO, NAV_LINKS } from '../data/cafeData'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18)

      const offset = window.scrollY + 140
      for (let i = NAV_LINKS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(NAV_LINKS[i].id)
        if (el && el.offsetTop <= offset) {
          setActiveId(NAV_LINKS[i].id)
          break
        }
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    if (menuOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  const handleLinkClick = (id) => {
    setActiveId(id)
    setMenuOpen(false)
  }

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a
          href="#home"
          className="navbar__brand"
          onClick={() => handleLinkClick('home')}
        >
          <span className="navbar__logo">{CAFE_INFO.name}</span>
          <span className="navbar__city">Trichy</span>
        </a>

        <nav className="navbar__links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`navbar__link ${
                activeId === link.id ? 'navbar__link--active' : ''
              }`}
              onClick={() => handleLinkClick(link.id)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="navbar__toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} /> : <MenuIcon size={20} />}
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={`mobile-drawer ${menuOpen ? 'mobile-drawer--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <ul className="mobile-drawer__list">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                className="mobile-drawer__link"
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => handleLinkClick(link.id)}
              >
                <span>{link.label}</span>
                <ArrowUpRight size={18} />
              </a>
            </li>
          ))}
        </ul>

        <div className="mobile-drawer__meta">
          <span>{CAFE_INFO.city}</span>
          <a href={CAFE_INFO.phoneHref} tabIndex={menuOpen ? 0 : -1}>
            {CAFE_INFO.phoneDisplay}
          </a>
        </div>
      </div>
    </header>
  )
}
