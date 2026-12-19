import { Link } from 'react-router-dom'
import logo from '../../assets/neoflex-logo.png'
import './Footer.scss'

const links = [
  'About bank',
  'Ask a Question',
  'Quality of service',
  'Requisites',
  'Press center',
  'Bank career',
  'Investors',
  'Analytics',
  'Business and processes',
  'Compliance and business ethics',
]

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__top">
          <img className="footer__logo" src={logo} alt="NeoFlex" />
          <div className="footer__contacts">
            <a className="footer__phone" href="tel:+74959842513">
              +7 (495) 984 25 13
            </a>
            <a className="footer__email" href="mailto:info@neoflex.ru">
              info@neoflex.ru
            </a>
          </div>
        </div>
        <nav className="footer__nav" aria-label="Footer navigation">
          {links.map((link) => (
            <Link className="footer__link" to="/loan" key={link}>
              {link}
            </Link>
          ))}
        </nav>
        <p className="footer__cookie">
          We use cookies to personalize our services and improve the user experience of our website.
          Cookies are small files containing information about previous visits to a website. If you
          do not want to use cookies, please change your browser settings
        </p>
      </div>
    </footer>
  )
}
