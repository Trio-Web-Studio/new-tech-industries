import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  NTI_CUSTOMERS,
  NTI_MACHINED_PARTS,
  NTI_MATERIALS,
  NTI_SECTORS,
  type MachinedPart,
  type SectorId,
} from '../data/ntiData';
import { Link } from '../lib/router';
import { Reveal } from '../lib/reveal';

type SectorFilter = 'all' | SectorId;

export const IndustriesAndGallery: React.FC = () => {
  const [activeSector, setActiveSector] = useState<SectorFilter>('all');
  const [activeMaterial, setActiveMaterial] = useState<string>('all');
  const [partSearch, setPartSearch] = useState('');
  const [selectedPart, setSelectedPart] = useState<MachinedPart | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const filteredCustomers = useMemo(() => {
    if (activeSector === 'all') return NTI_CUSTOMERS;
    return NTI_CUSTOMERS.filter((c) => c.sector === activeSector);
  }, [activeSector]);

  const filteredParts = useMemo(() => {
    const q = partSearch.trim().toLowerCase();
    return NTI_MACHINED_PARTS.filter((part) => {
      const sectorMatch = activeSector === 'all' || part.sector === activeSector;
      const matMatch = activeMaterial === 'all' || part.materials.includes(activeMaterial);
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
    if (!selectedPart) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPart(null);
        lastTriggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedPart]);

  const closeModal = () => {
    setSelectedPart(null);
    lastTriggerRef.current?.focus();
  };

  return (
    <>
      {/* SECTION 7: INDUSTRIES & CUSTOMERS (#industries) */}
      <section
        id="industries"
        aria-labelledby="industries-heading"
        className="border-b border-[#C9CFD4] bg-[#EEF0F2] py-12 transition-colors duration-200 dark:border-[#2C3845] dark:bg-[#161D24] sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#C9CFD4] pb-6 dark:border-[#2C3845] lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-[#E14822] dark:text-[#FF7852]">
                OEM Supply Experience
              </p>
              <h2
                id="industries-heading"
                className="mt-1 font-display font-bold uppercase text-[#1C2329] dark:text-[#F1F5F8]"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.05 }}
              >
                Industries Served &amp; Major Customers
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter customers and product samples by industry sector"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeSector === 'all'}
                onClick={() => setActiveSector('all')}
                className={`min-h-[44px] cursor-pointer rounded-[2px] border px-4 py-2 text-sm font-semibold uppercase tracking-wide transition-colors duration-150 ${
                  activeSector === 'all'
                    ? 'border-[#E14822] bg-[#E14822] text-white'
                    : 'border-[#C9CFD4] bg-white text-[#1C2329] hover:bg-[#16202A] hover:text-white dark:border-[#2C3845] dark:bg-[#1A232C] dark:text-[#F1F5F8] dark:hover:border-[#E14822]'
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
                  onClick={() => setActiveSector(sec.id)}
                  className={`min-h-[44px] cursor-pointer rounded-[2px] border px-4 py-2 text-sm font-semibold uppercase tracking-wide transition-colors duration-150 ${
                    activeSector === sec.id
                      ? 'border-[#E14822] bg-[#E14822] text-white'
                      : 'border-[#C9CFD4] bg-white text-[#1C2329] hover:bg-[#16202A] hover:text-white dark:border-[#2C3845] dark:bg-[#1A232C] dark:text-[#F1F5F8] dark:hover:border-[#E14822]'
                  }`}
                >
                  {sec.label}
                </button>
              ))}
            </div>
          </div>

          {/* 4 Sector Cards */}
          <Reveal>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {NTI_SECTORS.map((sec) => (
                <div
                  key={sec.id}
                  className="rounded-[2px] border border-[#C9CFD4] border-t-4 border-t-[#16202A] bg-white p-5 dark:border-[#2C3845] dark:border-t-[#E14822] dark:bg-[#1A232C]"
                >
                  <h3 className="font-display text-2xl font-bold uppercase text-[#1C2329] dark:text-[#F1F5F8]">
                    {sec.label}
                  </h3>
                  <p className="mt-1.5 text-base leading-relaxed text-[#46515C] dark:text-[#B4BEC8]">
                    {sec.tagline}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* All 9 Major Customers & End-User OEMs Table (Desktop) / Cards (<768px) */}
          <Reveal delayMs={60}>
            <div className="mt-8 rounded-[2px] border border-[#C9CFD4] bg-white dark:border-[#2C3845] dark:bg-[#1A232C]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C9CFD4] bg-white px-5 py-4 dark:border-[#2C3845] dark:bg-[#1A232C]">
                <h3 className="font-display text-2xl font-bold uppercase text-[#1C2329] dark:text-[#F1F5F8]">
                  Major Customers &amp; End-User OEMs ({filteredCustomers.length})
                </h3>
                {/* TODO: Add approved SVG/PNG customer & OEM logos when supplied by NTI */}
                <span className="text-sm font-medium text-[#46515C] dark:text-[#B4BEC8]">
                  TODO: Client &amp; OEM logos pending client logo pack
                </span>
              </div>

              <div className="hidden overflow-x-auto md:block">
                <table className="w-full border-collapse text-left text-base">
                  <thead>
                    <tr className="bg-[#16202A] text-sm font-semibold uppercase tracking-wide text-white dark:bg-[#0B0F14]">
                      <th className="px-5 py-3">Sl. No</th>
                      <th className="px-5 py-3">Customer</th>
                      <th className="px-5 py-3">Products Supplied</th>
                      <th className="px-5 py-3">End Users / OEMs</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#C9CFD4] dark:divide-[#2C3845]">
                    {filteredCustomers.map((row, idx) => (
                      <tr
                        key={row.id}
                        className={
                          idx % 2 === 1
                            ? 'bg-[#EEF0F2] dark:bg-[#161D24]'
                            : 'bg-white dark:bg-[#1A232C]'
                        }
                      >
                        <td className="px-5 py-3.5 text-[#46515C] tabular-nums dark:text-[#B4BEC8]">
                          {String(row.id).padStart(2, '0')}
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="font-semibold text-[#1C2329] dark:text-[#F1F5F8]">
                            {row.customer}
                          </div>
                          {row.location && (
                            <div className="text-sm text-[#46515C] dark:text-[#B4BEC8]">
                              {row.location}
                            </div>
                          )}
                        </td>
                        <td className="px-5 py-3.5 text-[#1C2329] dark:text-[#F1F5F8]">
                          {row.products}
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="flex flex-wrap gap-1.5">
                            {row.endUsers.map((oem) => (
                              <span
                                key={oem}
                                className="border border-[#C9CFD4] bg-white px-2.5 py-0.5 text-sm font-medium text-[#1C2329] dark:border-[#2C3845] dark:bg-[#0F1419] dark:text-[#F1F5F8]"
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

              <div className="divide-y divide-[#C9CFD4] dark:divide-[#2C3845] md:hidden">
                {filteredCustomers.map((row) => (
                  <div key={row.id} className="space-y-2 bg-white p-4 dark:bg-[#1A232C]">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-base font-semibold text-[#1C2329] dark:text-[#F1F5F8]">
                          {String(row.id).padStart(2, '0')}. {row.customer}
                        </p>
                        {row.location && (
                          <p className="text-sm text-[#46515C] dark:text-[#B4BEC8]">
                            {row.location}
                          </p>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-[#1C2329] dark:text-[#F1F5F8]">
                      <span className="font-semibold text-[#46515C] dark:text-[#B4BEC8]">
                        Products:
                      </span>{' '}
                      {row.products}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {row.endUsers.map((oem) => (
                        <span
                          key={oem}
                          className="border border-[#C9CFD4] bg-[#EEF0F2] px-2.5 py-0.5 text-sm font-medium text-[#1C2329] dark:border-[#2C3845] dark:bg-[#161D24] dark:text-[#F1F5F8]"
                        >
                          {oem}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 8: PRODUCT GALLERY (#products) */}
      <section
        id="products"
        aria-labelledby="products-heading"
        className="border-b border-[#C9CFD4] bg-white py-12 transition-colors duration-200 dark:border-[#2C3845] dark:bg-[#0F1419] sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#C9CFD4] pb-6 dark:border-[#2C3845] lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-[#E14822] dark:text-[#FF7852]">
                Machined Samples Work Gallery
              </p>
              <h2
                id="products-heading"
                className="mt-1 font-display font-bold uppercase text-[#1C2329] dark:text-[#F1F5F8]"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.05 }}
              >
                Machined Component Gallery ({filteredParts.length})
              </h2>
              <p className="mt-1.5 text-base text-[#46515C] dark:text-[#B4BEC8]">
                Filter by material or search by part name, then tap any component for machining and
                inspection details.
              </p>
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#46515C] dark:text-[#B4BEC8]"
                strokeWidth={2}
                aria-hidden="true"
              />
              <input
                type="search"
                value={partSearch}
                onChange={(e) => setPartSearch(e.target.value)}
                placeholder="Search part, alloy, or sector..."
                aria-label="Search machined components by name, material, or sector"
                className="min-h-[44px] w-full rounded-[2px] border border-[#C9CFD4] bg-white pl-9 pr-3 text-base text-[#1C2329] placeholder:text-[#46515C] dark:border-[#2C3845] dark:bg-[#161D24] dark:text-[#F1F5F8] dark:placeholder:text-[#B4BEC8]"
              />
            </div>
          </div>

          {/* Material Filter Strip */}
          <div className="mt-6 flex flex-wrap items-center gap-2 border border-[#C9CFD4] bg-[#EEF0F2] p-3 dark:border-[#2C3845] dark:bg-[#161D24]">
            <span className="mr-1 text-sm font-bold uppercase text-[#1C2329] dark:text-[#F1F5F8]">
              Material:
            </span>
            <button
              type="button"
              onClick={() => setActiveMaterial('all')}
              className={`min-h-[44px] cursor-pointer rounded-[2px] border px-3.5 py-2 text-sm font-semibold transition-colors duration-150 ${
                activeMaterial === 'all'
                  ? 'border-[#16202A] bg-[#16202A] text-white dark:border-[#E14822] dark:bg-[#E14822]'
                  : 'border-[#C9CFD4] bg-white text-[#1C2329] hover:border-[#1C2329] dark:border-[#2C3845] dark:bg-[#1A232C] dark:text-[#F1F5F8]'
              }`}
            >
              All Metals
            </button>
            {NTI_MATERIALS.map((mat) => (
              <button
                key={mat.name}
                type="button"
                onClick={() => setActiveMaterial(mat.name)}
                className={`min-h-[44px] cursor-pointer rounded-[2px] border px-3.5 py-2 text-sm font-semibold transition-colors duration-150 ${
                  activeMaterial === mat.name
                    ? 'border-[#16202A] bg-[#16202A] text-white dark:border-[#E14822] dark:bg-[#E14822]'
                    : 'border-[#C9CFD4] bg-white text-[#1C2329] hover:border-[#1C2329] dark:border-[#2C3845] dark:bg-[#1A232C] dark:text-[#F1F5F8]'
                }`}
              >
                {mat.name}
              </button>
            ))}
          </div>

          {/* Square Crop Gallery */}
          {filteredParts.length > 0 ? (
            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
              {filteredParts.map((part) => (
                <button
                  key={part.id}
                  type="button"
                  onClick={(e) => {
                    lastTriggerRef.current = e.currentTarget;
                    setSelectedPart(part);
                  }}
                  className="group flex cursor-pointer flex-col justify-between rounded-[2px] border border-[#C9CFD4] bg-white text-left transition-colors duration-150 hover:border-[#E14822] dark:border-[#2C3845] dark:bg-[#1A232C]"
                >
                  <div className="w-full">
                    <div className="aspect-square w-full overflow-hidden border-b border-[#C9CFD4] bg-[#EEF0F2] dark:border-[#2C3845] dark:bg-[#0F1419]">
                      <img
                        src={`/media/part-${part.id}-800w.webp`}
                        srcSet={`/media/part-${part.id}-480w.webp 480w, /media/part-${part.id}-800w.webp 800w`}
                        sizes="(min-width: 1024px) 280px, (min-width: 768px) 30vw, 46vw"
                        width={800}
                        height={800}
                        loading="lazy"
                        decoding="async"
                        alt={`${part.name} — machined component manufactured by New Tech Industries`}
                        className="block h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-3 sm:p-4">
                      <p className="text-sm font-semibold uppercase text-[#E14822] dark:text-[#FF7852]">
                        {part.sectorLabel}
                      </p>
                      <h3 className="mt-0.5 font-display text-xl font-bold uppercase text-[#1C2329] group-hover:text-[#E14822] dark:text-[#F1F5F8] dark:group-hover:text-[#FF7852] sm:text-2xl">
                        {part.name}
                      </h3>
                      <p className="mt-1 text-sm text-[#46515C] dark:text-[#B4BEC8]">
                        {part.materials.join(' / ')}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#C9CFD4] bg-[#EEF0F2] px-3 py-2 text-sm font-semibold text-[#1C2329] dark:border-[#2C3845] dark:bg-[#161D24] dark:text-[#F1F5F8] sm:px-4">
                    <span>View Details</span>
                    <ArrowRight
                      className="h-4 w-4 text-[#E14822] transition-transform duration-150 group-hover:translate-x-1"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-[2px] border border-[#C9CFD4] bg-[#EEF0F2] p-8 text-center dark:border-[#2C3845] dark:bg-[#161D24]">
              <p className="text-lg font-semibold text-[#1C2329] dark:text-[#F1F5F8]">
                No machined samples match those filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveSector('all');
                  setActiveMaterial('all');
                  setPartSearch('');
                }}
                className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center rounded-[2px] bg-[#16202A] px-5 py-2 text-sm font-semibold uppercase text-white dark:bg-[#E14822]"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Accessible Component Detail Modal */}
      {selectedPart && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#16202A]/80 p-3 sm:p-6 safe-bottom"
          role="dialog"
          aria-modal="true"
          aria-labelledby="part-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-[2px] border border-[#C9CFD4] bg-white dark:border-[#2C3845] dark:bg-[#1A232C]">
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#C9CFD4] bg-white px-5 py-4 dark:border-[#2C3845] dark:bg-[#1A232C]">
              <div>
                <p className="text-sm font-semibold uppercase text-[#E14822] dark:text-[#FF7852]">
                  {selectedPart.sectorLabel}
                </p>
                <h3
                  id="part-modal-title"
                  className="font-display text-2xl font-bold uppercase text-[#1C2329] dark:text-[#F1F5F8]"
                >
                  {selectedPart.name}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeModal}
                aria-label="Close component details"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[2px] border border-[#C9CFD4] bg-white text-[#1C2329] hover:bg-[#EEF0F2] dark:border-[#2C3845] dark:bg-[#161D24] dark:text-[#F1F5F8]"
              >
                <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-6">
              <div className="mx-auto max-w-sm border border-[#C9CFD4] bg-[#EEF0F2] dark:border-[#2C3845] dark:bg-[#0F1419]">
                <img
                  src={`/media/part-${selectedPart.id}-800w.webp`}
                  srcSet={`/media/part-${selectedPart.id}-480w.webp 480w, /media/part-${selectedPart.id}-800w.webp 800w`}
                  sizes="(min-width: 640px) 384px, 85vw"
                  width={800}
                  height={800}
                  alt={selectedPart.name}
                  className="block aspect-square h-auto w-full object-cover"
                />
              </div>

              <p className="mt-5 text-base leading-relaxed text-[#1C2329] dark:text-[#F1F5F8]">
                {selectedPart.summary}
              </p>

              <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-[#C9CFD4] pt-5 dark:border-[#2C3845] sm:grid-cols-2">
                <div className="border border-[#C9CFD4] bg-[#EEF0F2] p-3.5 dark:border-[#2C3845] dark:bg-[#161D24]">
                  <dt className="text-sm font-semibold uppercase text-[#46515C] dark:text-[#B4BEC8]">
                    Compatible Materials
                  </dt>
                  <dd className="mt-1 text-base font-semibold text-[#1C2329] dark:text-[#F1F5F8]">
                    {selectedPart.materials.join(', ')}
                  </dd>
                </div>

                <div className="border border-[#C9CFD4] bg-[#EEF0F2] p-3.5 dark:border-[#2C3845] dark:bg-[#161D24]">
                  <dt className="text-sm font-semibold uppercase text-[#46515C] dark:text-[#B4BEC8]">
                    Machining Process
                  </dt>
                  <dd className="mt-1 text-base font-semibold text-[#1C2329] dark:text-[#F1F5F8]">
                    {selectedPart.process.join(' + ')}
                  </dd>
                </div>

                <div className="border border-[#C9CFD4] bg-[#EEF0F2] p-3.5 dark:border-[#2C3845] dark:bg-[#161D24] sm:col-span-2">
                  <dt className="text-sm font-semibold uppercase text-[#46515C] dark:text-[#B4BEC8]">
                    Inspection Method
                  </dt>
                  <dd className="mt-1 text-base font-semibold text-[#1C2329] dark:text-[#F1F5F8]">
                    {selectedPart.inspectionMethod}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-col-reverse gap-3 border-t border-[#C9CFD4] pt-5 dark:border-[#2C3845] sm:flex-row sm:justify-between">
                <button
                  type="button"
                  onClick={closeModal}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[2px] border border-[#C9CFD4] bg-white px-5 py-2.5 text-sm font-semibold uppercase text-[#1C2329] hover:bg-[#EEF0F2] dark:border-[#2C3845] dark:bg-[#161D24] dark:text-[#F1F5F8]"
                >
                  Close
                </button>
                <Link
                  to="/contact"
                  onClick={closeModal}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[2px] bg-[#E14822] px-6 py-2.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors duration-150 hover:bg-[#C83A17]"
                >
                  <span>Request Quote for Similar Part</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
