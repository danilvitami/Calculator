import { Link } from 'react-router-dom'
import './Header.scss'

const links = ['Credit card', 'Product', 'Account', 'Resources']

export function Header() {
  return (
    <header className="header">
      <div className="header__container">
        <Link className="header__logo" to="/loan">
          NeoBank
        </Link>
        <nav className="header__nav" aria-label="Main navigation">
          {links.map((link) => (
            <Link
              key={link}
              className={`header__link${link === 'Credit card' ? ' header__link--active' : ''}`}
              to="/loan"
            >
              {link}
            </Link>
          ))}
        </nav>
        <Link className="header__button" to="/loan">
          Online Bank
        </Link>
      </div>
    </header>
  )
}
