import React, { useEffect, useRef } from 'react';
import { animate, createScope, onScroll, stagger } from 'animejs';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { NTI_COMPANY, NTI_FACILITIES, NTI_PARTNERS } from '../data/ntiData';

export const FacilitiesLocations: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const scope = createScope({
      root,
      mediaQueries: { reduced: '(prefers-reduced-motion: reduce)' },
    }).add((self) => {
      if (self?.matches?.reduced) return;

      animate('.facility-card-reveal', {
        opacity: [0, 1],
        y: [22, 0],
        duration: 650,
        delay: stagger(90),
        ease: 'out(4)',
        autoplay: onScroll({
          target: '#facilities-grid',
          enter: 'bottom 88%',
          sync: 'play',
        }),
      });
    });

    return () => scope.revert();
  }, []);

  return (
    <section
      id="facilities"
      ref={sectionRef}
      aria-labelledby="facilities-heading"
      className="border-t border-white/[0.08] bg-[#080A0E] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.2em] text-[#9CA3AF]">
              15,000 Sq. Ft. Footprint • Partner Contacts
            </span>
            <h2
              id="facilities-heading"
              className="mt-4 font-[var(--font-display)] text-4xl font-semibold tracking-[-0.025em] leading-[1.02] text-white sm:text-5xl"
            >
              Facilities &amp; Leadership Contact
            </h2>
          </div>

          <div className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-[var(--font-mono)] text-xs text-[#D1D5DB]">
            GSTIN: <span className="text-white">{NTI_COMPANY.gstin}</span>
          </div>
        </div>

        {/* Managing Partners Direct Contact Strip */}
        <div
          id="company-contact"
          className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {NTI_PARTNERS.map((partner) => (
            <div
              key={partner.name}
              className="rounded-[1.75rem] border border-white/[0.08] bg-white/[0.02] p-1.5"
            >
              <div className="flex h-full flex-col justify-between rounded-[calc(1.75rem-0.375rem)] bg-[#0C0F14] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <div>
                  <span className="font-[var(--font-mono)] text-[10px] tracking-[0.18em] text-[#E14822]">
                    {partner.role.toUpperCase()}
                  </span>
                  <h3 className="mt-1.5 font-[var(--font-display)] text-xl font-semibold text-white">
                    {partner.name}
                  </h3>
                </div>

                <div className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
                  <a
                    href={partner.phoneHref}
                    className="flex items-center gap-2.5 text-sm font-medium text-[#D1D5DB] transition-colors hover:text-white"
                  >
                    <Phone className="h-4 w-4 text-[#E14822]" strokeWidth={1.5} aria-hidden="true" />
                    <span className="tabular-nums">{partner.phone}</span>
                  </a>
                  <a
                    href={`mailto:${partner.email}`}
                    className="flex items-center gap-2.5 text-xs text-[#9CA3AF] transition-colors hover:text-white"
                  >
                    <Mail className="h-4 w-4 text-[#9CA3AF]" strokeWidth={1.5} aria-hidden="true" />
                    <span>{partner.email}</span>
                  </a>
                </div>
              </div>
            </div>
          ))}

          <div className="rounded-[1.75rem] border border-white/[0.08] bg-white/[0.02] p-1.5">
            <div className="flex h-full flex-col justify-between rounded-[calc(1.75rem-0.375rem)] bg-[#0C0F14] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              <div>
                <span className="font-[var(--font-mono)] text-[10px] tracking-[0.18em] text-[#9CA3AF]">
                  CORPORATE DESK
                </span>
                <h3 className="mt-1.5 font-[var(--font-display)] text-xl font-semibold text-white">
                  General Inquiries
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#9CA3AF]">
                  Maraimalai Nagar Units I &amp; II and Thirumullaivoyal Fabrication Division.
                </p>
              </div>
              <div className="mt-4 border-t border-white/[0.06] pt-4">
                <a
                  href={`mailto:${NTI_COMPANY.generalEmail}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-[#E14822]"
                >
                  <Mail className="h-4 w-4 text-[#E14822]" strokeWidth={1.5} aria-hidden="true" />
                  <span>{NTI_COMPANY.generalEmail}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Unit Address Cards */}
        <div id="facilities-grid" className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {NTI_FACILITIES.map((unit, idx) => (
            <article
              key={unit.id}
              className="facility-card-reveal rounded-[2rem] border border-white/[0.08] bg-white/[0.02] p-1.5"
            >
              <div className="flex h-full flex-col justify-between rounded-[calc(2rem-0.375rem)] bg-[#0C0F14] p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-[var(--font-mono)] text-[11px] font-medium text-[#E14822]">
                      UNIT 0{idx + 1}
                    </span>
                    <span className="font-[var(--font-mono)] text-[11px] text-[#9CA3AF]">
                      {unit.surveyOrPlot}
                    </span>
                  </div>

                  <h3 className="mt-4 font-[var(--font-display)] text-xl font-semibold text-white">
                    {unit.unitName}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#9CA3AF]">{unit.role}</p>

                  <address className="mt-5 flex items-start gap-2.5 border-t border-white/[0.06] pt-5 not-italic text-sm leading-relaxed text-[#D1D5DB]">
                    <MapPin
                      className="mt-1 h-4 w-4 shrink-0 text-[#E14822]"
                      strokeWidth={1.4}
                      aria-hidden="true"
                    />
                    <span>
                      {unit.addressLines.map((line, lineIdx) => (
                        <React.Fragment key={lineIdx}>
                          {line}
                          {lineIdx < unit.addressLines.length - 1 && <br />}
                        </React.Fragment>
                      ))}
                    </span>
                  </address>
                </div>

                <div className="mt-6 pt-2">
                  <a
                    href={unit.mapsQuery}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[42px] items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pl-4 pr-2 text-xs font-medium text-white transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-white/25"
                  >
                    <span>Open in Google Maps</span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Complete Uncropped Company Headquarters Image at Bottom */}
        <div className="mt-12 rounded-[2rem] border border-white/[0.08] bg-white/[0.02] p-1.5">
          <div className="grid grid-cols-1 overflow-hidden rounded-[calc(2rem-0.375rem)] bg-[#0C0F14] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <img
                src="/facility-unit1.jpg"
                alt="Complete view of New Tech Industries Unit-I manufacturing facility in Maraimalai Nagar, Chennai"
                loading="lazy"
                className="block h-auto w-full object-contain"
              />
            </div>
            <div className="flex flex-col justify-between gap-5 p-6 sm:p-8 lg:col-span-4">
              <div>
                <p className="font-[var(--font-mono)] text-[10px] tracking-[0.18em] text-[#E14822]">
                  UNIT-I HEADQUARTERS • EST. 2001
                </p>
                <h3 className="mt-2 font-[var(--font-display)] text-2xl font-semibold tracking-tight text-white">
                  New Tech Industries (NTI)
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9CA3AF]">
                  {NTI_COMPANY.coreOfferings}
                </p>
              </div>

              <dl className="space-y-2.5 border-t border-white/[0.07] pt-4 text-xs">
                <div className="flex justify-between gap-2">
                  <dt className="font-[var(--font-mono)] text-[#9CA3AF]">BUILDUP AREA</dt>
                  <dd className="font-mono font-medium text-white">15,000 Sq. Ft.</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="font-[var(--font-mono)] text-[#9CA3AF]">POWER BACKUP</dt>
                  <dd className="font-mono font-medium text-white">26 KVA Solar + 82.5 KVA DG</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="font-[var(--font-mono)] text-[#9CA3AF]">SYSTEMS</dt>
                  <dd className="font-mono font-medium text-white">IATF 16949:2016 • ISO 9001:2015</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="font-[var(--font-mono)] text-[#9CA3AF]">GSTIN</dt>
                  <dd className="font-mono font-medium text-[#E14822]">{NTI_COMPANY.gstin}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
