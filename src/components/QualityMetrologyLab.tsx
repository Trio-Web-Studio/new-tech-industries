import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import { NTI_COMPANY, NTI_INSTRUMENTS, NTI_QUALITY_CONTROL_EQUIPMENT } from '../data/ntiData';

export const QualityMetrologyLab: React.FC = () => {
  const [showInstruments, setShowInstruments] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredInstruments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return NTI_INSTRUMENTS;
    return NTI_INSTRUMENTS.filter(
      (item) =>
        item.description.toLowerCase().includes(q) ||
        item.idNo.toLowerCase().includes(q) ||
        item.make.toLowerCase().includes(q) ||
        item.range.toLowerCase().includes(q),
    );
  }, [searchQuery]);

  return (
    <section
      id="quality"
      aria-labelledby="quality-heading"
      className="border-b border-[#C9CFD4] bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Quality Policy Banner */}
        <div className="grid grid-cols-1 gap-6 border-b border-[#C9CFD4] pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-[#E14822]">
              Quality Management System
            </p>
            <h2
              id="quality-heading"
              className="mt-1 font-display font-bold uppercase text-[#1C2329]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.05 }}
            >
              Quality Policy &amp; Quality Control Facilities
            </h2>
            <p className="mt-2 text-base font-medium text-[#46515C]">
              Certified in accordance with quality standards IATF 16949:2016.
            </p>
          </div>

          <blockquote className="rounded-[2px] border border-[#C9CFD4] border-l-4 border-l-[#E14822] bg-[#EEF0F2] p-5 text-base leading-relaxed text-[#1C2329] lg:col-span-6">
            <span className="mb-1 block text-sm font-bold uppercase tracking-wide text-[#E14822]">
              Quality Policy
            </span>
            &ldquo;{NTI_COMPANY.qualityPolicy}&rdquo;
          </blockquote>
        </div>

        {/* CMM & Vision Machine Spotlight Cards (Page 9 Exact Copy) */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <article className="grid grid-cols-1 overflow-hidden rounded-[2px] border border-[#C9CFD4] bg-[#EEF0F2] sm:grid-cols-12">
            <div className="border-b border-[#C9CFD4] bg-white p-3 sm:col-span-5 sm:border-b-0 sm:border-r">
              <img
                src="/media/qc-cmm-800w.webp"
                srcSet="/media/qc-cmm-480w.webp 480w, /media/qc-cmm-800w.webp 800w"
                sizes="(min-width: 768px) 240px, 90vw"
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
                alt="CMM with 5 Axis Probe at New Tech Industries"
                className="block h-auto w-full object-contain"
              />
            </div>
            <div className="flex flex-col justify-between p-5 sm:col-span-7">
              <div>
                <p className="text-sm font-semibold uppercase text-[#E14822]">
                  ID No: CMM-01 • Make: Accurate
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold uppercase text-[#1C2329]">
                  CMM with 5 Axis Probe
                </h3>
              </div>
              <p className="mt-4 border-t border-[#C9CFD4] pt-3 text-base font-semibold text-[#1C2329] tabular-nums">
                Travel: X-800mm, Y-1000mm, Z-600mm
              </p>
            </div>
          </article>

          <article className="grid grid-cols-1 overflow-hidden rounded-[2px] border border-[#C9CFD4] bg-[#EEF0F2] sm:grid-cols-12">
            <div className="border-b border-[#C9CFD4] bg-white p-3 sm:col-span-5 sm:border-b-0 sm:border-r">
              <img
                src="/media/qc-vmm-800w.webp"
                srcSet="/media/qc-vmm-480w.webp 480w, /media/qc-vmm-800w.webp 800w"
                sizes="(min-width: 768px) 240px, 90vw"
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
                alt="Vision Measurement Machine 3D-CNC at New Tech Industries"
                className="block h-auto w-full object-contain"
              />
            </div>
            <div className="flex flex-col justify-between p-5 sm:col-span-7">
              <div>
                <p className="text-sm font-semibold uppercase text-[#E14822]">
                  ID No: VMM-01 • Make: Omega
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold uppercase text-[#1C2329]">
                  Vision Measurement Machine 3D-CNC
                </h3>
              </div>
              <p className="mt-4 border-t border-[#C9CFD4] pt-3 text-base font-semibold text-[#1C2329] tabular-nums">
                Travel: X-250mm, Y-200mm, Z-150mm
              </p>
            </div>
          </article>
        </div>

        {/* Quality Control Facilities Highlighted on Page 10 */}
        <div className="mt-8 rounded-[2px] border border-[#C9CFD4] bg-[#EEF0F2] p-5">
          <p className="text-sm font-semibold uppercase text-[#E14822]">Inspection Equipment</p>
          <h3 className="mt-0.5 font-display text-2xl font-bold uppercase text-[#1C2329]">
            Quality Control Facilities
          </h3>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {NTI_QUALITY_CONTROL_EQUIPMENT.map((item) => (
              <li
                key={item.title}
                className="rounded-[2px] border border-[#C9CFD4] bg-white px-4 py-3"
              >
                <p className="text-base font-semibold text-[#1C2329]">{item.title}</p>
                {item.spec && <p className="mt-0.5 text-sm text-[#46515C]">{item.spec}</p>}
              </li>
            ))}
          </ul>
        </div>

        {/* Collapsible 22-Instrument Ledger (Pages 6–8) */}
        <div className="mt-8 rounded-[2px] border border-[#C9CFD4] bg-white">
          <div className="flex flex-col justify-between gap-4 bg-[#EEF0F2] p-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-2xl font-bold uppercase text-[#1C2329]">
                List of Instruments ({NTI_INSTRUMENTS.length})
              </h3>
              <p className="mt-0.5 text-sm text-[#46515C]">
                Accurate, Omega, Insize, Mitutoyo, Yamayo, Baker, Alfa &amp; ME instruments (S.No
                1–22)
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowInstruments((prev) => !prev)}
              aria-expanded={showInstruments}
              aria-controls="instrument-ledger-panel"
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-[2px] border border-[#1C2329] bg-white px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-[#1C2329] transition-colors duration-150 hover:bg-[#16202A] hover:text-white"
            >
              {showInstruments ? (
                <>
                  <span>Hide Instrument List</span>
                  <ChevronUp className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </>
              ) : (
                <>
                  <span>View All {NTI_INSTRUMENTS.length} Instruments</span>
                  <ChevronDown className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </>
              )}
            </button>
          </div>

          {showInstruments && (
            <div id="instrument-ledger-panel" className="border-t border-[#C9CFD4]">
              <div className="flex flex-col justify-between gap-3 border-b border-[#C9CFD4] bg-white p-4 sm:flex-row sm:items-center">
                <p className="text-sm font-medium text-[#46515C]">
                  Showing {filteredInstruments.length} of {NTI_INSTRUMENTS.length} listed instruments
                </p>
                <div className="relative w-full sm:w-72">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#46515C]"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter instrument, ID, or make..."
                    aria-label="Filter listed inspection instruments"
                    className="min-h-[44px] w-full rounded-[2px] border border-[#C9CFD4] bg-white pl-9 pr-3 text-base text-[#1C2329] placeholder:text-[#46515C]"
                  />
                </div>
              </div>

              {/* Desktop Table (>= 768px) */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full border-collapse text-left text-base">
                  <thead>
                    <tr className="bg-[#16202A] text-sm font-semibold uppercase tracking-wide text-white">
                      <th className="px-4 py-3">S.No</th>
                      <th className="px-4 py-3">Description</th>
                      <th className="px-4 py-3">Identification No</th>
                      <th className="px-4 py-3">Range</th>
                      <th className="px-4 py-3">Make</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#C9CFD4]">
                    {filteredInstruments.map((inst, idx) => (
                      <tr key={inst.sNo} className={idx % 2 === 1 ? 'bg-[#EEF0F2]' : 'bg-white'}>
                        <td className="px-4 py-2.5 text-[#46515C] tabular-nums">
                          {String(inst.sNo).padStart(2, '0')}
                        </td>
                        <td className="px-4 py-2.5 font-semibold text-[#1C2329]">
                          {inst.description}
                        </td>
                        <td className="px-4 py-2.5 text-[#1C2329]">{inst.idNo}</td>
                        <td className="px-4 py-2.5 text-[#1C2329] tabular-nums">{inst.range}</td>
                        <td className="px-4 py-2.5 text-[#46515C]">{inst.make}</td>
                      </tr>
                    ))}
                    {filteredInstruments.length === 0 && (
                      <tr>
                        <td colSpan={5} className="px-4 py-6 text-center text-base text-[#46515C]">
                          No instruments match &ldquo;{searchQuery}&rdquo;.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Mobile Stacked Cards (< 768px) */}
              <div className="divide-y divide-[#C9CFD4] md:hidden">
                {filteredInstruments.map((inst) => (
                  <div key={inst.sNo} className="space-y-1 bg-white p-4">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-base font-semibold text-[#1C2329]">
                        {String(inst.sNo).padStart(2, '0')}. {inst.description}
                      </span>
                      <span className="shrink-0 text-sm font-medium text-[#46515C]">
                        {inst.make}
                      </span>
                    </div>
                    <p className="text-sm text-[#46515C]">
                      ID: <span className="font-medium text-[#1C2329]">{inst.idNo}</span> • Range:{' '}
                      <span className="font-medium text-[#1C2329] tabular-nums">{inst.range}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
