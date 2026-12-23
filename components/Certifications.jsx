import { FiAward, FiGlobe, FiShield } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './Certifications.css';

export default function Certifications() {
  const [sectionRef, isVisible] = useReveal();

  return (
    <section id="certifications" className="section section--primary">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={sectionRef}>
        <div className="credentials__grid">
          {/* Certifications & Training */}
          <div className="credentials__col">
            <div className="section-header credentials__header">
             
              <h2 className="section-title">Certifications &amp; Training</h2>
              <p className="section-subtitle">
                Verified technical training and apprenticeship certifications supporting engineering practice.
              </p>
            </div>

            <div className="cert-list">
              {portfolioData.certifications.map((cert) => (
                <article key={cert.id} className="cert-card">
                  <span className="cert-card__icon" aria-hidden="true">
                    <FiShield />
                  </span>
                  <div className="cert-card__body">
                    <span className="cert-card__code">{cert.code}</span>
                    <h3>{cert.title}</h3>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div id="languages" className="credentials__col">
            <div className="section-header credentials__header">
             
              <h2 className="section-title">Languages</h2>
              <p className="section-subtitle">
                Effective communication across engineering teams, workshops, and technical documentation.
              </p>
            </div>

            <div className="lang-list">
              {portfolioData.languages.map((lang) => (
                <article key={lang.name} className="lang-card">
                  <div className="lang-card__badge" aria-hidden="true">
                    {lang.code}
                  </div>
                  <div className="lang-card__body">
                    <h3>{lang.name}</h3>
                    <p>{lang.proficiency}</p>
                  </div>
                  <FiGlobe className="lang-card__icon" aria-hidden="true" />
                </article>
              ))}

              <div className="lang-note">
                <FiAward aria-hidden="true" />
                <span>
                  Prepared to collaborate in multilingual manufacturing and design environments across India and global engineering teams.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
