import { useEffect, useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setDone(true), 420);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className={`preloader ${done ? 'is-done' : ''}`} aria-hidden={done}>
      <div className="preloader__inner">
        <div className="preloader__ring">
          <span className="preloader__monogram">{portfolioData.personal.shortName}</span>
        </div>
        <span className="preloader__label">Loading Portfolio</span>
      </div>
    </div>
  );
}
