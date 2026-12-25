import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { NTI_MACHINERY, type MachineCategory, type MachineSpec } from '../data/ntiData';
import { Reveal } from '../lib/reveal';

interface GroupConfig {
  id: MachineCategory;
  title: string;
  subtitle: string;
  isPrimary: boolean;
  photos: Array<{ slug: string; label: string }>;
}

const GROUPS: GroupConfig[] = [
  {
    id: 'cnc',
    title: 'CNC Turning Centers (10 Existing)',
    subtitle: 'Chuck capacities from Ø135mm to Ø250mm for shaft and chucking components',
    isPrimary: true,
    photos: [
      { slug: 'mach-galaxy', label: 'Galaxy Ø135mm' },
      { slug: 'mach-parisudh', label: 'Parisudh Ø200 / Ø250mm' },
      { slug: 'mach-jyoti', label: 'Jyoti DX60' },
      { slug: 'mach-gedee', label: 'Gedee Weiler Ø135mm' },
    ],
  },
  {
    id: 'vmc',
    title: 'Vertical Machining Centers — VMC (10 Existing)',
    subtitle: 'Up to 1100 × 650 × 850mm XYZ stroke with 4th-axis rotary tables & Twin-Spindle VMC',
    isPrimary: true,
    photos: [
      { slug: 'mach-cosmos', label: 'Cosmos CVM1160 (4th Axis)' },
      { slug: 'mach-stm', label: 'STM VL850 (4th Axis)' },
      { slug: 'mach-bfw-agni', label: 'BFW Agni BMV45+ TC24' },
      { slug: 'mach-omega-duo', label: 'BFW Omega Duo (Twin Spindle)' },
    ],
  },
  {
    id: 'conventional',
    title: 'Conventional & Support Machines',
    subtitle: 'Presses, toolroom lathes, bar saws, deburring, and welding support',
    isPrimary: false,
    photos: [],
  },
  {
    id: 'expansion',
    title: '2026 Business Expansion Fleet (8 Machines)',
    subtitle: 'Commissioning schedule: August – September 2026',
    isPrimary: false,
    photos: [],
  },
];

