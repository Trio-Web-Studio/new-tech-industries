import React, { useState } from 'react';

export type NavSection =
  | 'HOME'
  | 'ABOUT'
  | 'PRODUCTS'
  | 'OUR CUSTOMERS'
  | 'QUALITY'
  | 'CONTACT';

const NAV_ITEMS: NavSection[] = [
  'HOME',
  'ABOUT',
  'PRODUCTS',
  'OUR CUSTOMERS',
  'QUALITY',
  'CONTACT',
];

interface HeaderProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeSection, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (section: NavSection) => {
    onNavigate(section);
    setMobileOpen(false);
  };

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <button
          type="button"
          className="header-logo"
          onClick={() => handleSelect('HOME')}
          aria-label="New Tech Industries Home"
        >
          <span className="header-logo-top">NEW TECH</span>
          <span className="header-logo-bottom">INDUSTRIES</span>
        </button>

        <div className="header-nav-wrap">
          <nav className="header-nav" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handleSelect(item)}
                className={`nav-link ${activeSection === item ? 'is-active' : ''}`}
              >
                {item}
              </button>
            ))}
          </nav>
          <span className="header-orange-tick" aria-hidden="true" />
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            {mobileOpen ? (
              <path
                d="M4 4L16 16M16 4L4 16"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M3 5H17M3 10H17M3 15H17"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <nav className="mobile-nav-drawer" aria-label="Mobile Navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => handleSelect(item)}
              className={`nav-link ${activeSection === item ? 'is-active' : ''}`}
              style={{ textAlign: 'left', padding: '10px 4px' }}
            >
              {item}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
};
