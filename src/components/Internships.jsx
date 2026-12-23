import { FiCalendar, FiTool } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './Internships.css';

export default function Internships() {
  const [sectionRef, isVisible] = useReveal();

  return (
    <section id="internships" className="section section--alt">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={sectionRef}>
        <div className="section-header">
          
          <h2 className="section-title">Internships &amp; Industrial Exposure</h2>
          <p className="section-subtitle">
            Direct workshop exposure in CNC machining, CAD-to-CAM workflows, structural welding, and blueprint inspection.
          </p>
        </div>

        <div className="internships__grid">
          {portfolioData.internships.map((item, idx) => (
            <article
              key={item.id}
              className="intern-card"
              style={{ '--reveal-delay': `${idx * 90}ms` }}
            >
              <div className="intern-card__head">
                <span className="intern-card__icon" aria-hidden="true">
                  <FiTool />
                </span>
                <span className="intern-card__period">
                  <FiCalendar aria-hidden="true" />
                  {item.period}
                </span>
              </div>

              <h3 className="intern-card__role">{item.role}</h3>
              <p className="intern-card__org">{item.organization}</p>
              <p className="intern-card__desc">{item.description}</p>

              <div className="intern-card__tags">
                {item.focus.map((tag) => (
                  <span key={tag} className="intern-card__tag">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
