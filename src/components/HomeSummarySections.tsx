import React from 'react';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import {
  NTI_COMPANY,
  NTI_CUSTOMERS,
  NTI_FACILITIES,
  NTI_INSTRUMENTS,
  NTI_MACHINED_PARTS,
  NTI_MACHINERY,
  NTI_MATERIALS,
  NTI_PARTNERS,
  NTI_SECTORS,
  NTI_SURFACE_FINISHES,
} from '../data/ntiData';
import { Link } from '../lib/router';
import { Reveal } from '../lib/reveal';

const FEATURED_HOME_PARTS = NTI_MACHINED_PARTS.slice(0, 4);

const ORDER_STAGE_TITLES = [
  { step: '01', label: 'Enquiry', note: 'Drawing & Metal Grade' },
  { step: '02', label: 'Quotation', note: 'Process & Surface Plan' },
  { step: '03', label: 'Approval', note: 'PO & Sample Sign-off' },
  { step: '04', label: 'Production & QC', note: 'CNC/VMC & CMM Verification' },
  { step: '05', label: 'Dispatch', note: 'Final Lot Release' },
];

export const HomeSummarySections: React.FC = () => {
  const cncCount = NTI_MACHINERY.filter((m) => m.category === 'cnc').reduce((s, m) => s + m.quantity, 0);
  const vmcCount = NTI_MACHINERY.filter((m) => m.category === 'vmc').reduce((s, m) => s + m.quantity, 0);
  const supportCount = NTI_MACHINERY.filter((m) => m.category === 'conventional').reduce(
    (s, m) => s + m.quantity,
    0,
  );
  const expansionCount = NTI_MACHINERY.filter((m) => m.category === 'expansion').reduce(
    (s, m) => s + m.quantity,
    0,
  );

  return (
    <>
      {/* 1. CAPABILITIES SUMMARY -> /capabilities */}
      <section
        aria-labelledby="home-capabilities-heading"
        className="border-b border-[#C9CFD4] bg-white py-14 transition-colors duration-200 dark:border-[#2C3845] dark:bg-[#0F1419] sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <p className="text-sm font-semibold uppercase tracking-wide text-[#E14822] dark:text-[#FF7852]">
                  01 / Engineering Capabilities
                </p>
                <h2
                  id="home-capabilities-heading"
                  className="mt-1 font-display font-bold uppercase text-[#1C2329] dark:text-[#F1F5F8]"
                  style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.05 }}
                >
                  CNC Turning, 4th-Axis VMC, SPM &amp; Fixtures
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#46515C] dark:text-[#B4BEC8]">
                  High-repeatability shaft turning, multi-face 4th-axis VMC indexing, twin-spindle
                  production, custom Special Purpose Machines, and welded jigs &amp; fixtures across{' '}
                  {NTI_MATERIALS.length} industrial metals and {NTI_SURFACE_FINISHES.length}{' '}
                  outsourced surface treatments.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {NTI_MATERIALS.map((mat) => (
                    <span
                      key={mat.name}
                      className="rounded-[2px] border border-[#C9CFD4] bg-[#EEF0F2] px-3 py-1 text-sm font-medium text-[#1C2329] dark:border-[#2C3845] dark:bg-[#161D24] dark:text-[#F1F5F8]"
                    >
                      {mat.name}
                    </span>
                  ))}
                </div>

                <div className="mt-6">
                  <Link
                    to="/capabilities"
                    className="group inline-flex min-h-[48px] items-center gap-2 rounded-[2px] bg-[#E14822] px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors duration-150 hover:bg-[#C83A17]"
                  >
                    <span>Click here for more details — Capabilities</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 lg:col-span-6">
                <figure className="group overflow-hidden rounded-[2px] border border-[#C9CFD4] bg-[#EEF0F2] p-2 dark:border-[#2C3845] dark:bg-[#161D24]">
                  <img
                    src="/media/cap-cnc-turning-800w.webp"
                    srcSet="/media/cap-cnc-turning-480w.webp 480w, /media/cap-cnc-turning-800w.webp 800w"
                    sizes="(min-width: 1024px) 270px, 44vw"
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    alt="CNC Turning center on NTI production floor"
                    className="block h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <figcaption className="mt-2 text-sm font-semibold text-[#1C2329] dark:text-[#F1F5F8]">
                    CNC Turning ({cncCount} Units)
                  </figcaption>
                </figure>
                <figure className="group overflow-hidden rounded-[2px] border border-[#C9CFD4] bg-[#EEF0F2] p-2 dark:border-[#2C3845] dark:bg-[#161D24]">
                  <img
                    src="/media/cap-vmc-800w.webp"
                    srcSet="/media/cap-vmc-480w.webp 480w, /media/cap-vmc-800w.webp 800w"
                    sizes="(min-width: 1024px) 270px, 44vw"
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    alt="VMC 4th-axis machining setup at NTI"
                    className="block h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <figcaption className="mt-2 text-sm font-semibold text-[#1C2329] dark:text-[#F1F5F8]">
                    VMC &amp; 4th-Axis ({vmcCount} Units)
                  </figcaption>
                </figure>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. MACHINERY SUMMARY -> /machinery */}
      <section
        aria-labelledby="home-machinery-heading"
        className="border-b border-[#C9CFD4] bg-[#EEF0F2] py-14 transition-colors duration-200 dark:border-[#2C3845] dark:bg-[#161D24] sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 border-b border-[#C9CFD4] pb-6 dark:border-[#2C3845] lg:flex-row lg:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-[#E14822] dark:text-[#FF7852]">
                  02 / Production Fleet &amp; 2026 Expansion
                </p>
                <h2
                  id="home-machinery-heading"
                  className="mt-1 font-display font-bold uppercase text-[#1C2329] dark:text-[#F1F5F8]"
                  style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.05 }}
                >
                  Installed Production Machinery
                </h2>
                <p className="mt-2 max-w-2xl text-base text-[#46515C] dark:text-[#B4BEC8]">
                  Inspect chuck sizes, XYZ travel envelopes, 4th-axis rotary tables, support presses,
                  and our August–September 2026 fleet addition schedule.
                </p>
              </div>

              <Link
                to="/machinery"
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[2px] border border-[#1C2329] bg-white px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-[#1C2329] transition-colors duration-150 hover:bg-[#16202A] hover:text-white dark:border-[#2C3845] dark:bg-[#1A232C] dark:text-[#F1F5F8] dark:hover:border-[#E14822] dark:hover:bg-[#E14822]"
              >
                <span>Click here for more details — Full Machinery List</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: 'CNC Turning Centers', value: String(cncCount), spec: 'Chuck Ø135 – Ø250mm' },
                { label: 'VMC & 4th-Axis', value: String(vmcCount), spec: 'Stroke up to 1100×650×850mm' },
                { label: 'Conventional & Support', value: String(supportCount), spec: 'Lathes, Saws, Presses & TIG' },
                { label: '2026 Expansion Plan', value: `+${expansionCount}`, spec: 'Target Aug–Sep 2026' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[2px] border border-[#C9CFD4] bg-white p-5 transition-colors duration-150 hover:border-[#E14822] dark:border-[#2C3845] dark:bg-[#1A232C]"
                >
                  <p className="text-sm font-semibold uppercase text-[#46515C] dark:text-[#B4BEC8]">
                    {stat.label}
                  </p>
                  <p className="mt-1 font-display text-4xl font-bold text-[#1C2329] tabular-nums dark:text-[#F1F5F8]">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm text-[#46515C] dark:text-[#B4BEC8]">{stat.spec}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. QUALITY & METROLOGY SUMMARY -> /quality */}
      <section
        aria-labelledby="home-quality-heading"
        className="border-b border-[#C9CFD4] bg-white py-14 transition-colors duration-200 dark:border-[#2C3845] dark:bg-[#0F1419] sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="grid grid-cols-2 gap-4 lg:col-span-5">
                <figure className="rounded-[2px] border border-[#C9CFD4] bg-[#EEF0F2] p-2 dark:border-[#2C3845] dark:bg-[#161D24]">
                  <img
                    src="/media/qc-cmm-800w.webp"
                    srcSet="/media/qc-cmm-480w.webp 480w, /media/qc-cmm-800w.webp 800w"
                    sizes="(min-width: 1024px) 220px, 44vw"
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    alt="Accurate Spectra 5-Axis CMM (CMM-01) at NTI"
                    className="block h-auto w-full bg-white object-contain"
                  />
                  <figcaption className="mt-2 text-sm font-semibold text-[#1C2329] dark:text-[#F1F5F8]">
                    CMM-01 • 5-Axis Probe
                  </figcaption>
                </figure>
                <figure className="rounded-[2px] border border-[#C9CFD4] bg-[#EEF0F2] p-2 dark:border-[#2C3845] dark:bg-[#161D24]">
                  <img
                    src="/media/qc-vmm-800w.webp"
                    srcSet="/media/qc-vmm-480w.webp 480w, /media/qc-vmm-800w.webp 800w"
                    sizes="(min-width: 1024px) 220px, 44vw"
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    alt="Omega 3D-CNC Vision Measurement Machine (VMM-01) at NTI"
                    className="block h-auto w-full bg-white object-contain"
                  />
                  <figcaption className="mt-2 text-sm font-semibold text-[#1C2329] dark:text-[#F1F5F8]">
                    VMM-01 • 3D-CNC Vision
                  </figcaption>
                </figure>
              </div>

              <div className="lg:col-span-7">
                <p className="text-sm font-semibold uppercase tracking-wide text-[#E14822] dark:text-[#FF7852]">
                  03 / Quality Assurance &amp; Metrology Lab
                </p>
                <h2
                  id="home-quality-heading"
                  className="mt-1 font-display font-bold uppercase text-[#1C2329] dark:text-[#F1F5F8]"
                  style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.05 }}
                >
                  IATF 16949:2016 Inspection &amp; {NTI_INSTRUMENTS.length} Calibrated Instruments
                </h2>
                <blockquote className="mt-4 border-l-4 border-[#E14822] bg-[#EEF0F2] px-4 py-3 text-base text-[#1C2329] dark:bg-[#161D24] dark:text-[#F1F5F8]">
                  &ldquo;{NTI_COMPANY.qualityPolicy}&rdquo;
                </blockquote>
                <p className="mt-3 text-base text-[#46515C] dark:text-[#B4BEC8]">
                  Browse full travel ranges for Accurate Spectra CMM-01 (800×1000×600mm), Omega VMM-01
                  (250×200×150mm), surface roughness testers, toolmakers microscope, and Mitutoyo/Insize
                  gauges.
                </p>
                <div className="mt-6">
                  <Link
                    to="/quality"
                    className="group inline-flex min-h-[48px] items-center gap-2 rounded-[2px] bg-[#E14822] px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors duration-150 hover:bg-[#C83A17]"
                  >
                    <span>Click here for more details — Quality &amp; Instruments</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. INDUSTRIES & PRODUCT GALLERY SUMMARY -> /products */}
      <section
        aria-labelledby="home-products-heading"
        className="border-b border-[#C9CFD4] bg-[#EEF0F2] py-14 transition-colors duration-200 dark:border-[#2C3845] dark:bg-[#161D24] sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 border-b border-[#C9CFD4] pb-6 dark:border-[#2C3845] lg:flex-row lg:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-[#E14822] dark:text-[#FF7852]">
                  04 / Industries Served &amp; Product Samples
                </p>
                <h2
                  id="home-products-heading"
                  className="mt-1 font-display font-bold uppercase text-[#1C2329] dark:text-[#F1F5F8]"
                  style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.05 }}
                >
                  {NTI_CUSTOMERS.length} OEM Customers &amp; {NTI_MACHINED_PARTS.length} Machined Components
                </h2>
                <p className="mt-2 max-w-2xl text-base text-[#46515C] dark:text-[#B4BEC8]">
                  Supplying across {NTI_SECTORS.map((s) => s.label).join(', ')} with filterable part
                  specifications and metal compatibility.
                </p>
              </div>

              <Link
                to="/products"
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[2px] border border-[#1C2329] bg-white px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-[#1C2329] transition-colors duration-150 hover:bg-[#16202A] hover:text-white dark:border-[#2C3845] dark:bg-[#1A232C] dark:text-[#F1F5F8] dark:hover:border-[#E14822] dark:hover:bg-[#E14822]"
              >
                <span>Click here for more details — Products &amp; Customers</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {FEATURED_HOME_PARTS.map((part) => (
                <Link
                  key={part.id}
                  to="/products"
                  className="group flex flex-col overflow-hidden rounded-[2px] border border-[#C9CFD4] bg-white transition-colors duration-150 hover:border-[#E14822] dark:border-[#2C3845] dark:bg-[#1A232C]"
                >
                  <div className="aspect-square w-full overflow-hidden border-b border-[#C9CFD4] bg-[#EEF0F2] dark:border-[#2C3845] dark:bg-[#0F1419]">
                    <img
                      src={`/media/part-${part.id}-800w.webp`}
                      srcSet={`/media/part-${part.id}-480w.webp 480w, /media/part-${part.id}-800w.webp 800w`}
                      sizes="(min-width: 1024px) 280px, 44vw"
                      width={800}
                      height={800}
                      loading="lazy"
                      decoding="async"
                      alt={`${part.name} CNC machined sample`}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-sm font-semibold uppercase text-[#E14822] dark:text-[#FF7852]">
                      {part.sectorLabel}
                    </p>
                    <h3 className="mt-0.5 font-display text-xl font-bold uppercase text-[#1C2329] dark:text-[#F1F5F8]">
                      {part.name}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. ORDER PROCESS SUMMARY -> /process */}
      <section
        aria-labelledby="home-process-heading"
        className="border-b border-[#C9CFD4] bg-white py-14 transition-colors duration-200 dark:border-[#2C3845] dark:bg-[#0F1419] sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 border-b border-[#C9CFD4] pb-6 dark:border-[#2C3845] lg:flex-row lg:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-[#E14822] dark:text-[#FF7852]">
                  05 / B2B Manufacturing Workflow
                </p>
                <h2
                  id="home-process-heading"
                  className="mt-1 font-display font-bold uppercase text-[#1C2329] dark:text-[#F1F5F8]"
                  style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.05 }}
                >
                  5-Step Order Execution Process
                </h2>
              </div>

              <Link
                to="/process"
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[2px] bg-[#E14822] px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors duration-150 hover:bg-[#C83A17]"
              >
                <span>Click here for more details — Order Process</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={70}>
            <ol className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {ORDER_STAGE_TITLES.map((item) => (
                <li
                  key={item.step}
                  className="rounded-[2px] border border-[#C9CFD4] bg-[#EEF0F2] p-4 dark:border-[#2C3845] dark:bg-[#161D24]"
                >
                  <div className="flex items-center justify-between border-b border-[#C9CFD4] pb-2 dark:border-[#2C3845]">
                    <span className="font-display text-2xl font-bold text-[#E14822] tabular-nums">
                      {item.step}
                    </span>
                    <CheckCircle2 className="h-4 w-4 text-[#46515C] dark:text-[#B4BEC8]" aria-hidden="true" />
                  </div>
                  <p className="mt-2 font-display text-xl font-bold uppercase text-[#1C2329] dark:text-[#F1F5F8]">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-sm text-[#46515C] dark:text-[#B4BEC8]">{item.note}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* 6. CONTACT & FACILITIES SUMMARY -> /contact */}
      <section
        aria-labelledby="home-contact-heading"
        className="bg-[#EEF0F2] py-14 transition-colors duration-200 dark:bg-[#161D24] sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-8 rounded-[2px] border border-[#C9CFD4] bg-white p-6 dark:border-[#2C3845] dark:bg-[#1A232C] lg:grid-cols-12 lg:items-center lg:p-8">
              <div className="lg:col-span-7">
                <p className="text-sm font-semibold uppercase tracking-wide text-[#E14822] dark:text-[#FF7852]">
                  06 / Direct Partner RFQ &amp; Units
                </p>
                <h2
                  id="home-contact-heading"
                  className="mt-1 font-display font-bold uppercase text-[#1C2329] dark:text-[#F1F5F8]"
                  style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.05 }}
                >
                  Request a Quote Directly from Our Partners
                </h2>
                <p className="mt-2 text-base text-[#46515C] dark:text-[#B4BEC8]">
                  Operating across {NTI_FACILITIES.length} facilities in Maraimalai Nagar and
                  Thirumullaivoyal, Chennai. GSTIN: {NTI_COMPANY.gstin}.
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  {NTI_PARTNERS.map((p) => (
                    <a
                      key={p.name}
                      href={p.phoneHref}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-[#C9CFD4] bg-[#EEF0F2] px-4 py-2 text-sm font-semibold text-[#1C2329] tabular-nums transition-colors duration-150 hover:border-[#E14822] hover:text-[#E14822] dark:border-[#2C3845] dark:bg-[#0F1419] dark:text-[#F1F5F8]"
                    >
                      <Phone className="h-4 w-4 text-[#E14822]" strokeWidth={2} aria-hidden="true" />
                      <span>
                        {p.name}: {p.phone}
                      </span>
                    </a>
                  ))}
                  <a
                    href={`mailto:${NTI_COMPANY.generalEmail}?subject=RFQ%20Enquiry%20-%20New%20Tech%20Industries`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-[#C9CFD4] bg-[#EEF0F2] px-4 py-2 text-sm font-semibold text-[#1C2329] transition-colors duration-150 hover:border-[#E14822] hover:text-[#E14822] dark:border-[#2C3845] dark:bg-[#0F1419] dark:text-[#F1F5F8]"
                  >
                    <Mail className="h-4 w-4 text-[#E14822]" strokeWidth={2} aria-hidden="true" />
                    <span>{NTI_COMPANY.generalEmail}</span>
                  </a>
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-[#C9CFD4] pt-6 dark:border-[#2C3845] lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <p className="flex items-start gap-2 text-sm text-[#46515C] dark:text-[#B4BEC8]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E14822]" strokeWidth={2} aria-hidden="true" />
                  <span>
                    {NTI_FACILITIES[0].unitName}: {NTI_FACILITIES[0].fullAddress}
                  </span>
                </p>

                <Link
                  to="/contact"
                  className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[2px] bg-[#E14822] px-5 py-3 text-base font-semibold uppercase tracking-wide text-white transition-colors duration-150 hover:bg-[#C83A17]"
                >
                  <span>Click here for more details — Contact &amp; Maps</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};
