import { FiBox, FiCheckCircle, FiCpu, FiSettings } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './Skills.css';

const iconMap = {
  design: FiBox,
  software: FiCpu,
  manufacturing: FiSettings,
};

export default function Skills() {
  const [sectionRef, isVisible] = useReveal();

  return (
    <section id="skills" className="section section--alt">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={sectionRef}>
        <div className="section-header">

          <h2 className="section-title">Technical Skills &amp; Engineering Toolkit</h2>
          <p className="section-subtitle">
            Structured competencies spanning parametric 3D modeling, simulation, CNC/CAM programming, and quality-focused workshop operations.
          </p>
        </div>

        <div className="skills__grid">
          {portfolioData.skillGroups.map((group, idx) => {
            const Icon = iconMap[group.iconKey] || FiBox;
            return (
              <article
                key={group.id}
                className={`skill-card ${group.categories ? 'skill-card--featured' : ''}`}
                style={{ '--reveal-delay': `${idx * 80}ms` }}
              >
                <div className="skill-card__top">
                  <span className="skill-card__icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="skill-card__code"></span>
                </div>

                <h3 className="skill-card__title">{group.title}</h3>
                <p className="skill-card__subtitle">{group.subtitle}</p>

                {group.items && (
                  <ul className="skill-card__list">
                    {group.items.map((item) => (
                      <li key={item.name} className="skill-card__list-item">
                        <FiCheckCircle className="skill-card__check" aria-hidden="true" />
                        <span>{item.name}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {group.categories && (
                  <div className="skill-card__categories">
                    {group.categories.map((cat) => (
                      <div key={cat.label} className="skill-card__cat-group">
                        <span className="skill-card__cat-label">{cat.label}</span>
                        <div className="skill-card__tags">
                          {cat.tools.map((tool) => (
                            <span key={tool} className="skill-tag">
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
