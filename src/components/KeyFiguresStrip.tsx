import React, { useEffect, useRef, useState } from 'react';
import { NTI_COMPANY } from '../data/ntiData';

interface KeyFigureItem {
  staticValue: string;
  targetNumber?: number;
  format?: (n: number) => string;
  label: string;
  detail: string;
}

const KEY_FIGURES: KeyFigureItem[] = [
  {
    staticValue: String(NTI_COMPANY.established),
    targetNumber: NTI_COMPANY.established,
    format: (n) => String(Math.round(n)),
    label: 'Established',
    detail: '25+ Years in Precision Machining',
  },
  {
    staticValue: 'IATF 16949',
    label: 'Quality Certifications',
    detail: 'IATF 16949:2016 & ISO 9001:2015',
  },
  {
    staticValue: '15,000 Sq. Ft.',
    targetNumber: 15000,
    format: (n) => `${Math.round(n).toLocaleString('en-US')} Sq. Ft.`,
    label: 'Total Built-up Area',
    detail: 'Across 3 Manufacturing Units',
  },
  {
    staticValue: '20+ CNC & VMC',
    targetNumber: 20,
    format: (n) => `${Math.round(n)}+ CNC & VMC`,
    label: 'Production Fleet',
    detail: '+8 Machines Planned in 2026',
  },
  {
    staticValue: '26 + 82.5 KVA',
    label: 'Power Infrastructure',
    detail: '26 KVA Solar + 82.5 KVA Genset',
  },
];

export const KeyFiguresStrip: React.FC = () => {
  const stripRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const el = stripRef.current;
    if (!el || typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    let started = false;

    const startCount = () => {
      if (started) return;
      started = true;
      const startTime = performance.now();
      const duration = 750;

      const tick = (now: number) => {
        const t = Math.min(1, (now - startTime) / duration);
        // Cubic ease-out
        const eased = 1 - Math.pow(1 - t, 3);
        setProgress(eased);
        if (t < 1) {
          rafId = window.requestAnimationFrame(tick);
        }
      };

      setProgress(0);
      rafId = window.requestAnimationFrame(tick);
    };

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight) {
      startCount();
      return () => {
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          startCount();
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={stripRef}
      aria-label="Key Capacity and Infrastructure Figures"
      className="border-b border-[#C9CFD4] bg-[#EEF0F2] transition-colors duration-200 dark:border-[#2C3845] dark:bg-[#161D24]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#C9CFD4] dark:divide-[#2C3845] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-5">
        {KEY_FIGURES.map((item, idx) => {
          const displayed =
            item.targetNumber && item.format && progress < 1
              ? item.format(item.targetNumber * progress)
              : item.staticValue;

          return (
            <div
              key={item.label}
              className={`px-5 py-7 transition-colors duration-150 hover:bg-white dark:hover:bg-[#1A232C] ${
                idx === 4 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <p className="text-sm font-semibold uppercase tracking-wide text-[#46515C] dark:text-[#B4BEC8]">
                {item.label}
              </p>
              <p
                className="mt-1.5 font-display font-bold uppercase text-[#1C2329] tabular-nums dark:text-[#F1F5F8]"
                style={{ fontSize: 'clamp(1.75rem, 2.5vw, 2.25rem)', lineHeight: 1.05 }}
              >
                {displayed}
              </p>
              <p className="mt-1.5 text-sm text-[#46515C] dark:text-[#B4BEC8]">{item.detail}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
