import React from 'react';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { NTI_COMPANY, NTI_FACILITIES, NTI_PARTNERS } from '../data/ntiData';
import { Reveal } from '../lib/reveal';

export const FacilitiesLocations: React.FC = () => {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-white py-12 transition-colors duration-200 dark:bg-[#0F1419] sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#C9CFD4] pb-6 dark:border-[#2C3845] md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-[#E14822] dark:text-[#FF7852]">
              Request a Quote &amp; Plant Locations
            </p>
            <h2
              id="contact-heading"
              className="mt-1 font-display font-bold uppercase text-[#1C2329] dark:text-[#F1F5F8]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.05 }}
            >
              Contact Partners &amp; Manufacturing Units
            </h2>
          </div>

          <div className="border border-[#C9CFD4] bg-[#EEF0F2] px-4 py-2 text-sm font-semibold text-[#1C2329] dark:border-[#2C3845] dark:bg-[#161D24] dark:text-[#F1F5F8]">
            GSTIN: {NTI_COMPANY.gstin}
          </div>
        </div>

        {/* Managing Partners & Direct RFQ Email */}
        <Reveal>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {NTI_PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="flex flex-col justify-between rounded-[2px] border border-[#C9CFD4] bg-[#EEF0F2] p-6 dark:border-[#2C3845] dark:bg-[#161D24]"
              >
                <div>
                  <p className="text-sm font-semibold uppercase text-[#E14822] dark:text-[#FF7852]">
                    {partner.role}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold uppercase text-[#1C2329] dark:text-[#F1F5F8]">
                    {partner.name}
                  </h3>
                </div>

                <div className="mt-5 space-y-2.5 border-t border-[#C9CFD4] pt-4 dark:border-[#2C3845]">
                  <a
                    href={partner.phoneHref}
                    className="flex min-h-[44px] items-center gap-2.5 rounded-[2px] border border-[#C9CFD4] bg-white px-3.5 py-2 text-base font-semibold text-[#1C2329] tabular-nums transition-colors duration-150 hover:border-[#E14822] hover:text-[#E14822] dark:border-[#2C3845] dark:bg-[#1A232C] dark:text-[#F1F5F8] dark:hover:text-[#FF7852]"
                  >
                    <Phone className="h-4 w-4 text-[#E14822]" strokeWidth={2} aria-hidden="true" />
                    <span>{partner.phone}</span>
                  </a>
                  <a
                    href={`mailto:${partner.email}?subject=Machining%20Enquiry%20-%20New%20Tech%20Industries`}
                    className="flex min-h-[44px] items-center gap-2.5 rounded-[2px] border border-[#C9CFD4] bg-white px-3.5 py-2 text-sm font-medium text-[#1C2329] break-all transition-colors duration-150 hover:border-[#E14822] hover:text-[#E14822] dark:border-[#2C3845] dark:bg-[#1A232C] dark:text-[#F1F5F8] dark:hover:text-[#FF7852]"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-[#46515C] dark:text-[#B4BEC8]"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>{partner.email}</span>
                  </a>
                </div>
              </div>
            ))}

            <div className="flex flex-col justify-between rounded-[2px] border border-[#16202A] bg-[#16202A] p-6 text-white dark:border-[#2C3845] dark:bg-[#0B0F14]">
              <div>
                <p className="text-sm font-semibold uppercase text-[#E14822]">Direct Quote Desk</p>
                <h3 className="mt-1 font-display text-2xl font-bold uppercase text-white">
                  Send Component Drawings
                </h3>
                <p className="mt-2 text-base leading-relaxed text-[#D6DCE2]">
                  Email your CAD files or technical drawings directly with metal grade and batch
                  volume for quotation.
                </p>
              </div>

              <div className="mt-5 space-y-2.5 border-t border-[#2B3744] pt-4">
                <a
                  href={`mailto:${NTI_COMPANY.generalEmail}?subject=RFQ%20Enquiry%20-%20New%20Tech%20Industries`}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[2px] bg-[#E14822] px-4 py-2.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors duration-150 hover:bg-[#C83A17]"
                >
                  <Mail className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  <span>Email {NTI_COMPANY.generalEmail}</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 3 Facilities Cards */}
        <Reveal delayMs={60}>
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {NTI_FACILITIES.map((unit, idx) => (
              <article
                key={unit.id}
                className="flex flex-col justify-between rounded-[2px] border border-[#C9CFD4] bg-white p-6 dark:border-[#2C3845] dark:bg-[#1A232C]"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#C9CFD4] pb-3 dark:border-[#2C3845]">
                    <span className="text-sm font-bold uppercase text-[#E14822] dark:text-[#FF7852]">
                      Unit 0{idx + 1}
                    </span>
                    <span className="text-sm font-semibold text-[#46515C] dark:text-[#B4BEC8]">
                      {unit.surveyOrPlot}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold uppercase text-[#1C2329] dark:text-[#F1F5F8]">
                    {unit.unitName}
                  </h3>
                  <p className="mt-1 text-sm text-[#46515C] dark:text-[#B4BEC8]">{unit.role}</p>

                  <address className="mt-4 flex items-start gap-2.5 border-t border-[#C9CFD4] pt-4 not-italic text-base leading-relaxed text-[#1C2329] dark:border-[#2C3845] dark:text-[#F1F5F8]">
                    <MapPin
                      className="mt-1 h-4 w-4 shrink-0 text-[#E14822]"
                      strokeWidth={2}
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

                <div className="mt-5 pt-2">
                  <a
                    href={unit.mapsQuery}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-[#1C2329] bg-white px-4 py-2 text-sm font-semibold uppercase text-[#1C2329] transition-colors duration-150 hover:bg-[#16202A] hover:text-white dark:border-[#2C3845] dark:bg-[#161D24] dark:text-[#F1F5F8] dark:hover:border-[#E14822] dark:hover:bg-[#E14822]"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Reveal>

        {/* Complete Facility Overview Card */}
        <Reveal delayMs={90}>
          <figure className="mt-8 overflow-hidden rounded-[2px] border border-[#C9CFD4] bg-[#EEF0F2] dark:border-[#2C3845] dark:bg-[#161D24]">
            <div className="grid grid-cols-1 items-center lg:grid-cols-12">
              <div className="lg:col-span-8">
                <img
                  src="/media/facility-unit1-1280w.webp"
                  srcSet="/media/facility-unit1-640w.webp 640w, /media/facility-unit1-1280w.webp 1280w"
                  sizes="(min-width: 1024px) 800px, 94vw"
                  width={1280}
                  height={876}
                  loading="lazy"
                  decoding="async"
                  alt="Complete exterior view of New Tech Industries Unit-I facility in Maraimalai Nagar, Chennai"
                  className="block h-auto w-full object-contain"
                />
              </div>
              <figcaption className="space-y-3 p-6 lg:col-span-4">
                <p className="text-sm font-bold uppercase text-[#E14822] dark:text-[#FF7852]">
                  Unit-I Headquarters • Established {NTI_COMPANY.established}
                </p>
                <h3 className="font-display text-2xl font-bold uppercase text-[#1C2329] dark:text-[#F1F5F8]">
                  {NTI_COMPANY.name} ({NTI_COMPANY.shortName})
                </h3>
                <p className="text-base text-[#46515C] dark:text-[#B4BEC8]">
                  {NTI_COMPANY.coreOfferings}
                </p>
                <dl className="space-y-2 border-t border-[#C9CFD4] pt-3 text-sm dark:border-[#2C3845]">
                  <div className="flex justify-between gap-2">
                    <dt className="font-semibold text-[#46515C] dark:text-[#B4BEC8]">
                      BUILT-UP AREA
                    </dt>
                    <dd className="font-semibold text-[#1C2329] dark:text-[#F1F5F8]">
                      15,000 Sq. Ft.
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="font-semibold text-[#46515C] dark:text-[#B4BEC8]">
                      POWER BACKUP
                    </dt>
                    <dd className="font-semibold text-[#1C2329] dark:text-[#F1F5F8]">
                      26 KVA Solar + 82.5 KVA DG
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="font-semibold text-[#46515C] dark:text-[#B4BEC8]">GSTIN</dt>
                    <dd className="font-semibold text-[#E14822] dark:text-[#FF7852]">
                      {NTI_COMPANY.gstin}
                    </dd>
                  </div>
                </dl>
              </figcaption>
            </div>
          </figure>
        </Reveal>
      </div>
    </section>
  );
};

