import React from 'react';
import { NTI_COMPANY } from '../data/ntiData';

const KEY_FIGURES = [
  {
    value: String(NTI_COMPANY.established),
    label: 'Established',
    detail: 'Was Established in 2001',
  },
  {
    value: 'IATF 16949:2016',
    label: 'Quality System',
    detail: 'IATF 16949:2016 & ISO 9001:2015 Certified',
  },
  {
    value: '15,000 Sq. Ft.',
    label: 'Total Buildup Area',
    detail: 'Maraimalai Nagar & Chennai',
  },
  {
    value: '20 CNC & VMC',
    label: 'Machinery List',
    detail: '10 CNC Turning Centers & 10 VMCs',
  },
  {
    value: '26 + 82.5 KVA',
    label: 'Power Infrastructure',
    detail: '26 KVA Solar Plant + 82.5 KVA Genset',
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
              style={{ fontSize: 'clamp(1.65rem, 2.3vw, 2.15rem)', lineHeight: 1.08 }}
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
