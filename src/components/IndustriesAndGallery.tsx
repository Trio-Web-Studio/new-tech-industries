import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { animate, createLayout, createScope, onScroll, stagger } from 'animejs';
import { ArrowUpRight, CheckCircle2, Search, ShieldCheck, X } from 'lucide-react';
import {
  NTI_CUSTOMERS,
  NTI_MACHINED_PARTS,
  NTI_MATERIALS,
  NTI_SECTORS,
  type MachinedPart,
  type SectorId,
} from '../data/ntiData';

interface IndustriesAndGalleryProps {
  onNavigateContact: () => void;
}

type SectorFilter = 'all' | SectorId;

export const IndustriesAndGallery: React.FC<IndustriesAndGalleryProps> = ({
  onNavigateContact,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bentoGridRef = useRef<HTMLDivElement>(null);
  const drawerPanelRef = useRef<HTMLDivElement>(null);
  const layoutRef = useRef<ReturnType<typeof createLayout> | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const [activeSector, setActiveSector] = useState<SectorFilter>('all');
  const [activeMaterial, setActiveMaterial] = useState<string>('all');
  const [partSearch, setPartSearch] = useState('');
  const [selectedPart, setSelectedPart] = useState<MachinedPart | null>(null);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  const filteredCustomers = useMemo(() => {
    if (activeSector === 'all') return NTI_CUSTOMERS;
    return NTI_CUSTOMERS.filter((c) => c.sector === activeSector);
  }, [activeSector]);

  const filteredParts = useMemo(() => {
    const q = partSearch.trim().toLowerCase();
    return NTI_MACHINED_PARTS.filter((part) => {
      const sectorMatch = activeSector === 'all' || part.sector === activeSector;
      const matMatch =
        activeMaterial === 'all' || part.materials.includes(activeMaterial);
      const queryMatch =
        q === '' ||
        part.name.toLowerCase().includes(q) ||
        part.summary.toLowerCase().includes(q) ||
        part.sectorLabel.toLowerCase().includes(q) ||
        part.materials.some((m) => m.toLowerCase().includes(q));
      return sectorMatch && matMatch && queryMatch;
    });
  }, [activeSector, activeMaterial, partSearch]);

  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const grid = bentoGridRef.current;
    const section = sectionRef.current;
    if (!grid || !section) return;

    layoutRef.current = createLayout(grid, { children: '.bento-part-card' });

    const scope = createScope({
      root: section,
      mediaQueries: { reduced: '(prefers-reduced-motion: reduce)' },
    }).add((self) => {
      if (self?.matches?.reduced) return;

      animate('.oem-row-reveal', {
        opacity: [0, 1],
        y: [14, 0],
        duration: 550,
        delay: stagger(40),
        ease: 'out(3)',
        autoplay: onScroll({
          target: '#oem-matrix-table',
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
    layoutRef.current?.animate({
      duration: reducedMotion ? 0 : 480,
      ease: 'out(3)',
      enterFrom: { opacity: 0, scale: 0.95 },
      leaveTo: { opacity: 0, scale: 0.95 },
    });
  }, [activeSector, activeMaterial, partSearch, reducedMotion]);

  useEffect(() => {
    if (!selectedPart) return;
    closeBtnRef.current?.focus();

    if (drawerPanelRef.current && !reducedMotion) {
      animate(drawerPanelRef.current, {
        x: ['100%', '0%'],
        opacity: [0.4, 1],
        duration: 460,
        ease: 'out(4)',
      });
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPart(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedPart, reducedMotion]);

  const handleSectorChange = (next: SectorFilter) => {
    if (next === activeSector) return;
    layoutRef.current?.record();
    setActiveSector(next);
  };

  const handleMaterialChange = (next: string) => {
    if (next === activeMaterial) return;
    layoutRef.current?.record();
    setActiveMaterial(next);
  };

  const resetAllFilters = () => {
    layoutRef.current?.record();
    setActiveSector('all');
    setActiveMaterial('all');
    setPartSearch('');
  };

  return (
    <section
      id="industries-parts"
      ref={sectionRef}
      aria-labelledby="industries-heading"
      className="border-t border-white/[0.08] bg-[#06070A] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-white/[0.08] pb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.2em] text-[#9CA3AF]">
              OEM Supply &amp; Real Component Samples
            </span>
            <h2
              id="industries-heading"
              className="mt-4 font-[var(--font-display)] text-4xl font-semibold tracking-[-0.025em] leading-[1.02] text-white sm:text-5xl"
            >
              Industries Served &amp; Machined Samples
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter customers and components by sector"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeSector === 'all'}
              onClick={() => handleSectorChange('all')}
              className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-medium transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer ${
                activeSector === 'all'
                  ? 'bg-[#E14822] text-white'
                  : 'border border-white/10 bg-white/[0.02] text-[#9CA3AF] hover:border-white/25 hover:text-white'
              }`}
            >
              All Sectors
            </button>
            {NTI_SECTORS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                role="tab"
                aria-selected={activeSector === sec.id}
                onClick={() => handleSectorChange(sec.id)}
                className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-medium transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer ${
                  activeSector === sec.id
                    ? 'bg-[#E14822] text-white'
                    : 'border border-white/10 bg-white/[0.02] text-[#9CA3AF] hover:border-white/25 hover:text-white'
                }`}
              >
                {sec.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tier-1 Customer-to-OEM Matrix */}
        <div
          id="oem-matrix-table"
          className="mt-12 rounded-[2rem] border border-white/[0.08] bg-white/[0.02] p-1.5"
        >
          <div className="overflow-hidden rounded-[calc(2rem-0.375rem)] bg-[#0C0F14] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
            <div className="flex items-center justify-between border-b border-white/[0.07] px-6 py-4">
              <h3 className="font-[var(--font-display)] text-lg font-semibold text-white">
                Major Customers &amp; End-User OEM Matrix
              </h3>
              <span className="font-[var(--font-mono)] text-xs text-[#9CA3AF] tabular-nums">
                {filteredCustomers.length} Active Accounts
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-white/[0.07] font-[var(--font-mono)] text-[10px] tracking-wider text-[#9CA3AF]">
                    <th className="px-6 py-3.5 font-medium">SL.</th>
                    <th className="px-6 py-3.5 font-medium">DIRECT CUSTOMER</th>
                    <th className="px-6 py-3.5 font-medium">SUPPLIED COMPONENTS</th>
                    <th className="px-6 py-3.5 font-medium">END-USER OEMs</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.05]">
                  {filteredCustomers.map((row) => (
                    <tr
                      key={row.id}
                      className="oem-row-reveal transition-colors hover:bg-white/[0.02]"
                    >
                      <td className="px-6 py-4 font-[var(--font-mono)] text-xs text-[#9CA3AF] tabular-nums">
                        {String(row.id).padStart(2, '0')}
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-medium text-white">{row.customer}</div>
                        {row.location && (
                          <div className="mt-0.5 text-xs text-[#9CA3AF]">{row.location}</div>
                        )}
                      </td>
                      <td className="px-6 py-4 text-xs text-[#D1D5DB] sm:text-sm">
                        {row.products}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-1.5">
                          {row.endUsers.map((oem) => (
                            <span
                              key={oem}
                              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-0.5 font-[var(--font-mono)] text-[11px] text-[#D1D5DB]"
                            >
                              {oem}
                            </span>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Real Machined Component Photography Bento Showcase */}
        <div className="mt-20">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h3 className="font-[var(--font-display)] text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Real Production Samples ({filteredParts.length})
              </h3>
              <p className="mt-1.5 text-sm text-[#9CA3AF]">
                Filter by material or search by part name and sector to inspect our machined parts.
              </p>
            </div>

            <div className="beam-shell w-full rounded-full sm:w-72">
              <div className="beam-inner relative flex items-center rounded-full bg-[#0C0F14]">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={partSearch}
                  onChange={(e) => {
                    layoutRef.current?.record();
                    setPartSearch(e.target.value);
                  }}
                  placeholder="Search part, sector, alloy..."
                  aria-label="Search machined components by name, sector, or material"
                  className="min-h-[40px] w-full rounded-full bg-transparent pl-10 pr-4 text-xs text-white placeholder:text-[#9CA3AF] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Buyer Tolerance & PPAP Assurance Banner + Material Filter Pills */}
          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-[#0C0F14] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-[var(--font-mono)] text-[10px] font-medium tracking-wider text-[#9CA3AF]">
                MATERIAL:
              </span>
              <button
                type="button"
                onClick={() => handleMaterialChange('all')}
                className={`rounded-full px-3 py-1 font-[var(--font-mono)] text-[11px] transition-colors cursor-pointer ${
                  activeMaterial === 'all'
                    ? 'bg-white text-[#06070A] font-semibold'
                    : 'border border-white/10 bg-white/[0.03] text-[#D1D5DB] hover:border-white/25'
                }`}
              >
                All Metals
              </button>
              {NTI_MATERIALS.map((m) => (
                <button
                  key={m.name}
                  type="button"
                  onClick={() => handleMaterialChange(m.name)}
                  className={`rounded-full px-3 py-1 font-[var(--font-mono)] text-[11px] transition-colors cursor-pointer ${
                    activeMaterial === m.name
                      ? 'bg-white text-[#06070A] font-semibold'
                      : 'border border-white/10 bg-white/[0.03] text-[#D1D5DB] hover:border-white/25'
                  }`}
                >
                  {m.name}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 font-[var(--font-mono)] text-[11px] text-[#D1D5DB] shrink-0">
              <ShieldCheck className="h-4 w-4 text-[#E14822]" strokeWidth={1.5} aria-hidden="true" />
              <span>IATF 16949:2016 • CMM &amp; VMM Inspected</span>
            </div>
          </div>

          <div ref={bentoGridRef} className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-12">
            {filteredParts.length > 0 ? (
              filteredParts.map((part, idx) => {
                const isHeroBento =
                  activeSector === 'all' &&
                  activeMaterial === 'all' &&
                  partSearch.trim() === '' &&
                  (idx === 0 || idx === 4 || idx === 8);
                const spanClass = isHeroBento ? 'md:col-span-6' : 'md:col-span-3';
                return (
                  <button
                    key={part.id}
                    type="button"
                    onClick={() => setSelectedPart(part)}
                    className={`bento-part-card group flex flex-col rounded-[1.75rem] border border-white/[0.08] bg-white/[0.02] p-1.5 text-left transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-white/25 cursor-pointer ${spanClass}`}
                  >
                    <div className="flex h-full w-full flex-col justify-between rounded-[calc(1.75rem-0.375rem)] bg-[#0C0F14] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                      <div className="relative h-48 w-full overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0C0F14]">
                        <img
                          src={part.imageSrc}
                          alt={`${part.name} — real CNC/VMC machined component by New Tech Industries`}
                          loading="lazy"
                          className="h-full w-full object-contain transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                        />
                      </div>

                      <div className="mt-4 flex flex-1 flex-col justify-between">
                        <div>
                          <span className="font-[var(--font-mono)] text-[10px] tracking-wider text-[#9CA3AF]">
                            {part.sectorLabel.toUpperCase()}
                          </span>
                          <h4 className="mt-1 font-[var(--font-display)] text-lg font-semibold text-white transition-colors group-hover:text-[#E14822]">
                            {part.name}
                          </h4>

                          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#9CA3AF]">
                            {part.summary}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3 font-[var(--font-mono)] text-[11px] text-[#D1D5DB]">
                          <span>{part.materials.join(' / ')}</span>
                          <span className="inline-flex items-center gap-1 text-[#D1D5DB] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:text-white">
                            Full Specs
                            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })
            ) : (
              <div className="col-span-full rounded-[2rem] border border-white/[0.08] bg-[#0C0F14] p-10 text-center">
                <p className="font-[var(--font-display)] text-lg font-semibold text-white">
                  No catalog samples match those exact filters.
                </p>
                <p className="mt-1 text-xs text-[#9CA3AF]">
                  We custom-machine all 6 metals on request. Reset filters or reach out to our
                  managing partners directly.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="mt-4 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2 text-xs font-medium text-white hover:border-white/30 cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Slide-Over Technical Specification Drawer */}
      {selectedPart && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="part-drawer-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedPart(null);
          }}
        >
          <div
            ref={drawerPanelRef}
            className="flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto border-l border-white/10 bg-[#0C0F14] p-6 sm:p-8 shadow-2xl"
          >
            <div>
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div>
                  <span className="font-[var(--font-mono)] text-[10px] tracking-[0.2em] text-[#E14822]">
                    {selectedPart.sectorLabel.toUpperCase()}
                  </span>
                  <h3
                    id="part-drawer-title"
                    className="mt-1.5 font-[var(--font-display)] text-2xl font-semibold tracking-tight text-white"
                  >
                    {selectedPart.name}
                  </h3>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setSelectedPart(null)}
                  aria-label="Close component specification drawer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#9CA3AF] transition-colors hover:border-white/25 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="mt-6 h-56 w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0C0F14]">
                <img
                  src={selectedPart.imageSrc}
                  alt={selectedPart.name}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="mt-5 flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E14822] px-2.5 py-0.5 font-[var(--font-mono)] text-[10px] font-semibold text-white">
                  <CheckCircle2 className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
                  CMM / VMM INSPECTED
                </span>
                <span className="text-xs text-[#9CA3AF]">{selectedPart.inspectionMethod}</span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#D1D5DB]">{selectedPart.summary}</p>

              <dl className="mt-5 space-y-3 text-xs">
                <div className="rounded-2xl border border-white/[0.07] bg-[#11151D] p-4">
                  <dt className="font-[var(--font-mono)] text-[10px] tracking-wider text-[#9CA3AF]">
                    COMPATIBLE MATERIALS
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-white">
                    {selectedPart.materials.join(', ')}
                  </dd>
                </div>

                <div className="rounded-2xl border border-white/[0.07] bg-[#11151D] p-4">
                  <dt className="font-[var(--font-mono)] text-[10px] tracking-wider text-[#9CA3AF]">
                    MACHINING PROCESS
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-white">
                    {selectedPart.process.join(' + ')}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
              <button
                type="button"
                onClick={() => setSelectedPart(null)}
                className="min-h-[44px] rounded-full border border-white/15 px-5 py-2 text-xs font-medium text-[#9CA3AF] hover:text-white cursor-pointer"
              >
                Close
              </button>
              <div className="beam-shell inline-flex rounded-full">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPart(null);
                    onNavigateContact();
                  }}
                  className="beam-inner group inline-flex min-h-[46px] items-center gap-3 rounded-full bg-[#E14822] py-1.5 pl-5 pr-1.5 text-xs font-semibold text-white transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#c83a17] active:scale-[0.98] cursor-pointer"
                >
                  <span>Contact Managing Partners</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/20 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
