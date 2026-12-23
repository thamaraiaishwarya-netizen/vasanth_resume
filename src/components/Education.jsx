import { FiAward, FiBookOpen, FiCalendar, FiMapPin } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './Education.css';

export default function Education() {
  const [sectionRef, isVisible] = useReveal();

  return (
    <section id="education" className="section section--primary">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={sectionRef}>
        <div className="section-header">
         
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">
            Formal engineering education combining theoretical mechanical fundamentals with applied diploma-level workshop training.
          </p>
        </div>

        <div className="education__grid">
          {portfolioData.education.map((edu, idx) => (
            <article
              key={edu.id}
              className="edu-card"
              style={{ '--reveal-delay': `${idx * 90}ms` }}
            >
              <div className="edu-card__top">
                <span className="edu-card__icon" aria-hidden="true">
                  <FiBookOpen />
                </span>
                <span className="edu-card__period">
                  <FiCalendar aria-hidden="true" />
                  {edu.period}
                </span>
              </div>

              <h3 className="edu-card__degree">{edu.degree}</h3>
              <p className="edu-card__institution">{edu.institution}</p>
              <p className="edu-card__location">
                <FiMapPin aria-hidden="true" />
                {edu.location}
              </p>

              <div className="edu-card__score">
                <FiAward aria-hidden="true" />
                <span className="edu-card__score-label">{edu.scoreLabel}:</span>
                <strong>{edu.scoreValue}</strong>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
