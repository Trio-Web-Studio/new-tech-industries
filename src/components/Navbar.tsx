import React, { useEffect, useRef, useState } from 'react';
import { animate, createScope, stagger } from 'animejs';
import { ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onNavigateContact: () => void;
  onNavigateSection?: (href: string) => void;
}

export const NtiLogoMark: React.FC<{ className?: string }> = ({ className = 'w-10 h-7' }) => (
  <svg
    viewBox="0 0 120 76"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <g>
      <polygon points="60,2 64,22 56,22" fill="#E14822" />
      <polygon points="44,5 52,24 46,26" fill="#E2A03F" />
      <polygon points="76,5 74,26 68,24" fill="#E2A03F" />
      <polygon points="28,13 42,29 37,33" fill="#E14822" />
      <polygon points="92,13 83,33 78,29" fill="#E14822" />
      <polygon points="14,26 34,37 31,42" fill="#E2A03F" />
      <polygon points="106,26 89,42 86,37" fill="#E2A03F" />
      <polygon points="5,42 29,47 28,53" fill="#E14822" />
      <polygon points="115,42 92,53 91,47" fill="#E14822" />
      <polygon points="2,58 27,57 27,62" fill="#E2A03F" />
      <polygon points="118,58 93,62 93,57" fill="#E2A03F" />
    </g>
    <path d="M24 64 C24 42, 40 26, 60 26 C80 26, 96 42, 96 64 Z" fill="#E14822" />
    <rect x="6" y="64" width="108" height="4" rx="1" fill="#E2A03F" />
    <rect x="6" y="68" width="108" height="2.5" fill="#E14822" />
    <text
      x="60"
      y="59"
      textAnchor="middle"
      fill="#FFFFFF"
      fontFamily="Space Grotesk, sans-serif"
      fontWeight="700"
      fontSize="24"
      letterSpacing="1.5"
    >
      NTI
    </text>
  </svg>
);

const NAV_LINKS = [
  { id: 'hero-assembly', label: '3D Parts', href: '#hero-assembly' },
  { id: 'machinery', label: 'Machinery', href: '#machinery' },
  { id: 'quality-lab', label: 'Quality Lab', href: '#quality-lab' },
  { id: 'industries-parts', label: 'Components', href: '#industries-parts' },
  { id: 'facilities', label: 'Facilities', href: '#facilities' },
];

export const Navbar: React.FC<NavbarProps> = ({ onNavigateContact, onNavigateSection }) => {
  const headerRef = useRef<HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('hero-assembly');

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const scope = createScope({
      root: header,
      mediaQueries: {
        reduced: '(prefers-reduced-motion: reduce)',
      },
    }).add((self) => {
      if (self?.matches?.reduced) return;

      animate('.nav-island', {
        y: [-14, 0],
        opacity: [0, 1],
        duration: 480,
        ease: 'out(4)',
      });

      animate('.nav-link-item', {
        y: [-6, 0],
        opacity: [0, 1],
        duration: 400,
        delay: stagger(30, { start: 80 }),
        ease: 'out(3)',
      });
    });

    // Track active section smoothly via IntersectionObserver
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 },
    );

    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      scope.revert();
      sectionObserver.disconnect();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (onNavigateSection) {
      e.preventDefault();
      onNavigateSection(href);
    }
  };

  return (
    <>
      <header ref={headerRef} className="fixed inset-x-0 top-0 z-50 px-4 pt-4 pointer-events-none">
        <div className="nav-island pointer-events-auto mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-full border border-white/10 bg-[#0C0F14]/82 px-3 py-2 backdrop-blur-2xl shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
          <a
            href="#hero-assembly"
            onClick={(e) => handleNavClick(e, '#hero-assembly')}
            className="flex items-center gap-2.5 rounded-full py-1 pl-2 pr-3 transition-opacity hover:opacity-90"
            aria-label="New Tech Industries Home"
          >
            <NtiLogoMark className="h-7 w-11 shrink-0" />
            <div className="leading-none">
              <span className="block font-[var(--font-display)] text-sm font-semibold tracking-tight text-white">
                New Tech Industries
              </span>
              <span className="mt-0.5 block font-[var(--font-mono)] text-[10px] text-[#9CA3AF]">
                IATF 16949:2016
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`nav-link-item relative rounded-full px-3.5 py-2 text-xs font-medium transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    isActive
                      ? 'bg-white/[0.1] text-white'
                      : 'text-[#D1D5DB] hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#E14822]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="beam-shell hidden rounded-full sm:inline-flex">
              <button
                type="button"
                onClick={onNavigateContact}
                className="beam-inner group inline-flex min-h-[40px] items-center gap-3 rounded-full bg-[#E14822] py-1.5 pl-4 pr-1.5 text-xs font-semibold text-white transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#c83a17] active:scale-[0.98] cursor-pointer"
              >
                <span>Contact Us</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black/20 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition-colors hover:bg-white/10 lg:hidden cursor-pointer"
            >
              <span
                className={`absolute h-[1.5px] w-4 bg-white transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  mobileOpen ? 'translate-y-0 rotate-45' : '-translate-y-1.5'
                }`}
              />
              <span
                className={`absolute h-[1.5px] w-4 bg-white transition-opacity duration-300 ${
                  mobileOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`absolute h-[1.5px] w-4 bg-white transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  mobileOpen ? 'translate-y-0 -rotate-45' : 'translate-y-1.5'
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#06070A]/94 px-6 pb-10 pt-28 backdrop-blur-3xl transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] lg:hidden ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!mobileOpen}
      >
        <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
          {NAV_LINKS.map((link, idx) => (
            <div key={link.href} className="overflow-hidden">
              <a
                href={link.href}
                onClick={(e) => {
                  setMobileOpen(false);
                  handleNavClick(e, link.href);
                }}
                style={{ transitionDelay: mobileOpen ? `${idx * 55}ms` : '0ms' }}
                className={`block font-[var(--font-display)] text-3xl font-semibold tracking-tight text-white transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:text-[#E14822] ${
                  mobileOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
              >
                {link.label}
              </a>
            </div>
          ))}
        </nav>

        <div className="space-y-4 border-t border-white/10 pt-6">
          <p className="font-[var(--font-mono)] text-xs text-[#9CA3AF]">
            IATF 16949:2016 • ISO 9001:2015 • EST. 2001
          </p>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigateContact();
            }}
            className="group inline-flex min-h-[48px] w-full items-center justify-between rounded-full bg-[#E14822] py-2 pl-6 pr-2 text-sm font-semibold text-white"
          >
            <span>Contact Us</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black/20">
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </>
  );
};
