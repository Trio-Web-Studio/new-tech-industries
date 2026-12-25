import React from 'react';
import { NTI_COMPANY } from '../data/ntiData';

const KEY_FIGURES = [
  {
    value: String(NTI_COMPANY.established),
    label: 'Established',
    detail: '25+ Years in Precision Machining',
  },
  {
    value: 'IATF 16949',
    label: 'Quality Certifications',
    detail: 'IATF 16949:2016 & ISO 9001:2015',
  },
  {
    value: '15,000 Sq. Ft.',
    label: 'Total Built-up Area',
    detail: 'Across 3 Manufacturing Units',
  },
  {
    value: '20+ CNC & VMC',
    label: 'Production Fleet',
    detail: '+8 Machines Planned in 2026',
  },
  {
    value: '26 + 82.5 KVA',
    label: 'Power Infrastructure',
    detail: '26 KVA Solar + 82.5 KVA Genset',
  },
];

export const KeyFiguresStrip: React.FC = () => {
  return (
    <section
      aria-label="Key Capacity and Infrastructure Figures"
      className="border-b border-[#C9CFD4] bg-[#EEF0F2]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#C9CFD4] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-5">
        {KEY_FIGURES.map((item, idx) => (
          <div
            key={item.label}
            className={`px-5 py-7 ${idx === 4 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
          >
            <p className="text-sm font-semibold uppercase tracking-wide text-[#46515C]">
              {item.label}
            </p>
            <p
              className="mt-1.5 font-display font-bold uppercase text-[#1C2329] tabular-nums"
              style={{ fontSize: 'clamp(1.75rem, 2.5vw, 2.25rem)', lineHeight: 1.05 }}
            >
              {item.value}
            </p>
            <p className="mt-1.5 text-sm text-[#46515C]">{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
