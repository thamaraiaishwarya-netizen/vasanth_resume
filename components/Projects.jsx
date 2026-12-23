import { FiActivity, FiBox, FiGrid, FiInfo, FiSliders } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './Projects.css';

const stageIcons = [FiBox, FiGrid, FiActivity, FiSliders];

export default function Projects() {
  const [sectionRef, isVisible] = useReveal();
  const { project } = portfolioData;

  return (
    <section id="projects" className="section section--dark">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={sectionRef}>
        <div className="section-header">
          
          <h2 className="section-title section-title--light">Key Engineering Project</h2>
          <p className="section-subtitle section-subtitle--light">
            End-to-end structural modeling, meshing, static load simulation, and weight-rigidity optimization workflow.
          </p>
        </div>

        <article className="project-showcase">
          <div className="project-showcase__top">
            <div className="project-showcase__heading">
              <div className="project-showcase__software">
                {project.software.map((sw) => (
                  <span key={sw} className="project-badge">
                    {sw}
                  </span>
                ))}
              </div>
              <h3 className="project-showcase__title">{project.title}</h3>
              <p className="project-showcase__overview">{project.overview}</p>

              <div className="project-showcase__focus">
                {project.focusTags.map((tag) => (
                  <span key={tag} className="project-focus-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Clearly Labeled Conceptual CAD/FEA Blueprint Schematic SVG */}
            <figure className="project-schematic">
              <div className="project-schematic__header">
                <span>SCHEMATIC // CONCEPTUAL WORKFLOW</span>
                <span>LADDER &amp; SPACE-FRAME</span>
              </div>

              <svg
                viewBox="0 0 540 270"
                className="project-schematic__svg"
                role="img"
                aria-label="Conceptual isometric schematic of a ladder and space-frame vehicle chassis illustrating cross-members, gussets, suspension mounts, mesh zone, and static loading arrows"
              >
                <defs>
                  <pattern id="cadGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                    <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(56,189,248,0.11)" strokeWidth="0.7" />
                  </pattern>
                  <marker id="arrowBlue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 8 5 L 0 9 z" fill="#38BDF8" />
                  </marker>
                  <marker id="arrowAmber" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 8 5 L 0 9 z" fill="#FBBF24" />
                  </marker>
                </defs>

                <rect x="0" y="0" width="540" height="270" fill="url(#cadGrid)" />

                {/* Main isometric ladder frame rails */}
                <g stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
                  {/* Far side rail */}
                  <polyline points="110,120 205,82 355,82 440,120" strokeOpacity="0.65" />
                  {/* Near side rail */}
                  <polyline points="82,174 178,136 332,136 420,174" />
                  {/* Cross-members */}
                  <line x1="82" y1="174" x2="110" y2="120" />
                  <line x1="178" y1="136" x2="205" y2="82" />
                  <line x1="255" y1="136" x2="280" y2="82" />
                  <line x1="332" y1="136" x2="355" y2="82" />
                  <line x1="420" y1="174" x2="440" y2="120" />
                </g>

                {/* Upper space-frame truss & structural gussets */}
                <g stroke="#7DD3FC" strokeWidth="1.6" fill="none" strokeOpacity="0.85">
                  <polyline points="178,136 226,64 316,64 332,136" />
                  <polyline points="205,82 246,42 332,42 355,82" strokeOpacity="0.55" />
                  <line x1="226" y1="64" x2="246" y2="42" strokeOpacity="0.6" />
                  <line x1="316" y1="64" x2="332" y2="42" strokeOpacity="0.6" />
                  <line x1="226" y1="64" x2="255" y2="136" />
                  <line x1="316" y1="64" x2="255" y2="136" />
                  {/* Gusset triangles at weld joints */}
                  <polygon points="178,136 196,136 184,122" fill="rgba(56,189,248,0.28)" stroke="#38BDF8" strokeWidth="1" />
                  <polygon points="332,136 314,136 326,122" fill="rgba(56,189,248,0.28)" stroke="#38BDF8" strokeWidth="1" />
                </g>

                {/* Fine tetrahedral mesh highlight zone (conceptual) */}
                <g stroke="rgba(251, 191, 36, 0.72)" strokeWidth="0.9" fill="rgba(251, 191, 36, 0.08)">
                  <polygon points="242,136 268,136 255,112" />
                  <line x1="242" y1="136" x2="262" y2="124" />
                  <line x1="268" y1="136" x2="248" y2="124" />
                  <line x1="255" y1="112" x2="255" y2="136" />
                  <circle cx="255" cy="136" r="22" strokeDasharray="3 3" fill="rgba(251,191,36,0.08)" />
                </g>

                {/* Suspension mounting points */}
                <g fill="#07111F" stroke="#38BDF8" strokeWidth="2">
                  <circle cx="110" cy="120" r="5" />
                  <circle cx="82" cy="174" r="5" />
                  <circle cx="440" cy="120" r="5" />
                  <circle cx="420" cy="174" r="5" />
                </g>

                {/* Payload & torsional arrows */}
                <g stroke="#FBBF24" strokeWidth="1.6" fill="none">
                  <line x1="270" y1="22" x2="270" y2="56" markerEnd="url(#arrowAmber)" />
                </g>
                <g stroke="#38BDF8" strokeWidth="1.4" fill="none">
                  <path d="M58,150 Q52,188 86,200" markerEnd="url(#arrowBlue)" />
                  <path d="M466,144 Q478,108 446,96" markerEnd="url(#arrowBlue)" />
                </g>

                {/* Callout labels */}
                <g fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#BFDBFE">
                  <text x="280" y="34" fill="#FDE68A">MAX PAYLOAD (STATIC)</text>
                  <text x="18" y="218">TORSION</text>
                  <text x="415" y="206">SUSPENSION MOUNT</text>
                  <text x="182" y="208" fill="#FDE68A">TETRAHEDRAL MESH ZONE</text>
                  <line x1="255" y1="158" x2="245" y2="195" stroke="rgba(251,191,36,0.55)" strokeDasharray="3 2" />
                  <line x1="420" y1="179" x2="432" y2="195" stroke="rgba(56,189,248,0.55)" strokeDasharray="3 2" />
                  <text x="24" y="42">CROSS-MEMBERS &amp; GUSSETS</text>
                  <line x1="128" y1="46" x2="188" y2="112" stroke="rgba(125,211,252,0.45)" strokeDasharray="3 2" />
                </g>

                {/* Axes triad */}
                <g transform="translate(36, 240)" strokeWidth="1.4" fontFamily="JetBrains Mono, monospace" fontSize="8">
                  <line x1="0" y1="0" x2="22" y2="0" stroke="#38BDF8" />
                  <text x="26" y="3" fill="#38BDF8">X</text>
                  <line x1="0" y1="0" x2="0" y2="-20" stroke="#7DD3FC" />
                  <text x="-3" y="-24" fill="#7DD3FC">Y</text>
                  <line x1="0" y1="0" x2="-13" y2="11" stroke="#FBBF24" />
                  <text x="-23" y="16" fill="#FBBF24">Z</text>
                </g>
              </svg>

              <figcaption className="project-schematic__caption">
                <FiInfo aria-hidden="true" />
                <span>{project.schematicNote}</span>
              </figcaption>
            </figure>
          </div>

          <div className="project-stages">
            {project.stages.map((stage, idx) => {
              const Icon = stageIcons[idx % stageIcons.length];
              return (
                <div key={stage.step} className="project-stage-card">
                  <div className="project-stage-card__head">
                    <span className="project-stage-card__icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <span className="project-stage-card__step"></span>
                  </div>
                  <h4>{stage.title}</h4>
                  <p>{stage.description}</p>
                </div>
              );
            })}
          </div>
        </article>
      </div>
    </section>
  );
}
