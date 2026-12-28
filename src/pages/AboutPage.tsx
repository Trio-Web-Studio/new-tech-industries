import React from 'react';
import type { NavSection } from '../components/Header';
import { PagePager } from '../components/PagePager';

interface AboutPageProps {
  onNavigate: (section: NavSection) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <article className="corp-page" aria-label="About New Tech Industries">
      <div className="corp-container">
        <header className="corp-page-header">
          <span className="corp-eyebrow">ABOUT</span>
          <h1 className="corp-title">
            <span className="corp-title-white">PRECISION ENGINEERING</span>{' '}
            <span className="corp-title-orange">SINCE 2001.</span>
          </h1>
          <p className="corp-lead">
            New Tech Industries is a Maraimalai Nagar–based manufacturer of CNC and VMC
            precision machined parts, automotive components, Special Purpose Machines (SPM),
            and custom jigs &amp; fixtures.
          </p>
        </header>

        <section className="corp-grid-2" aria-label="Company overview">
          <div className="corp-block">
            <h2 className="corp-block-title">COMPANY IDENTITY</h2>
            <p className="corp-block-text">
              Established in 2001, New Tech Industries combines disciplined machining processes
              with dedicated engineering leadership to deliver consistent, production-grade
              components for OEMs and Tier-1 automotive, EV, petrochemical, and industrial
              customers.
            </p>
          </div>

          <div className="corp-block">
            <h2 className="corp-block-title">ENGINEERING PHILOSOPHY</h2>
            <p className="corp-block-text">
              Every component is built around repeatable dimensional accuracy, process
              discipline, and on-time delivery—supported by continual improvement and total
              employee involvement across every shift.
            </p>
          </div>
        </section>

        <section className="corp-stats-band" aria-label="Infrastructure highlights">
          <div className="corp-stat">
            <span className="corp-stat-value">2001</span>
            <span className="corp-stat-label">YEAR ESTABLISHED</span>
          </div>
          <div className="corp-stat">
            <span className="corp-stat-value">15,000</span>
            <span className="corp-stat-label">SQ.FT BUILDUP AREA</span>
          </div>
          <div className="corp-stat">
            <span className="corp-stat-value">20</span>
            <span className="corp-stat-label">CNC &amp; VMC CENTERS</span>
          </div>
          <div className="corp-stat">
            <span className="corp-stat-value">3</span>
            <span className="corp-stat-label">MANUFACTURING UNITS</span>
          </div>
        </section>

        <section className="corp-grid-2" aria-label="Facilities and leadership">
          <div className="corp-block">
            <h2 className="corp-block-title">INFRASTRUCTURE &amp; SUSTAINABILITY</h2>
            <p className="corp-block-text">
              Operations span Unit-I and Unit-II in Gudalur Village, Maraimalai Nagar alongside a
              dedicated Fabrication Unit at SIDCO Women&apos;s Estate, Chennai—backed by a
              26 KVA solar plant and an 82.5 KVA genset for uninterrupted production.
            </p>
          </div>

          <div className="corp-block">
            <h2 className="corp-block-title">LEADERSHIP &amp; COMMITMENT</h2>
            <p className="corp-block-text">
              Led by Managing Partners J. Balachandar and D. Jayakrishnan, the organization
              partners closely with leading automotive, two-wheeler, EV, petrochemical, and
              telecommunications brands through long-term precision manufacturing.
            </p>
          </div>
        </section>
      </div>

      <PagePager
        prev={{ section: 'HOME', label: 'HOME' }}
        next={{ section: 'PRODUCTS', label: 'PRODUCTS' }}
        onNavigate={onNavigate}
      />
    </article>
  );
};
