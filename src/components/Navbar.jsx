import { useEffect, useState } from 'react';
import { FiDownload, FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import './Navbar.css';

export default function Navbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const sections = [
        'home',
        'about',
        'skills',
        'experience',
        'projects',
        'project-videos',
        'education',
        'internships',
        'certifications',
        'languages',
        'contact',
      ];
      let current = 'home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 140) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const onResize = () => {
      if (window.innerWidth > 960) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#home" className="navbar__brand" aria-label="Vasanthakumar V - Home">
          <span className="navbar__brand-mark" aria-hidden="true">
            <svg viewBox="0 0 36 36" fill="none">
              <rect x="2" y="2" width="32" height="32" rx="8" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
              <path d="M10.5 11.5L18 25.5L25.5 11.5" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="navbar__brand-text">
            <strong>{portfolioData.personal.name}</strong>
            <span>CAD / CAM / CAE</span>
          </span>
        </a>

        <nav className="navbar__nav" aria-label="Primary navigation">
          {portfolioData.navLinks.map((link) => {
            const targetId = link.href.slice(1);
            const isActive =
              activeSection === targetId ||
              (targetId === 'projects' && activeSection === 'project-videos') ||
              (targetId === 'education' &&
                (activeSection === 'internships' ||
                  activeSection === 'certifications' ||
                  activeSection === 'languages'));
            return (
              <a
                key={link.href}
                href={link.href}
                className={`navbar__link ${isActive ? 'is-active' : ''}`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            className="navbar__icon-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light content' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light content' : 'dark'} mode`}
          >
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
          </button>

          <a
            href={portfolioData.personal.resumeUrl}
            download={portfolioData.personal.resumeFileName}
            className="navbar__resume-btn"
          >
            <FiDownload />
            <span>Resume</span>
          </a>

          <button
            type="button"
            className="navbar__hamburger"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`navbar__mobile ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <nav className="navbar__mobile-nav" aria-label="Mobile navigation">
          {portfolioData.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="navbar__mobile-link"
              onClick={handleLinkClick}
            >
              {link.label}
            </a>
          ))}
          <a
            href={portfolioData.personal.resumeUrl}
            download={portfolioData.personal.resumeFileName}
            className="btn btn--primary navbar__mobile-cta"
            onClick={handleLinkClick}
          >
            <FiDownload />
            <span>Download Resume</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
