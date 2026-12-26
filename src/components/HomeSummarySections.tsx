import React from 'react';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import {
  NTI_COMPANY,
  NTI_CUSTOMERS,
  NTI_FACILITIES,
  NTI_INSTRUMENTS,
  NTI_MACHINED_SAMPLES,
  NTI_MATERIALS,
  NTI_PARTNERS,
  NTI_SURFACE_FINISHES,
} from '../data/ntiData';
import { Link } from '../lib/router';

const FEATURED_HOME_SAMPLES = [
  NTI_MACHINED_SAMPLES[0],
  NTI_MACHINED_SAMPLES[11],
  NTI_MACHINED_SAMPLES[9],
  NTI_MACHINED_SAMPLES[6],
];

export const HomeSummarySections: React.FC = () => {
  const cncSummaryCount = 10;
  const vmcSummaryCount = 10;
  const expansionSummaryCount = 8;

  return (
    <>
      {/* 1. CAPABILITIES SUMMARY -> /capabilities */}
      <section
        aria-labelledby="home-capabilities-heading"
        className="border-b border-[#C9CFD4] bg-white py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold uppercase tracking-wide text-[#E14822]">
                Introduction &amp; Capabilities
              </p>
              <h2
                id="home-capabilities-heading"
                className="mt-1 font-display font-bold uppercase text-[#1C2329]"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.05 }}
              >
                CNC/VMC Parts, Automotive Components, SPM &amp; Jigs
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#46515C]">
                {NTI_COMPANY.coreOfferings} Brochure materials handled: {NTI_MATERIALS.join(', ')}{' '}
                with {NTI_SURFACE_FINISHES.length} outsourced surface finishing processes.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {NTI_MATERIALS.map((mat) => (
                  <span
                    key={mat}
                    className="rounded-[2px] border border-[#C9CFD4] bg-[#EEF0F2] px-3 py-1 text-sm font-medium text-[#1C2329]"
                  >
                    {mat}
                  </span>
                ))}
              </div>

              <div className="mt-6">
                <Link
                  to="/capabilities"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-[2px] bg-[#E14822] px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors duration-150 hover:bg-[#C83A17]"
                >
                  <span>Click here for more details — Capabilities</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-6">
              <figure className="border border-[#C9CFD4] bg-[#EEF0F2] p-2">
                <img
                  src="/media/cap-cnc-turning-800w.webp"
                  srcSet="/media/cap-cnc-turning-480w.webp 480w, /media/cap-cnc-turning-800w.webp 800w"
                  sizes="(min-width: 1024px) 270px, 44vw"
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  alt="Galaxy CNC Turning Centre shown in NTI Machinery List"
                  className="block h-auto w-full bg-white object-cover"
                />
                <figcaption className="mt-2 text-sm font-semibold text-[#1C2329]">
                  CNC Turning Centres ({cncSummaryCount} Nos.)
                </figcaption>
              </figure>
              <figure className="border border-[#C9CFD4] bg-[#EEF0F2] p-2">
                <img
                  src="/media/cap-vmc-800w.webp"
                  srcSet="/media/cap-vmc-480w.webp 480w, /media/cap-vmc-800w.webp 800w"
                  sizes="(min-width: 1024px) 270px, 44vw"
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  alt="Hurco Vertical Machining Centre shown in NTI Machinery List"
                  className="block h-auto w-full bg-white object-cover"
                />
                <figcaption className="mt-2 text-sm font-semibold text-[#1C2329]">
                  Vertical Machining Centres ({vmcSummaryCount} Nos.)
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MACHINERY SUMMARY -> /machinery */}
      <section
        aria-labelledby="home-machinery-heading"
        className="border-b border-[#C9CFD4] bg-[#EEF0F2] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#C9CFD4] pb-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-[#E14822]">
                Machinery List &amp; Business Expansion Plan
              </p>
              <h2
                id="home-machinery-heading"
                className="mt-1 font-display font-bold uppercase text-[#1C2329]"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.05 }}
              >
                Production Machinery Overview
              </h2>
              <p className="mt-2 max-w-2xl text-base text-[#46515C]">
                10 CNC Turning Centres (capacity 250, 200, 165 &amp; 135mm), 10 Vertical Machining
                Centres (including 4th axis and Twin Spindle VMC), conventional machines, and 2026
                expansion entries.
              </p>
            </div>

            <Link
              to="/machinery"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[2px] border border-[#1C2329] bg-white px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-[#1C2329] transition-colors duration-150 hover:bg-[#16202A] hover:text-white"
            >
              <span>Click here for more details — Machinery List</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'CNC Turning Centers', value: '10 Nos.', spec: '250, 200, 165 & 135mm' },
              {
                label: 'Vertical Machining Centre',
                value: '10 Nos.',
                spec: '4th Axis & Twin Spindle VMC',
              },
              {
                label: 'Conventional Machines',
                value: '9 Types',
                spec: 'Drilling, Presses, Lathes, Saws, Vibro, TIG/ARC',
              },
              {
                label: 'Business Expansion Plan',
                value: `${expansionSummaryCount} Nos.`,
                spec: "Expected End Aug'26 / End Sep'26",
              },
            ].map((stat) => (
              <div key={stat.label} className="rounded-[2px] border border-[#C9CFD4] bg-white p-5">
                <p className="text-sm font-semibold uppercase text-[#46515C]">{stat.label}</p>
                <p className="mt-1 font-display text-3xl font-bold text-[#1C2329] tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-[#46515C]">{stat.spec}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. QUALITY & METROLOGY SUMMARY -> /quality */}
      <section
        aria-labelledby="home-quality-heading"
        className="border-b border-[#C9CFD4] bg-white py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              <figure className="rounded-[2px] border border-[#C9CFD4] bg-[#EEF0F2] p-2">
                <img
                  src="/media/qc-cmm-800w.webp"
                  srcSet="/media/qc-cmm-480w.webp 480w, /media/qc-cmm-800w.webp 800w"
                  sizes="(min-width: 1024px) 220px, 44vw"
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  alt="CMM with 5 Axis Probe — Travel X-800mm, Y-1000mm, Z-600mm"
                  className="block h-auto w-full bg-white object-contain"
                />
                <figcaption className="mt-2 text-sm font-semibold text-[#1C2329]">
                  CMM-01 • CMM with 5 Axis Probe
                </figcaption>
              </figure>
              <figure className="rounded-[2px] border border-[#C9CFD4] bg-[#EEF0F2] p-2">
                <img
                  src="/media/qc-vmm-800w.webp"
                  srcSet="/media/qc-vmm-480w.webp 480w, /media/qc-vmm-800w.webp 800w"
                  sizes="(min-width: 1024px) 220px, 44vw"
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  alt="Vision Measurement Machine 3D-CNC"
                  className="block h-auto w-full bg-white object-contain"
                />
                <figcaption className="mt-2 text-sm font-semibold text-[#1C2329]">
                  VMM-01 • Vision Measurement Machine 3D-CNC
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-7">
              <p className="text-sm font-semibold uppercase tracking-wide text-[#E14822]">
                Quality Management System &amp; Instruments List
              </p>
              <h2
                id="home-quality-heading"
                className="mt-1 font-display font-bold uppercase text-[#1C2329]"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.05 }}
              >
                IATF 16949:2016 Quality &amp; {NTI_INSTRUMENTS.length} Listed Instruments
              </h2>
              <blockquote className="mt-4 border-l-4 border-[#E14822] bg-[#EEF0F2] px-4 py-3 text-base text-[#1C2329]">
                &ldquo;{NTI_COMPANY.qualityPolicy}&rdquo;
              </blockquote>
              <p className="mt-3 text-base text-[#46515C]">
                View CMM (CMM-01), VMM-CNC (VMM-01), quality control facilities, and all{' '}
                {NTI_INSTRUMENTS.length} entries from the brochure List of Instruments table.
              </p>
              <div className="mt-6">
                <Link
                  to="/quality"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-[2px] bg-[#E14822] px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors duration-150 hover:bg-[#C83A17]"
                >
                  <span>Click here for more details — Quality &amp; Instruments</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CUSTOMERS & MACHINING SAMPLES SUMMARY -> /products */}
      <section
        aria-labelledby="home-products-heading"
        className="border-b border-[#C9CFD4] bg-[#EEF0F2] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#C9CFD4] pb-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-[#E14822]">
                Major Customers &amp; Machining Samples
              </p>
              <h2
                id="home-products-heading"
                className="mt-1 font-display font-bold uppercase text-[#1C2329]"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.05 }}
              >
                {NTI_CUSTOMERS.length} Customers &amp; {NTI_MACHINED_SAMPLES.length} Labeled
                Machining Samples
              </h2>
              <p className="mt-2 max-w-2xl text-base text-[#46515C]">
                View the Major Customers table (Automotive, EV Parts, Petrochemical &amp;
                Telecommunication) and captioned machining samples from the brochure.
              </p>
            </div>

            <Link
              to="/products"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[2px] border border-[#1C2329] bg-white px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-[#1C2329] transition-colors duration-150 hover:bg-[#16202A] hover:text-white"
            >
              <span>Click here for more details — Customers &amp; Samples</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {FEATURED_HOME_SAMPLES.map((sample) => (
              <Link
                key={sample.id}
                to="/products"
                className="group flex flex-col overflow-hidden rounded-[2px] border border-[#C9CFD4] bg-white transition-colors duration-150 hover:border-[#E14822]"
              >
                <div className="aspect-square w-full overflow-hidden border-b border-[#C9CFD4] bg-[#EEF0F2]">
                  <img
                    src={`/media/${sample.imgSlug}-800w.webp`}
                    srcSet={`/media/${sample.imgSlug}-480w.webp 480w, /media/${sample.imgSlug}-800w.webp 800w`}
                    sizes="(min-width: 1024px) 280px, 44vw"
                    width={800}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    alt={`${sample.name} machining sample`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <p className="text-sm font-semibold uppercase text-[#E14822]">
                    Machining Sample
                  </p>
                  <h3 className="mt-0.5 font-display text-xl font-bold uppercase text-[#1C2329]">
                    {sample.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CONTACT & SITE LOCATIONS SUMMARY -> /contact */}
      <section
        aria-labelledby="home-contact-heading"
        className="bg-white py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 rounded-[2px] border border-[#C9CFD4] bg-[#EEF0F2] p-6 lg:grid-cols-12 lg:items-center lg:p-8">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold uppercase tracking-wide text-[#E14822]">
                Managing Partners &amp; Site Locations
              </p>
              <h2
                id="home-contact-heading"
                className="mt-1 font-display font-bold uppercase text-[#1C2329]"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.05 }}
              >
                Contact Partners &amp; Unit Addresses
              </h2>
              <p className="mt-2 text-base text-[#46515C]">
                Maraimalai Nagar (Unit-I Office &amp; Works, Unit-II Works) and Fabrication Unit at
                SIDCO Women&apos;s Estate, Chennai. GSTIN: {NTI_COMPANY.gstin}.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                {NTI_PARTNERS.map((p) => (
                  <a
                    key={p.name}
                    href={p.phoneHref}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-[#C9CFD4] bg-white px-4 py-2 text-sm font-semibold text-[#1C2329] tabular-nums transition-colors duration-150 hover:border-[#E14822] hover:text-[#E14822]"
                  >
                    <Phone className="h-4 w-4 text-[#E14822]" strokeWidth={2} aria-hidden="true" />
                    <span>
                      {p.name}: {p.phone}
                    </span>
                  </a>
                ))}
                <a
                  href={`mailto:${NTI_COMPANY.generalEmail}?subject=Enquiry%20-%20New%20Tech%20Industries`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-[#C9CFD4] bg-white px-4 py-2 text-sm font-semibold text-[#1C2329] transition-colors duration-150 hover:border-[#E14822] hover:text-[#E14822]"
                >
                  <Mail className="h-4 w-4 text-[#E14822]" strokeWidth={2} aria-hidden="true" />
                  <span>{NTI_COMPANY.generalEmail}</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-[#C9CFD4] pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="flex items-start gap-2 text-sm text-[#46515C]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E14822]" strokeWidth={2} aria-hidden="true" />
                <span>
                  {NTI_FACILITIES[0].unitName}: {NTI_FACILITIES[0].fullAddress}
                </span>
              </p>

              <Link
                to="/contact"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[2px] bg-[#E14822] px-5 py-3 text-base font-semibold uppercase tracking-wide text-white transition-colors duration-150 hover:bg-[#C83A17]"
              >
                <span>Click here for more details — Contact &amp; Maps</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
