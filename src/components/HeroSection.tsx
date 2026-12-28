import React, { useRef } from 'react';
import type { NavSection } from './Header';

interface HeroSectionProps {
  onExplore: () => void;
  onNavigate: (section: NavSection) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExplore, onNavigate }) => {
  const discoveryRef = useRef<HTMLElement>(null);

  const handleScrollDown = () => {
    discoveryRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <section id="home-hero" className="hero-section" aria-label="New Tech Industries Hero">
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
                onClick={onExplore}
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
            </div>
          </div>
        </div>

        <button
          type="button"
          className="scroll-indicator"
          onClick={handleScrollDown}
          aria-label="Scroll to discover section"
        >
          <span className="scroll-mouse">
            <span className="scroll-dot" />
          </span>
        </button>
      </section>

      <section
        ref={discoveryRef}
        className="home-discovery-band"
        aria-label="Discover New Tech Industries"
      >
        <div className="home-discovery-inner">
          <div className="home-discovery-copy">
            <h2 className="home-discovery-title">
              DISCOVER <span className="corp-title-orange">NEW TECH INDUSTRIES.</span>
            </h2>
            <p className="home-discovery-sub">
              Explore our company, capabilities and commitment to precision engineering.
            </p>
          </div>

          <button
            type="button"
            className="pager-btn pager-btn-next"
            onClick={() => onNavigate('ABOUT')}
          >
            <span className="pager-kicker">NEXT</span>
            <span className="pager-label">
              ABOUT
              <span className="pager-arrow" aria-hidden="true">→</span>
            </span>
          </button>
        </div>
      </section>
    </>
  );
};
