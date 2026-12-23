import { FiArrowDownRight, FiDownload, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import './Hero.css';

export default function Hero() {
  const { personal } = portfolioData;

  return (
    <section id="home" className="hero">
      {/* Animated Engineering Blueprint Background */}
      <div className="hero__backdrop" aria-hidden="true">
        <div className="hero__grid" />
        <div className="hero__orb hero__orb--one" />
        <div className="hero__orb hero__orb--two" />
        <svg className="hero__drafting-svg" viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid slice">
          <g stroke="rgba(56, 189, 248, 0.12)" fill="none" strokeWidth="1">
            <circle cx="960" cy="340" r="215" strokeDasharray="6 8" className="hero__spin-slow" />
            <circle cx="960" cy="340" r="285" strokeOpacity="0.45" />
            <circle cx="140" cy="610" r="150" strokeDasharray="4 6" className="hero__spin-reverse" />
            <line x1="720" y1="340" x2="1190" y2="340" strokeDasharray="8 6" />
            <line x1="960" y1="80" x2="960" y2="600" strokeDasharray="8 6" />
            <path d="M56 112 H112 M56 112 V168" stroke="rgba(56, 189, 248, 0.28)" strokeWidth="1.5" />
            <path d="M1144 632 H1088 M1144 632 V576" stroke="rgba(56, 189, 248, 0.28)" strokeWidth="1.5" />
          </g>
        </svg>
      </div>

      <div className="container hero__container">
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot" aria-hidden="true" />
            <span>{personal.availabilityNote}</span>
          </div>

          <h1 className="hero__name">{personal.name}</h1>

          <div className="hero__role-group">
            <p className="hero__designation">{personal.designation}</p>
            <span className="hero__specialization">{personal.specialization} Specialist</span>
          </div>

          <p className="hero__intro">{personal.heroIntro}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              <span>View My Work</span>
              <FiArrowDownRight />
            </a>
            <a
              href={personal.resumeUrl}
              download={personal.resumeFileName}
              className="btn btn--glass"
            >
              <FiDownload />
              <span>Download Resume</span>
            </a>
            <a href="#contact" className="btn btn--outline-dark">
              <FiMail />
              <span>Contact Me</span>
            </a>
          </div>

          <div className="hero__meta">
            <span className="hero__meta-item">
              <FiMapPin />
              {personal.location}
            </span>
            <a href={personal.emailHref} className="hero__meta-item hero__meta-link">
              <FiMail />
              {personal.email}
            </a>
            <a href={personal.phoneHref} className="hero__meta-item hero__meta-link">
              <FiPhone />
              {personal.phone}
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__portrait-frame">
            <span className="hero__corner hero__corner--tl" aria-hidden="true" />
            <span className="hero__corner hero__corner--tr" aria-hidden="true" />
            <span className="hero__corner hero__corner--bl" aria-hidden="true" />
            <span className="hero__corner hero__corner--br" aria-hidden="true" />

            <div className="hero__portrait-inner">
              <img
                src={personal.photoUrl}
                alt={`Professional portrait of ${personal.name}, Mechanical Design Engineer`}
                className="hero__portrait-img"
                width="402"
                height="520"
                loading="eager"
                decoding="sync"
              />
            </div>

            <div className="hero__float-chip hero__float-chip--top">
              <span className="hero__chip-label">Core Suite</span>
              <strong>SolidWorks · CATIA · NX</strong>
            </div>

            <div className="hero__float-chip hero__float-chip--bottom">
              <span className="hero__chip-label">Simulation</span>
              <strong>ANSYS FEA &amp; CFD</strong>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="hero__scroll-indicator" aria-label="Scroll to About section">
        <span className="hero__scroll-line" />
        <span className="hero__scroll-text">Scroll</span>
      </a>
    </section>
  );
}