const MachineGroupBlock: React.FC<{
  group: GroupConfig;
  machines: MachineSpec[];
}> = ({ group, machines }) => {
  const showExpectedCol = group.id === 'expansion';

  return (
    <Reveal>
      <div className="rounded-[2px] border border-[#C9CFD4] bg-white dark:border-[#2C3845] dark:bg-[#1A232C]">
        <div className="border-b border-[#C9CFD4] bg-[#EEF0F2] px-5 py-4 dark:border-[#2C3845] dark:bg-[#161D24]">
          <h3 className="font-display text-2xl font-bold uppercase text-[#1C2329] dark:text-[#F1F5F8]">
            {group.title}
          </h3>
          <p className="mt-0.5 text-sm text-[#46515C] dark:text-[#B4BEC8]">{group.subtitle}</p>
        </div>

        {group.photos.length > 0 && (
          <div className="grid grid-cols-2 gap-3 border-b border-[#C9CFD4] bg-white p-4 dark:border-[#2C3845] dark:bg-[#1A232C] sm:grid-cols-4">
            {group.photos.map((photo) => (
              <figure
                key={photo.slug}
                className="group overflow-hidden border border-[#C9CFD4] bg-[#EEF0F2] dark:border-[#2C3845] dark:bg-[#161D24]"
              >
                <img
                  src={`/media/${photo.slug}-800w.webp`}
                  srcSet={`/media/${photo.slug}-480w.webp 480w, /media/${photo.slug}-800w.webp 800w`}
                  sizes="(min-width: 1024px) 280px, 44vw"
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  alt={photo.label}
                  className="block h-auto w-full bg-white object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <figcaption className="border-t border-[#C9CFD4] px-2.5 py-1.5 text-sm font-medium text-[#1C2329] dark:border-[#2C3845] dark:text-[#F1F5F8]">
                  {photo.label}
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        {/* Desktop/Tablet Table (>= 768px) */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left text-base">
            <thead>
              <tr className="bg-[#16202A] text-sm font-semibold uppercase tracking-wide text-white dark:bg-[#0B0F14]">
                <th className="px-5 py-3">Make &amp; Model</th>
                <th className="px-5 py-3">Specification</th>
                <th className="px-5 py-3">Capability / Details</th>
                {showExpectedCol && <th className="px-5 py-3">Expected</th>}
                <th className="px-5 py-3 text-right">Qty</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#C9CFD4] dark:divide-[#2C3845]">
              {machines.map((m, idx) => (
                <tr
                  key={m.id}
                  className={
                    idx % 2 === 1
                      ? 'bg-[#EEF0F2] dark:bg-[#161D24]'
                      : 'bg-white dark:bg-[#1A232C]'
                  }
                >
                  <td className="px-5 py-3 font-semibold text-[#1C2329] dark:text-[#F1F5F8]">
                    {m.makeModel}
                  </td>
                  <td className="px-5 py-3 text-[#1C2329] tabular-nums dark:text-[#F1F5F8]">
                    {m.specLabel}: {m.specValue}
                  </td>
                  <td className="px-5 py-3 text-[#46515C] dark:text-[#B4BEC8]">
                    {m.axisCapability ?? m.categoryLabel}
                  </td>
                  {showExpectedCol && (
                    <td className="px-5 py-3 font-semibold text-[#E14822] dark:text-[#FF7852]">
                      {m.expectedBy}
                    </td>
                  )}
                  <td className="px-5 py-3 text-right font-semibold text-[#1C2329] tabular-nums dark:text-[#F1F5F8]">
                    {m.quantityDisplay}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Stacked Cards (< 768px mobile) */}
        <div className="divide-y divide-[#C9CFD4] dark:divide-[#2C3845] md:hidden">
          {machines.map((m) => (
            <div key={m.id} className="space-y-1.5 bg-white p-4 dark:bg-[#1A232C]">
              <div className="flex items-start justify-between gap-2">
                <h4 className="text-base font-semibold text-[#1C2329] dark:text-[#F1F5F8]">
                  {m.makeModel}
                </h4>
                <span className="shrink-0 border border-[#C9CFD4] bg-[#EEF0F2] px-2.5 py-0.5 text-sm font-semibold text-[#1C2329] tabular-nums dark:border-[#2C3845] dark:bg-[#161D24] dark:text-[#F1F5F8]">
                  {m.quantityDisplay}
                </span>
              </div>
              <p className="text-sm text-[#1C2329] tabular-nums dark:text-[#F1F5F8]">
                <span className="font-semibold text-[#46515C] dark:text-[#B4BEC8]">
                  {m.specLabel}:
                </span>{' '}
                {m.specValue}
              </p>
              {m.axisCapability && (
                <p className="text-sm text-[#46515C] dark:text-[#B4BEC8]">{m.axisCapability}</p>
              )}
              {m.expectedBy && (
                <p className="text-sm font-semibold text-[#E14822] dark:text-[#FF7852]">
                  Expected: {m.expectedBy}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
};

export const MachineryMatrix: React.FC = () => {
  const [showAll, setShowAll] = useState(false);

  const visibleGroups = showAll ? GROUPS : GROUPS.filter((g) => g.isPrimary);

  return (
    <section
      id="machinery"
      aria-labelledby="machinery-heading"
      className="border-b border-[#C9CFD4] bg-[#EEF0F2] py-12 transition-colors duration-200 dark:border-[#2C3845] dark:bg-[#161D24] sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#C9CFD4] pb-6 dark:border-[#2C3845] md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-[#E14822] dark:text-[#FF7852]">
              Production Fleet
            </p>
            <h2
              id="machinery-heading"
              className="mt-1 font-display font-bold uppercase text-[#1C2329] dark:text-[#F1F5F8]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.05 }}
            >
              Machinery &amp; Plant Capacity
            </h2>
          </div>
          <p className="max-w-md text-base text-[#46515C] dark:text-[#B4BEC8]">
            10 CNC Turning Centers and 10 Vertical Machining Centers active across Units I &amp; II,
            backed by toolroom support and 8 additional machines in 2026.
          </p>
        </div>

        <div className="mt-8 space-y-8">
          {visibleGroups.map((group) => {
            const list = NTI_MACHINERY.filter((m) => m.category === group.id);
            return <MachineGroupBlock key={group.id} group={group} machines={list} />;
          })}
        </div>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            aria-expanded={showAll}
            className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-[2px] border border-[#1C2329] bg-white px-6 py-3 text-base font-semibold uppercase tracking-wide text-[#1C2329] transition-colors duration-150 hover:bg-[#16202A] hover:text-white dark:border-[#2C3845] dark:bg-[#1A232C] dark:text-[#F1F5F8] dark:hover:border-[#E14822] dark:hover:bg-[#E14822]"
          >
            {showAll ? (
              <>
                <span>Show Primary CNC &amp; VMC Only</span>
                <ChevronUp className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </>
            ) : (
              <>
                <span>Show All Equipment (+ Conventional &amp; 2026 Expansion)</span>
                <ChevronDown className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
};
