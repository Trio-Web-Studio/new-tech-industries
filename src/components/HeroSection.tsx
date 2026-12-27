import React, { useState } from 'react';
import type { NavSection } from './Header';

interface HeroSectionProps {
  activeSection: NavSection;
  onExplore: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ activeSection, onExplore }) => {
  const [explored, setExplored] = useState(false);

  const handleExploreClick = () => {
    setExplored(true);
    onExplore();
  };

  return (
    <section className="hero-section" aria-label="New Tech Industries Hero">
      <div className="hero-bg-media">
        <img
          src="/images/factory-hero.jpg"
          alt="New Tech Industries precision manufacturing facility floor"
          className="hero-bg-image hero-bg-factory"
        />
        <div className="hero-overlay-gradient hero-overlay-factory" aria-hidden="true" />
      </div>

      <div className="hero-content-container">
        <div className="hero-headline">
          <h1>
            <span className="hero-line-white">ENGINEERING</span>
            <span className="hero-line-white">PRECISION.</span>
            <span className="hero-line-orange">BUILT FOR</span>
            <span className="hero-line-orange">PERFORMANCE.</span>
          </h1>

          <p className="hero-supporting-copy">
            Delivering precision-engineered manufacturing solutions through advanced
            machining capabilities and uncompromising quality.
          </p>

          <div className="hero-cta-wrap">
            <button
              type="button"
              className="hero-cta-btn"
              onClick={handleExploreClick}
            >
              <span>EXPLORE OUR CAPABILITIES</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 2.5L9.5 7L5 11.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {(explored || activeSection !== 'HOME') && (
              <p className="hero-feedback-toast">
                {activeSection !== 'HOME'
                  ? `${activeSection} — Section ready for Sprint 3.`
                  : 'Precision CNC & VMC capabilities — ready for Sprint 3.'}
              </p>
            )}
          </div>
        </div>
      </div>

      <button
        type="button"
        className="scroll-indicator"
        onClick={handleExploreClick}
        aria-label="Scroll to explore"
      >
        <span className="scroll-mouse">
          <span className="scroll-dot" />
        </span>
      </button>
    </section>
  );
};
