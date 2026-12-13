import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { animate, createLayout, createScope, createTimeline, onScroll, stagger } from 'animejs';
import {
  NTI_MACHINERY,
  NTI_MATERIALS,
  NTI_SURFACE_FINISHES,
  type MachineCategory,
} from '../data/ntiData';

type FilterTabId = 'all' | MachineCategory;

const TABS: Array<{
  id: FilterTabId;
  label: string;
  dialAngle: number;
  axisReadout: string;
}> = [
  { id: 'all', label: 'All Equipment', dialAngle: 35, axisReadout: '20+ ACTIVE • +8 IN 2026' },
  { id: 'cnc', label: 'CNC Turning (10)', dialAngle: 112, axisReadout: 'Ø135 – Ø250MM CHUCK' },
  { id: 'vmc', label: 'VMC & 4th-Axis (10)', dialAngle: 205, axisReadout: 'MAX 1100×650×850MM' },
  { id: 'conventional', label: 'Conventional & Support', dialAngle: 282, axisReadout: '50T PRESS • 200MM SAW' },
  { id: 'expansion', label: '2026 Expansion (8)', dialAngle: 338, axisReadout: '+6 CNC • +2 VMC AUG–SEP ’26' },
];

export const MachineryMatrix: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const layoutRef = useRef<ReturnType<typeof createLayout> | null>(null);
  const [activeTab, setActiveTab] = useState<FilterTabId>('all');
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  const filteredMachines = useMemo(() => {
    if (activeTab === 'all') return NTI_MACHINERY;
    return NTI_MACHINERY.filter((m) => m.category === activeTab);
  }, [activeTab]);

  const currentTabMeta = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const grid = gridRef.current;
    const section = sectionRef.current;
    if (!grid || !section) return;

    layoutRef.current = createLayout(grid, {
      children: '.machine-card',
    });

    const scope = createScope({
      root: section,
      mediaQueries: {
        reduced: '(prefers-reduced-motion: reduce)',
      },
    }).add((self) => {
      if (self?.matches?.reduced) return;

      animate('.material-row', {
        opacity: [0, 1],
        y: [12, 0],
        duration: 500,
        delay: stagger(45),
        ease: 'out(3)',
        autoplay: onScroll({
          target: '#materials-finishing-panel',
          enter: 'bottom 88%',
          sync: 'play',
        }),
      });
    });

    return () => {
      layoutRef.current?.revert();
      scope.revert();
    };
  }, []);

  useLayoutEffect(() => {
    const dur = reducedMotion ? 0 : 420;
    layoutRef.current?.animate({
      duration: dur,
      ease: 'out(3)',
      enterFrom: { opacity: 0, scale: 0.96 },
      leaveTo: { opacity: 0, scale: 0.96 },
    });

    if (sectionRef.current && !reducedMotion) {
      const dialTl = createTimeline();
      dialTl
        .add('#rotary-dial-needle', {
          rotate: currentTabMeta.dialAngle,
          duration: 540,
          ease: 'out(3)',
        })
        .add(
          '.rotary-tick',
          {
            scaleY: [1, 1.45, 1],
            opacity: [0.3, 1, 0.45],
            duration: 380,
            delay: stagger(12, { from: 'center' }),
            ease: 'out(2)',
          },
          0,
        );
    }
  }, [activeTab, currentTabMeta.dialAngle, reducedMotion]);

  const handleTabSelect = (tabId: FilterTabId) => {
    if (tabId === activeTab) return;
    layoutRef.current?.record();
    setActiveTab(tabId);
  };

  return (
    <section
      id="machinery"
      ref={sectionRef}
      aria-labelledby="machinery-heading"
      className="bg-[#06070A] py-16 lg:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Compact Horizontal Header + Envelope Dial */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.2em] text-[#9CA3AF]">
              Production Fleet
            </span>
            <h2
              id="machinery-heading"
              className="mt-3 font-[var(--font-display)] text-3xl font-semibold tracking-[-0.025em] leading-[1.04] text-white sm:text-4xl"
            >
              Machinery &amp; Axis Capacity
            </h2>
            <p className="mt-2 text-sm text-[#9CA3AF]">
              20 CNC &amp; VMC production centers with 4th-axis rotary indexing and Twin-Spindle machining, plus 8 expansion machines in 2026.
            </p>
          </div>

          <div className="flex items-center gap-3.5 rounded-2xl border border-white/[0.08] bg-[#0C0F14] px-4 py-2.5 shrink-0">
            <svg viewBox="0 0 88 88" className="h-12 w-12 shrink-0" aria-hidden="true">
              <circle cx="44" cy="44" r="39" fill="#06070A" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
              {Array.from({ length: 24 }).map((_, i) => (
                <rect
                  key={i}
                  className="rotary-tick"
                  x="43.3"
                  y="9"
                  width="1.4"
                  height={i % 6 === 0 ? '7' : '3.5'}
                  rx="0.5"
                  fill={i % 6 === 0 ? '#E14822' : '#9CA3AF'}
                  opacity="0.45"
                  transform={`rotate(${i * 15} 44 44)`}
                />
              ))}
              <g id="rotary-dial-needle" style={{ transformOrigin: '44px 44px' }}>
                <polygon points="44,14 46,44 42,44" fill="#E14822" />
                <circle cx="44" cy="44" r="4.5" fill="#F3F4F6" />
              </g>
            </svg>
            <div>
              <span className="block font-[var(--font-mono)] text-[9.5px] tracking-[0.16em] text-[#9CA3AF]">
                ACTIVE ENVELOPE
              </span>
              <span className="mt-0.5 block font-[var(--font-mono)] text-xs font-medium text-white">
                {currentTabMeta.axisReadout}
              </span>
              <span className="block font-[var(--font-mono)] text-[10.5px] text-[#9CA3AF] tabular-nums">
                {filteredMachines.length} configurations shown
              </span>
            </div>
          </div>
        </div>

        {/* Horizontal Filter Pills */}
        <div
          className="mt-6 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter machinery by category"
        >
          {TABS.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleTabSelect(tab.id)}
                className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer ${
                  selected
                    ? 'bg-[#E14822] text-white'
                    : 'border border-white/[0.08] bg-white/[0.02] text-[#9CA3AF] hover:border-white/25 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Space-Efficient 3-to-4 Column Fleet Matrix Grid */}
        <div className="mt-5 rounded-[1.75rem] border border-white/[0.08] bg-white/[0.02] p-1.5">
          <div className="rounded-[calc(1.75rem-0.375rem)] bg-[#0A0C11] p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:p-5">
            <div
              ref={gridRef}
              className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {filteredMachines.map((machine) => {
                const isExpansion = machine.category === 'expansion';
                return (
                  <article
                    key={machine.id}
                    data-machine-id={machine.id}
                    className="machine-card flex flex-col justify-between rounded-xl border border-white/[0.07] bg-[#11151D] px-3.5 py-3 transition-colors duration-300 hover:border-white/20"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`truncate font-[var(--font-mono)] text-[9.5px] font-medium uppercase tracking-wider ${
                            isExpansion ? 'text-[#E14822]' : 'text-[#9CA3AF]'
                          }`}
                        >
                          {machine.categoryLabel}
                        </span>
                        <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 font-[var(--font-mono)] text-[10px] font-medium text-white tabular-nums">
                          {machine.quantityDisplay}
                        </span>
                      </div>

                      <h3 className="mt-1.5 font-[var(--font-display)] text-sm font-semibold tracking-tight text-white">
                        {machine.makeModel}
                      </h3>
                      {machine.axisCapability && (
                        <p className="mt-0.5 truncate text-[11px] text-[#9CA3AF]">
                          {machine.axisCapability}
                        </p>
                      )}
                    </div>

                    <div className="mt-2.5 flex items-baseline justify-between gap-2 border-t border-white/[0.06] pt-2">
                      <span className="font-[var(--font-mono)] text-[9.5px] tracking-wider text-[#9CA3AF]">
                        {machine.specLabel.toUpperCase()}
                      </span>
                      <span className="text-right font-[var(--font-mono)] text-[11px] font-medium text-[#F3F4F6] tabular-nums">
                        {machine.specValue}
                      </span>
                    </div>

                    {machine.expectedBy && (
                      <div className="mt-1 font-[var(--font-mono)] text-[9.5px] font-medium text-[#E14822]">
                        Expected: {machine.expectedBy}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        {/* Compact Metals & Surface Finishing Grid */}
        <div
          id="materials-finishing-panel"
          className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2"
        >
          <div className="rounded-[1.75rem] border border-white/[0.08] bg-white/[0.02] p-1.5">
            <div className="h-full rounded-[calc(1.75rem-0.375rem)] bg-[#0C0F14] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              <div className="flex items-baseline justify-between gap-2 border-b border-white/[0.07] pb-3">
                <h3 className="font-[var(--font-display)] text-lg font-semibold text-white">
                  6 Metals Handled
                </h3>
                <span className="font-[var(--font-mono)] text-[10px] tracking-wider text-[#9CA3AF]">
                  RAW STOCK &amp; ALLOYS
                </span>
              </div>

              <ul className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {NTI_MATERIALS.map((mat, i) => (
                  <li
                    key={mat.name}
                    className="material-row rounded-xl border border-white/[0.06] bg-[#07090D] p-3"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-[var(--font-display)] text-sm font-medium text-white">
                        0{i + 1}. {mat.name}
                      </span>
                    </div>
                    <span className="mt-0.5 block font-[var(--font-mono)] text-[10px] text-[#E14822]">
                      {mat.grades}
                    </span>
                    <p className="mt-1 text-[11px] leading-snug text-[#9CA3AF]">{mat.application}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-white/[0.08] bg-white/[0.02] p-1.5">
            <div className="flex h-full flex-col justify-between rounded-[calc(1.75rem-0.375rem)] bg-[#0C0F14] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              <div>
                <div className="flex items-baseline justify-between gap-2 border-b border-white/[0.07] pb-3">
                  <h3 className="font-[var(--font-display)] text-lg font-semibold text-white">
                    5 Outsourced Surface Finishes
                  </h3>
                  <span className="font-[var(--font-mono)] text-[10px] tracking-wider text-[#9CA3AF]">
                    POST-MACHINING
                  </span>
                </div>

                <ul className="mt-3.5 space-y-2">
                  {NTI_SURFACE_FINISHES.map((finish, i) => (
                    <li
                      key={finish.name}
                      className="material-row rounded-xl border border-white/[0.06] bg-[#07090D] px-3.5 py-2.5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-[var(--font-display)] text-sm font-medium text-white">
                          0{i + 1}. {finish.name}
                        </span>
                        <span className="font-[var(--font-mono)] text-[10.5px] text-[#D1D5DB]">
                          {finish.spec}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#9CA3AF]">{finish.note}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
