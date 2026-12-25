import React from 'react';
import { ArrowRight } from 'lucide-react';
import { NTI_COMPANY } from '../data/ntiData';
import { Link } from '../lib/router';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="border-b border-[#C9CFD4] bg-white py-10 transition-colors duration-200 dark:border-[#2C3845] dark:bg-[#0F1419] sm:py-14 lg:py-16"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Column: Direct Engineering Positioning & Primary CTAs */}
        <div className="lg:col-span-6">
          <div className="border-l-4 border-[#E14822] pl-3.5">
            <p className="text-sm font-semibold uppercase tracking-wide text-[#46515C] dark:text-[#B4BEC8]">
              {NTI_COMPANY.certifications.join(' • ')} • Established {NTI_COMPANY.established}
            </p>
          </div>

          <h1
            id="hero-heading"
            className="mt-4 font-display font-bold uppercase text-[#1C2329] dark:text-[#F1F5F8]"
            style={{ fontSize: 'clamp(2.35rem, 4.8vw, 3.85rem)', lineHeight: 1.03 }}
          >
            Precision machined parts for global OEMs
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#46515C] dark:text-[#B4BEC8] sm:text-lg">
            {NTI_COMPANY.coreOfferings}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              to="/contact"
              className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[2px] bg-[#E14822] px-6 py-3 text-base font-semibold uppercase tracking-wide text-white transition-colors duration-150 hover:bg-[#C83A17]"
            >
              <span>Get a Quote</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                strokeWidth={2}
                aria-hidden="true"
              />
            </Link>

            <Link
              to="/machinery"
              className="inline-flex min-h-[48px] items-center justify-center rounded-[2px] border border-[#1C2329] bg-white px-6 py-3 text-base font-semibold uppercase tracking-wide text-[#1C2329] transition-colors duration-150 hover:bg-[#EEF0F2] dark:border-[#B4BEC8] dark:bg-[#1A232C] dark:text-[#F1F5F8] dark:hover:bg-[#23303D]"
            >
              View Machinery
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[#C9CFD4] pt-5 dark:border-[#2C3845] sm:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase text-[#46515C] dark:text-[#B4BEC8]">
                Production Hubs
              </p>
              <p className="mt-0.5 text-base font-medium text-[#1C2329] dark:text-[#F1F5F8]">
                Maraimalai Nagar (Units I &amp; II) &amp; Chennai
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase text-[#46515C] dark:text-[#B4BEC8]">
                Core Sectors
              </p>
              <p className="mt-0.5 text-base font-medium text-[#1C2329] dark:text-[#F1F5F8]">
                Automotive, EV, Petrochemical &amp; Telecom
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Real Plant Photograph + Machined Datum Scan Indicator */}
        <div className="lg:col-span-6">
          <figure className="group border border-[#C9CFD4] bg-[#EEF0F2] p-2 dark:border-[#2C3845] dark:bg-[#161D24]">
            <div className="overflow-hidden">
              <img
                src="/media/facility-unit1-1280w.webp"
                srcSet="/media/facility-unit1-640w.webp 640w, /media/facility-unit1-1280w.webp 1280w"
                sizes="(min-width: 1024px) 580px, 94vw"
                width={1280}
                height={876}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                alt="New Tech Industries Unit-I manufacturing plant exterior in Maraimalai Nagar, Chennai"
                className="block h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.015]"
              />
            </div>
            <div className="relative h-1 w-full overflow-hidden bg-[#2B3744]" aria-hidden="true">
              <div className="datum-scan-bar h-full w-1/3 bg-[#E14822]" />
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-2 bg-[#16202A] px-4 py-2.5 text-sm text-white dark:bg-[#0B0F14]">
              <span className="font-medium">
                Unit-I Plant &amp; Works — Survey No. 157/3, Maraimalai Nagar
              </span>
              <span className="text-sm text-[#D6DCE2]">15,000 Sq. Ft. Total Area</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};
