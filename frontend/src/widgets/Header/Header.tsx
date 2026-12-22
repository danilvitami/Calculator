import { useState } from 'react'
import { Link } from 'react-router-dom'
import { HEADER_LINKS, ROUTES } from '@/app/router/routes'
import { Button } from '@/shared/ui'
import './Header.scss'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className="header">
      <div className="header__container">
        <Link className="header__logo" to={ROUTES.loan} onClick={closeMenu}>
          NeoBank
        </Link>
        <nav
          className={`header__nav${isMenuOpen ? ' header__nav--open' : ''}`}
          id="header-nav"
          aria-label="Main navigation"
        >
          {HEADER_LINKS.map((link) => (
            <Link
              key={link.label}
              className={`header__link${link.active ? ' header__link--active' : ''}`}
              to={link.to}
              onClick={closeMenu}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="header__actions">
          <Button className="header__button" to={ROUTES.loan}>
            Online Bank
          </Button>
          <button
            className={`header__burger${isMenuOpen ? ' header__burger--open' : ''}`}
            type="button"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="header-nav"
            onClick={() => setIsMenuOpen((value) => !value)}
          >
            <span className="header__burger-line" />
            <span className="header__burger-line" />
            <span className="header__burger-line" />
          </button>
        </div>
      </div>
    </header>
  )
}
