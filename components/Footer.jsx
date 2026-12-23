import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import './Footer.css';

export default function Footer() {
  const { personal, navLinks } = portfolioData;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#home" className="footer__logo">
            <span className="footer__logo-mark" aria-hidden="true">
              {personal.shortName}
            </span>
            <div>
              <strong>{personal.name}</strong>
              <span>{personal.designation}</span>
            </div>
          </a>
          <p className="footer__tagline">
            {personal.fullTitle} · Focused on accurate 3D modeling, GD&amp;T, FEA/CFD simulation, and shop-floor manufacturing excellence.
          </p>
        </div>

        <div className="footer__col">
          <h4>Navigation</h4>
          <ul>
            <li>
              <a href="#home">Home</a>
            </li>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>Contact</h4>
          <ul className="footer__contact-list">
            <li>
              <a href={personal.emailHref}>
                <FiMail aria-hidden="true" />
                {personal.email}
              </a>
            </li>
            <li>
              <a href={personal.phoneHref}>
                <FiPhone aria-hidden="true" />
                {personal.phone}
              </a>
            </li>
            <li>
              <span>
                <FiMapPin aria-hidden="true" />
                {personal.location}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>
            &copy; {currentYear} {personal.name}. All rights reserved.
          </p>
          
        </div>
      </div>
    </footer>
  );
}
