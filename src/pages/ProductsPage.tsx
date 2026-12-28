import React from 'react';
import type { NavSection } from '../components/Header';
import { PagePager } from '../components/PagePager';

interface ProductsPageProps {
  onNavigate: (section: NavSection) => void;
}

const PRODUCT_CATEGORIES = [
  {
    index: '01',
    title: 'AUTOMOTIVE & EV COMPONENTS',
    description:
      'High-precision machined drivetrain, steering, and engine components produced for four-wheeler, two-wheeler, commercial vehicle, and electric vehicle platforms.',
    items: [
      'Gear Parts (Two-Wheeler & Four-Wheeler)',
      'Piston Housings & Gear Fuel Pumps',
      'Cam Rings & Insert Rings',
      'Steering Tie Rods & Ball Joints',
      'Spline Shafts, Output Shafts & Cylinder Pistons',
      'Dedicated EV Machined Components',
    ],
  },
  {
    index: '02',
    title: 'PETROCHEMICAL & ELECTRICAL ACCESSORIES',
    description:
      'Precision-turned and milled electrical enclosures, plugs, and fittings engineered for demanding petrochemical and process-control environments.',
    items: [
      'Petrochemical Electrical Accessories',
      'NPT Plugs & Metric Plugs',
      'Actuator Components',
      'Precision Copper & Brass Bus Bars',
    ],
  },
  {
    index: '03',
    title: 'INDUSTRIAL, TELECOM & CUSTOM TOOLING',
    description:
      'Complex multi-axis machined housings, forged valve bodies, and custom production tooling tailored to customer drawings.',
    items: [
      'Telecommunication Enclosures & Parts',
      'Heat Sinks & JHQ Brackets',
      'Forged Valve Body Machining & E501 Castings',
      'PB Modules, Vespel Bushes & Washers',
      'Special Purpose Machines (SPM) & Jigs & Fixtures',
    ],
  },
  {
    index: '04',
    title: 'MATERIALS & SURFACE FINISHING',
    description:
      'Multi-alloy machining capability paired with controlled outsourced surface treatments for corrosion resistance and wear performance.',
    items: [
      'Materials: Stainless Steel, Alloy Steel, Cast Iron, Aluminium, Brass & Copper',
      'Outsourced Finishes: Plating, Anodizing, Blackening, Nitriding & Heat Treatment',
    ],
  },
];

export const ProductsPage: React.FC<ProductsPageProps> = ({ onNavigate }) => {
  return (
    <article className="corp-page" aria-label="Products and Capabilities">
      <div className="corp-container">
        <header className="corp-page-header">
          <span className="corp-eyebrow">PRODUCTS</span>
          <h1 className="corp-title">
            <span className="corp-title-white">ENGINEERED COMPONENTS.</span>{' '}
            <span className="corp-title-orange">BUILT TO SPEC.</span>
          </h1>
          <p className="corp-lead">
            Precision CNC turning and vertical machining solutions across automotive, EV,
            petrochemical, telecommunications, and custom industrial applications.
          </p>
        </header>

        <section className="corp-list" aria-label="Product categories">
          {PRODUCT_CATEGORIES.map((category) => (
            <div key={category.index} className="corp-list-row">
              <div className="corp-list-meta">
                <span className="corp-list-index">{category.index}</span>
                <h2 className="corp-list-title">{category.title}</h2>
              </div>
              <div className="corp-list-body">
                <p className="corp-block-text">{category.description}</p>
                <ul className="corp-tag-list">
                  {category.items.map((item) => (
                    <li key={item} className="corp-tag-item">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </section>
      </div>

      <PagePager
        prev={{ section: 'ABOUT', label: 'ABOUT' }}
        next={{ section: 'OUR CUSTOMERS', label: 'OUR CUSTOMERS' }}
        onNavigate={onNavigate}
      />
    </article>
  );
};
