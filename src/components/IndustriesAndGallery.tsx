import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  NTI_CUSTOMERS,
  NTI_MACHINED_SAMPLES,
  NTI_SECTORS,
  type MachinedSample,
  type SectorId,
} from '../data/ntiData';
import { Link } from '../lib/router';

type SectorFilter = 'all' | SectorId;

export const IndustriesAndGallery: React.FC = () => {
  const [activeSector, setActiveSector] = useState<SectorFilter>('all');
  const [partSearch, setPartSearch] = useState('');
  const [selectedSample, setSelectedSample] = useState<MachinedSample | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const filteredCustomers = useMemo(() => {
    if (activeSector === 'all') return NTI_CUSTOMERS;
    return NTI_CUSTOMERS.filter((c) => c.sector === activeSector);
  }, [activeSector]);

  const filteredSamples = useMemo(() => {
    const q = partSearch.trim().toLowerCase();
    if (!q) return NTI_MACHINED_SAMPLES;
    return NTI_MACHINED_SAMPLES.filter((sample) => sample.name.toLowerCase().includes(q));
  }, [partSearch]);

  useEffect(() => {
    if (!selectedSample) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedSample(null);
        lastTriggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedSample]);

  const closeModal = () => {
    setSelectedSample(null);
    lastTriggerRef.current?.focus();
  };

  return (
    <>
      {/* MAJOR CUSTOMERS (Brochure Page 4) */}
      <section
        id="industries"
        aria-labelledby="industries-heading"
        className="border-b border-[#C9CFD4] bg-[#EEF0F2] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#C9CFD4] pb-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-[#E14822]">
                Customer Directory
              </p>
              <h2
                id="industries-heading"
                className="mt-1 font-display font-bold uppercase text-[#1C2329]"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.05 }}
              >
                Major Customers ({filteredCustomers.length})
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter customers by industry"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeSector === 'all'}
                onClick={() => setActiveSector('all')}
                className={`min-h-[44px] cursor-pointer rounded-[2px] border px-4 py-2 text-sm font-semibold uppercase tracking-wide transition-colors duration-150 ${
                  activeSector === 'all'
                    ? 'border-[#E14822] bg-[#E14822] text-white'
                    : 'border-[#C9CFD4] bg-white text-[#1C2329] hover:bg-[#16202A] hover:text-white'
                }`}
              >
                All ({NTI_CUSTOMERS.length})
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
                      : 'border-[#C9CFD4] bg-white text-[#1C2329] hover:bg-[#16202A] hover:text-white'
                  }`}
                >
                  {sec.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 rounded-[2px] border border-[#C9CFD4] bg-white">
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full border-collapse text-left text-base">
                <thead>
                  <tr className="bg-[#16202A] text-sm font-semibold uppercase tracking-wide text-white">
                    <th className="px-5 py-3">Sl. No</th>
                    <th className="px-5 py-3">Customers</th>
                    <th className="px-5 py-3">Products</th>
                    <th className="px-5 py-3">End User</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#C9CFD4]">
                  {filteredCustomers.map((row, idx) => (
                    <tr key={row.id} className={idx % 2 === 1 ? 'bg-[#EEF0F2]' : 'bg-white'}>
                      <td className="px-5 py-3.5 text-[#46515C] tabular-nums">
                        {String(row.id).padStart(2, '0')}
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="font-semibold text-[#1C2329]">{row.customer}</div>
                        {row.location && (
                          <div className="text-sm text-[#46515C]">{row.location}</div>
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-[#1C2329]">{row.products}</td>
                      <td className="px-5 py-3.5">
                        <div className="flex flex-wrap gap-1.5">
                          {row.endUsers.map((oem) => (
                            <span
                              key={oem}
                              className="border border-[#C9CFD4] bg-white px-2.5 py-0.5 text-sm font-medium text-[#1C2329]"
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

            <div className="divide-y divide-[#C9CFD4] md:hidden">
              {filteredCustomers.map((row) => (
                <div key={row.id} className="space-y-2 bg-white p-4">
                  <p className="text-base font-semibold text-[#1C2329]">
                    {String(row.id).padStart(2, '0')}. {row.customer}
                  </p>
                  {row.location && <p className="text-sm text-[#46515C]">{row.location}</p>}
                  <p className="text-sm text-[#1C2329]">
                    <span className="font-semibold text-[#46515C]">Products:</span> {row.products}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {row.endUsers.map((oem) => (
                      <span
                        key={oem}
                        className="border border-[#C9CFD4] bg-[#EEF0F2] px-2.5 py-0.5 text-sm font-medium text-[#1C2329]"
                      >
                        {oem}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MACHINING SAMPLES (Brochure Pages 20, 22, 23, 24) */}
      <section
        id="products"
        aria-labelledby="products-heading"
        className="border-b border-[#C9CFD4] bg-white py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#C9CFD4] pb-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-[#E14822]">
                Component Portfolio
              </p>
              <h2
                id="products-heading"
                className="mt-1 font-display font-bold uppercase text-[#1C2329]"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.05 }}
              >
                Machining Samples ({filteredSamples.length})
              </h2>
              <p className="mt-1.5 text-base text-[#46515C]">
                Precision machined component samples by New Tech Industries.
              </p>
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#46515C]"
                strokeWidth={2}
                aria-hidden="true"
              />
              <input
                type="search"
                value={partSearch}
                onChange={(e) => setPartSearch(e.target.value)}
                placeholder="Search sample name..."
                aria-label="Search machining samples by name"
                className="min-h-[44px] w-full rounded-[2px] border border-[#C9CFD4] bg-white pl-9 pr-3 text-base text-[#1C2329] placeholder:text-[#46515C]"
              />
            </div>
          </div>

          {filteredSamples.length > 0 ? (
            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
              {filteredSamples.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  onClick={(e) => {
                    lastTriggerRef.current = e.currentTarget;
                    setSelectedSample(sample);
                  }}
                  className="group flex cursor-pointer flex-col justify-between rounded-[2px] border border-[#C9CFD4] bg-white text-left transition-colors duration-150 hover:border-[#E14822]"
                >
                  <div className="w-full">
                    <div className="aspect-square w-full overflow-hidden border-b border-[#C9CFD4] bg-[#EEF0F2]">
                      <img
                        src={`/media/${sample.imgSlug}-800w.webp`}
                        srcSet={`/media/${sample.imgSlug}-480w.webp 480w, /media/${sample.imgSlug}-800w.webp 800w`}
                        sizes="(min-width: 1024px) 280px, (min-width: 768px) 30vw, 46vw"
                        width={800}
                        height={800}
                        loading="lazy"
                        decoding="async"
                        alt={`${sample.name} machining sample`}
                        className="block h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-3 sm:p-4">
                      <p className="text-sm font-semibold uppercase text-[#E14822]">
                        Machining Sample
                      </p>
                      <h3 className="mt-0.5 font-display text-xl font-bold uppercase text-[#1C2329] group-hover:text-[#E14822] sm:text-2xl">
                        {sample.name}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#C9CFD4] bg-[#EEF0F2] px-3 py-2 text-sm font-semibold text-[#1C2329] sm:px-4">
                    <span>View Photo</span>
                    <ArrowRight className="h-4 w-4 text-[#E14822]" strokeWidth={2} aria-hidden="true" />
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-[2px] border border-[#C9CFD4] bg-[#EEF0F2] p-8 text-center">
              <p className="text-lg font-semibold text-[#1C2329]">
                No machining samples match &ldquo;{partSearch}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setPartSearch('')}
                className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center rounded-[2px] bg-[#16202A] px-5 py-2 text-sm font-semibold uppercase text-white"
              >
                Show All Samples
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Accessible Enlarged Sample Modal (Brochure-Only Information) */}
      {selectedSample && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#16202A]/80 p-3 sm:p-6 safe-bottom"
          role="dialog"
          aria-modal="true"
          aria-labelledby="part-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="max-h-[90svh] w-full max-w-xl overflow-y-auto rounded-[2px] border border-[#C9CFD4] bg-white">
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#C9CFD4] bg-white px-5 py-4">
              <div>
                <p className="text-sm font-semibold uppercase text-[#E14822]">
                  Machining Sample
                </p>
                <h3
                  id="part-modal-title"
                  className="font-display text-2xl font-bold uppercase text-[#1C2329]"
                >
                  {selectedSample.name}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeModal}
                aria-label="Close sample preview"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[2px] border border-[#C9CFD4] bg-white text-[#1C2329] hover:bg-[#EEF0F2]"
              >
                <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-6">
              <div className="mx-auto max-w-md border border-[#C9CFD4] bg-[#EEF0F2]">
                <img
                  src={`/media/${selectedSample.imgSlug}-800w.webp`}
                  srcSet={`/media/${selectedSample.imgSlug}-480w.webp 480w, /media/${selectedSample.imgSlug}-800w.webp 800w`}
                  sizes="(min-width: 640px) 448px, 88vw"
                  width={800}
                  height={800}
                  alt={selectedSample.name}
                  className="block aspect-square h-auto w-full object-cover"
                />
              </div>

              <div className="mt-6 flex flex-col-reverse gap-3 border-t border-[#C9CFD4] pt-5 sm:flex-row sm:justify-between">
                <button
                  type="button"
                  onClick={closeModal}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[2px] border border-[#C9CFD4] bg-white px-5 py-2.5 text-sm font-semibold uppercase text-[#1C2329] hover:bg-[#EEF0F2]"
                >
                  Close
                </button>
                <Link
                  to="/contact"
                  onClick={closeModal}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[2px] bg-[#E14822] px-6 py-2.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors duration-150 hover:bg-[#C83A17]"
                >
                  <span>Enquire About This Part</span>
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
