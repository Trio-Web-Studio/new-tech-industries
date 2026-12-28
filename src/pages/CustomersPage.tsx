import React, { useState } from 'react';
import type { NavSection } from '../components/Header';
import { PagePager } from '../components/PagePager';

interface CustomersPageProps {
  onNavigate: (section: NavSection) => void;
}

type CustomerTab = 'OUR CUSTOMERS' | 'END USERS';

interface BrandEntry {
  name: string;
  logos?: string[];
}

const OUR_CUSTOMERS: BrandEntry[] = [
  { name: 'IM GEARS', logos: ['/logos/customers/im-gears.png'] },
  { name: 'R. STAHL PVT. LTD.', logos: ['/logos/customers/r-stahl.png'] },
  { name: 'MADRAS ENGINEERING INDUSTRIES', logos: ['/logos/customers/mei.png'] },
  { name: 'CHIME POLYMERS', logos: ['/logos/customers/chime-polymers.png'] },
  { name: 'IP RINGS', logos: ['/logos/customers/ip-rings.png'] },
  { name: 'EXCEL DIE CASTINGS', logos: ['/logos/customers/excel-die-castings.png'] },
  {
    name: 'AUTO INTERNATIONAL PVT. LTD.',
    logos: ['/logos/customers/auto-international.png'],
  },
  { name: 'SONA COMSTAR', logos: ['/logos/customers/sona-comstar.png'] },
  { name: 'CX PRECISION MECHANICAL (INDIA) PVT. LTD.' },
];

const END_USERS: BrandEntry[] = [
  { name: 'HARLEY-DAVIDSON', logos: ['/logos/end-users/harley-davidson.png'] },
  { name: 'RENAULT', logos: ['/logos/end-users/renault.png'] },
  { name: 'NISSAN', logos: ['/logos/end-users/nissan.png'] },
  { name: 'TVS', logos: ['/logos/end-users/tvs.png'] },
  { name: 'BORGWARNER', logos: ['/logos/end-users/borgwarner.png'] },
  { name: 'RELIANCE', logos: ['/logos/end-users/reliance.png'] },
  { name: 'INDIAN OIL CORP.', logos: ['/logos/end-users/indian-oil.png'] },
  { name: 'BMW', logos: ['/logos/end-users/bmw.png'] },
  { name: 'TATA', logos: ['/logos/end-users/tata.png'] },
  { name: 'ASHOK LEYLAND', logos: ['/logos/end-users/ashok-leyland.png'] },
  { name: 'MAHINDRA', logos: ['/logos/end-users/mahindra.png'] },
  { name: 'PHI', logos: ['/logos/end-users/phi.png'] },
  { name: 'SUJAN', logos: ['/logos/end-users/sujan.png'] },
  { name: 'TAKADA', logos: ['/logos/end-users/takada.png'] },
  { name: 'RANE', logos: ['/logos/end-users/rane.png'] },
  { name: 'ROYAL ENFIELD', logos: ['/logos/royal-enfield.svg'] },
  { name: 'BSNL', logos: ['/logos/end-users/bsnl.png'] },
  { name: 'JIO', logos: ['/logos/jio.svg'] },
  { name: 'ALL OEMs' },
];

export const CustomersPage: React.FC<CustomersPageProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<CustomerTab>('OUR CUSTOMERS');

  const items = activeTab === 'OUR CUSTOMERS' ? OUR_CUSTOMERS : END_USERS;

  return (
    <article className="corp-page" aria-label="Major Customers">
      <div className="corp-container">
        <header className="corp-page-header">
          <span className="corp-eyebrow">PARTNERSHIPS</span>
          <h1 className="corp-title">
            <span className="corp-title-white">MAJOR</span>{' '}
            <span className="corp-title-orange">CUSTOMERS</span>
          </h1>
          <p className="corp-lead">
            Strong industry relationships. Trusted engineering partnerships. A commitment to
            precision.
          </p>
        </header>

        <div className="customers-tabs" role="tablist" aria-label="Customer categories">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'OUR CUSTOMERS'}
            className={`customers-tab-btn ${activeTab === 'OUR CUSTOMERS' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('OUR CUSTOMERS')}
          >
            OUR CUSTOMERS
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'END USERS'}
            className={`customers-tab-btn ${activeTab === 'END USERS' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('END USERS')}
          >
            END USERS
          </button>
        </div>

        <section
          key={activeTab}
          className="customers-panel"
          role="tabpanel"
          aria-label={activeTab}
        >
          <div className="customers-panel-header">
            <h2 className="corp-section-heading">{activeTab}</h2>
          </div>

          <ul className="customers-showcase-grid">
            {items.map((entry) => (
              <li
                key={entry.name}
                className={`customer-logo-card ${entry.logos ? 'has-logo' : 'text-only'}`}
              >
                {entry.logos && (
                  <div className="customer-logo-wrap">
                    {entry.logos.map((src) => (
                      <img
                        key={src}
                        src={src}
                        alt={`${entry.name} logo`}
                        className="customer-logo-img"
                        loading="lazy"
                      />
                    ))}
                  </div>
                )}
                <span className="customer-logo-name">{entry.name}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <PagePager
        prev={{ section: 'PRODUCTS', label: 'PRODUCTS' }}
        next={{ section: 'QUALITY', label: 'QUALITY' }}
        onNavigate={onNavigate}
      />
    </article>
  );
};
