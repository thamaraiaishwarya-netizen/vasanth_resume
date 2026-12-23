import { FiBriefcase, FiCalendar, FiMapPin } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './Experience.css';

export default function Experience() {
  const [sectionRef, isVisible] = useReveal();

  return (
    <section id="experience" className="section section--primary">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={sectionRef}>
        <div className="section-header">
         
          <h2 className="section-title">Professional Experience</h2>
          <p className="section-subtitle">
            Progressive hands-on experience across CAD/CAE engineering design, heavy vehicle maintenance systems, and shop-floor quality inspection.
          </p>
        </div>

        <div className="timeline">
          {portfolioData.experiences.map((exp, idx) => (
            <article
              key={exp.id}
              className={`timeline__item ${exp.isCurrent ? 'is-current' : ''}`}
              style={{ '--reveal-delay': `${idx * 90}ms` }}
            >
              <div className="timeline__marker" aria-hidden="true">
                <FiBriefcase />
              </div>

              <div className="timeline__card">
                <div className="timeline__header">
                  <div>
                    <div className="timeline__role-row">
                      <h3 className="timeline__role">{exp.role}</h3>
                      {exp.isCurrent && <span className="timeline__current-badge">Current</span>}
                    </div>
                    <p className="timeline__company">{exp.company}</p>
                  </div>

                  <div className="timeline__meta">
                    <span>
                      <FiCalendar aria-hidden="true" />
                      {exp.period}
                    </span>
                    <span>
                      <FiMapPin aria-hidden="true" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="timeline__list">
                  {exp.responsibilities.map((point, pointIdx) => (
                    <li key={pointIdx}>{point}</li>
                  ))}
                </ul>

                {exp.tools && (
                  <div className="timeline__tags">
                    {exp.tools.map((tool) => (
                      <span key={tool} className="timeline__tag">
                        {tool}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
