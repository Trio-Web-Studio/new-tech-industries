import React, { useEffect, useRef, useState } from 'react';
import { Menu, Monitor, Moon, Phone, Sun, X } from 'lucide-react';
import { NTI_COMPANY, NTI_PARTNERS } from '../data/ntiData';
import { Link } from '../lib/router';
import { type RoutePath, useRouter } from '../lib/routes';
import { type ThemeMode, useTheme } from '../lib/themeState';
import { useScrollProgress } from '../lib/useScrollProgress';

export const NtiLogoMark: React.FC<{ className?: string }> = ({ className = 'h-9 w-14' }) => (
  <svg
    viewBox="0 0 120 76"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <g>
      <polygon points="60,2 64,22 56,22" fill="#E14822" />
      <polygon points="44,5 52,24 46,26" fill="#D98B2B" />
      <polygon points="76,5 74,26 68,24" fill="#D98B2B" />
      <polygon points="28,13 42,29 37,33" fill="#E14822" />
      <polygon points="92,13 83,33 78,29" fill="#E14822" />
      <polygon points="14,26 34,37 31,42" fill="#D98B2B" />
      <polygon points="106,26 89,42 86,37" fill="#D98B2B" />
      <polygon points="5,42 29,47 28,53" fill="#E14822" />
      <polygon points="115,42 92,53 91,47" fill="#E14822" />
      <polygon points="2,58 27,57 27,62" fill="#D98B2B" />
      <polygon points="118,58 93,62 93,57" fill="#D98B2B" />
    </g>
    <path d="M24 64 C24 42, 40 26, 60 26 C80 26, 96 42, 96 64 Z" fill="#E14822" />
    <rect x="6" y="64" width="108" height="4" fill="#D98B2B" />
    <rect x="6" y="68" width="108" height="2.5" fill="#E14822" />
    <text
      x="60"
      y="59"
      textAnchor="middle"
      fill="#FFFFFF"
      fontFamily="Barlow Condensed, sans-serif"
      fontWeight="700"
      fontSize="24"
      letterSpacing="1.5"
    >
      NTI
    </text>
  </svg>
);

const NAV_LINKS: Array<{ label: string; to: RoutePath }> = [
  { label: 'Home', to: '/' },
  { label: 'Capabilities', to: '/capabilities' },
  { label: 'Machinery', to: '/machinery' },
  { label: 'Quality', to: '/quality' },
  { label: 'Products', to: '/products' },
  { label: 'Contact', to: '/contact' },
];

const THEME_LABELS: Record<ThemeMode, { short: string; full: string }> = {
  system: { short: 'Auto', full: 'System Default' },
  light: { short: 'Light', full: 'Light Mode' },
  dark: { short: 'Dark', full: 'Dark Mode' },
};

