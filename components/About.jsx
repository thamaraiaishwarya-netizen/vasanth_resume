import { FiCompass, FiCpu, FiLayers, FiTool } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './About.css';

const highlightIcons = [FiLayers, FiCompass, FiTool, FiCpu];

export default function About() {
  const [sectionRef, isVisible] = useReveal();
  const { summary, personal } = portfolioData;

  return (
    <section id="about" className="section section--primary">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={sectionRef}>
        <div className="section-header">
         
          <h2 className="section-title">Professional Summary</h2>
          <p className="section-subtitle">
            Precision-driven mechanical design grounded in CAD modeling, GD&amp;T, FEA/CFD simulation, and hands-on workshop engineering.
          </p>
        </div>

        <div className="about__grid">
          <article className="about__statement">
            <div className="about__statement-bar" aria-hidden="true">
              
              <span>{personal.location}</span>
            </div>

            {summary.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="about__paragraph">
                {paragraph}
              </p>
            ))}

            <div className="about__signature-row">
              <div>
                <strong>{personal.name}</strong>
                <span>{personal.fullTitle}</span>
              </div>
              
            </div>
          </article>

          <div className="about__highlights">
            {summary.highlights.map((item, idx) => {
              const Icon = highlightIcons[idx % highlightIcons.length];
              return (
                <div key={item.label} className="about__highlight-card">
                  <span className="about__highlight-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <div className="about__highlight-body">
                    <span className="about__highlight-label">{item.label}</span>
                    <strong className="about__highlight-value">{item.value}</strong>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
