import React from 'react';
import type { NavSection } from '../components/Header';
import { PagePager } from '../components/PagePager';

interface QualityPageProps {
  onNavigate: (section: NavSection) => void;
}

const INSPECTION_EQUIPMENT = [
  {
    name: 'CMM WITH 5-AXIS PROBE',
    detail: '800 × 1000 × 600 mm travel (Accurate)',
  },
  {
    name: '3D-CNC VISION MEASUREMENT MACHINE',
    detail: '250 × 200 × 150 mm optical inspection (Omega)',
  },
  {
    name: 'SURFACE ROUGHNESS TESTER',
    detail: '160 µm range precision profile verification (Insize)',
  },
  {
    name: 'DIGITAL HEIGHT GAUGES & GRANITE PLATE',
    detail: '0–600 mm gauges & 1500 × 1000 mm granite surface plate',
  },
  {
    name: 'TOOLMAKERS MICROSCOPE & BENCH CENTRE',
    detail: '25 × 25 mm optical & concentricity inspection',
  },
  {
    name: 'CALIBRATED HAND METROLOGY',
    detail: 'Digital air gauge unit, bore gauges, micrometers & dial indicators (Mitutoyo, Yamayo, Baker)',
  },
];

export const QualityPage: React.FC<QualityPageProps> = ({ onNavigate }) => {
  return (
    <article className="corp-page" aria-label="Quality Assurance">
      <div className="corp-container">
        <header className="corp-page-header">
          <span className="corp-eyebrow">QUALITY</span>
          <h1 className="corp-title">
            <span className="corp-title-white">UNCOMPROMISING</span>{' '}
            <span className="corp-title-orange">PRECISION.</span>
          </h1>
          <p className="corp-lead">
            Quality is embedded at every stage of production—from raw material verification to
            final multi-axis dimensional inspection.
          </p>
        </header>

        <section className="corp-quote-band" aria-label="Quality policy">
          <span className="corp-quote-kicker">QUALITY POLICY</span>
          <blockquote className="corp-quote-text">
            &ldquo;We are committed to satisfy our customers by supplying quality products at
            right time. This will be achieved through continual improvement in all activities by
            total employee involvement.&rdquo;
          </blockquote>
        </section>

        <section className="corp-grid-2" aria-label="Certifications">
          <div className="corp-block">
            <h2 className="corp-block-title">IATF 16949:2016 CERTIFIED</h2>
            <p className="corp-block-text">
              Certified in accordance with automotive quality management standard IATF 16949:2016,
              ensuring defect prevention, traceability, and continuous process control.
            </p>
          </div>

          <div className="corp-block">
            <h2 className="corp-block-title">ISO 9001:2015 CERTIFIED</h2>
            <p className="corp-block-text">
              Operating under ISO 9001:2015 quality management principles to maintain consistent
              manufacturing standards and reliable on-time delivery.
            </p>
          </div>
        </section>

        <section className="corp-metrology-section" aria-label="Inspection facilities">
          <h2 className="corp-section-heading">INSPECTION &amp; METROLOGY FACILITIES</h2>
          <div className="corp-metrology-grid">
            {INSPECTION_EQUIPMENT.map((item) => (
              <div key={item.name} className="corp-metrology-item">
                <h3 className="corp-metrology-name">{item.name}</h3>
                <p className="corp-metrology-detail">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <PagePager
        prev={{ section: 'OUR CUSTOMERS', label: 'OUR CUSTOMERS' }}
        next={{ section: 'CONTACT', label: 'CONTACT' }}
        onNavigate={onNavigate}
      />
    </article>
  );
};