const ThemeIcon: React.FC<{ mode: ThemeMode }> = ({ mode }) => {
  if (mode === 'light') return <Sun className="h-4 w-4 text-[#E14822]" strokeWidth={2} aria-hidden="true" />;
  if (mode === 'dark') return <Moon className="h-4 w-4 text-[#FF7852]" strokeWidth={2} aria-hidden="true" />;
  return <Monitor className="h-4 w-4 text-[#46515C] dark:text-[#B4BEC8]" strokeWidth={2} aria-hidden="true" />;
};

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const primaryPartner = NTI_PARTNERS[0];
  const { path } = useRouter();
  const { mode, cycleMode } = useTheme();
  const scrollProgress = useScrollProgress();

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Top Dark Steel Factory Strip (#16202A / dark #0B0F14) */}
      <div className="bg-[#16202A] text-white dark:bg-[#0B0F14]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2 text-sm sm:px-6 lg:px-8">
          <p className="text-sm text-[#D6DCE2]">
            IATF 16949:2016 &amp; ISO 9001:2015 Certified • Est. {NTI_COMPANY.established} • Maraimalai
            Nagar, Chennai
          </p>
          <div className="hidden items-center gap-5 sm:flex">
            <a
              href={`mailto:${NTI_COMPANY.generalEmail}`}
              className="-my-2 inline-flex min-h-[44px] items-center px-1 text-sm text-[#D6DCE2] transition-colors duration-150 hover:text-white"
            >
              {NTI_COMPANY.generalEmail}
            </a>
            <span className="text-[#46515C]" aria-hidden="true">
              |
            </span>
            <span className="text-sm text-[#D6DCE2]">GSTIN: {NTI_COMPANY.gstin}</span>
          </div>
        </div>
      </div>

      {/* Slim Sticky Solid Header + Precision Vernier Scroll Gauge */}
      <header className="sticky top-0 z-40 border-b border-[#C9CFD4] bg-white transition-colors duration-200 dark:border-[#2C3845] dark:bg-[#0F1419]">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="flex min-h-[44px] items-center gap-2.5 text-[#1C2329] dark:text-[#F1F5F8]"
            aria-label="New Tech Industries Home"
          >
            <NtiLogoMark className="h-8 w-12 shrink-0" />
            <div className="leading-tight">
              <span className="block font-display text-xl font-bold uppercase tracking-tight text-[#1C2329] dark:text-[#F1F5F8]">
                New Tech Industries
              </span>
              <span className="hidden text-sm font-medium text-[#46515C] dark:text-[#B4BEC8] xl:block">
                Precision CNC &amp; VMC Components
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => {
              const active = path === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  aria-current={active ? 'page' : undefined}
                  className={`relative inline-flex min-h-[44px] items-center px-3 text-base font-medium transition-colors duration-150 ${
                    active
                      ? 'font-semibold text-[#E14822] dark:text-[#FF7852]'
                      : 'text-[#1C2329] hover:text-[#E14822] dark:text-[#F1F5F8] dark:hover:text-[#FF7852]'
                  }`}
                >
                  <span>{link.label}</span>
                  {active && (
                    <span
                      className="absolute inset-x-3 bottom-1.5 h-0.5 bg-[#E14822]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {/* Theme Mode Toggle (System Default -> Light -> Dark) */}
            <button
              type="button"
              onClick={cycleMode}
              aria-label={`Color theme: ${THEME_LABELS[mode].full}. Click to switch.`}
              title={`Theme: ${THEME_LABELS[mode].full} (Click to switch)`}
              className="inline-flex h-11 min-w-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-[2px] border border-[#C9CFD4] bg-white px-2.5 text-sm font-semibold uppercase tracking-wide text-[#1C2329] transition-colors duration-150 hover:bg-[#EEF0F2] dark:border-[#2C3845] dark:bg-[#1A232C] dark:text-[#F1F5F8] dark:hover:bg-[#23303D]"
            >
              <ThemeIcon mode={mode} />
              <span className="hidden sm:inline">{THEME_LABELS[mode].short}</span>
            </button>

            <a
              href={primaryPartner.phoneHref}
              className="hidden min-h-[44px] items-center gap-1.5 px-2 text-sm font-semibold text-[#1C2329] tabular-nums transition-colors duration-150 hover:text-[#E14822] dark:text-[#F1F5F8] dark:hover:text-[#FF7852] xl:inline-flex"
            >
              <Phone className="h-4 w-4 text-[#E14822]" strokeWidth={2} aria-hidden="true" />
              <span>{primaryPartner.phone}</span>
            </a>

            <Link
              to="/contact"
              className="hidden min-h-[44px] items-center justify-center rounded-[2px] bg-[#E14822] px-4 py-2 text-sm font-semibold uppercase tracking-wide text-white transition-colors duration-150 hover:bg-[#C83A17] sm:inline-flex"
            >
              Get a Quote
            </Link>

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[2px] border border-[#C9CFD4] bg-white text-[#1C2329] transition-colors duration-150 hover:bg-[#EEF0F2] dark:border-[#2C3845] dark:bg-[#1A232C] dark:text-[#F1F5F8] dark:hover:bg-[#23303D] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Scroll Progress Vernier Hairline */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full origin-left bg-[#E14822] transition-transform duration-75"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-white dark:bg-[#0F1419] lg:hidden safe-bottom"
        >
          <div>
            <div className="flex h-16 items-center justify-between border-b border-[#C9CFD4] px-4 dark:border-[#2C3845] sm:px-6">
              <div className="flex items-center gap-2.5">
                <NtiLogoMark className="h-8 w-12 shrink-0" />
                <span className="font-display text-xl font-bold uppercase text-[#1C2329] dark:text-[#F1F5F8]">
                  New Tech Industries
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  menuBtnRef.current?.focus();
                }}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[2px] border border-[#C9CFD4] bg-white text-[#1C2329] hover:bg-[#EEF0F2] dark:border-[#2C3845] dark:bg-[#1A232C] dark:text-[#F1F5F8]"
              >
                <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            <nav className="divide-y divide-[#C9CFD4] px-4 py-2 dark:divide-[#2C3845] sm:px-6" aria-label="Mobile Links">
              {[...NAV_LINKS, { label: 'Order Process', to: '/process' as RoutePath }].map((link) => {
                const active = path === link.to;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-[48px] items-center justify-between font-display text-2xl font-bold uppercase tracking-wide transition-colors duration-150 ${
                      active
                        ? 'text-[#E14822] dark:text-[#FF7852]'
                        : 'text-[#1C2329] hover:text-[#E14822] dark:text-[#F1F5F8] dark:hover:text-[#FF7852]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="text-base font-normal text-[#46515C] dark:text-[#B4BEC8]" aria-hidden="true">
                      →
                    </span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="space-y-3 border-t border-[#C9CFD4] bg-[#EEF0F2] p-4 dark:border-[#2C3845] dark:bg-[#161D24] sm:p-6">
            <button
              type="button"
              onClick={cycleMode}
              className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-[2px] border border-[#C9CFD4] bg-white px-4 py-2.5 text-base font-semibold text-[#1C2329] dark:border-[#2C3845] dark:bg-[#1A232C] dark:text-[#F1F5F8]"
            >
              <ThemeIcon mode={mode} />
              <span>Theme: {THEME_LABELS[mode].full}</span>
            </button>

            <a
              href={primaryPartner.phoneHref}
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[2px] border border-[#C9CFD4] bg-white px-4 py-2.5 text-base font-semibold text-[#1C2329] tabular-nums dark:border-[#2C3845] dark:bg-[#1A232C] dark:text-[#F1F5F8]"
            >
              <Phone className="h-4 w-4 text-[#E14822]" strokeWidth={2} aria-hidden="true" />
              <span>Call {primaryPartner.phone}</span>
            </a>

            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] w-full items-center justify-center rounded-[2px] bg-[#E14822] px-4 py-2.5 text-base font-semibold uppercase tracking-wide text-white transition-colors duration-150 hover:bg-[#C83A17]"
            >
              Get a Quote
            </Link>

            <p className="text-center text-sm text-[#46515C] dark:text-[#B4BEC8]">
              IATF 16949:2016 • ISO 9001:2015 • Est. {NTI_COMPANY.established}
            </p>
          </div>
        </div>
      )}
    </>
  );
};
