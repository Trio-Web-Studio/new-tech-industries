import React from 'react';
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { Link } from '../lib/router';
import { type RoutePath } from '../lib/routes';

interface PageBannerProps {
  breadcrumbLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  nextPage?: { label: string; to: RoutePath };
}

export const PageBanner: React.FC<PageBannerProps> = ({
  breadcrumbLabel,
  eyebrow,
  title,
  subtitle,
  nextPage,
}) => {
  return (
    <section className="border-b border-[#C9CFD4] bg-[#EEF0F2] py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center gap-1.5 text-sm">
          <Link
            to="/"
            className="inline-flex min-h-[44px] min-w-[44px] items-center font-semibold text-[#46515C] transition-colors duration-150 hover:text-[#E14822]"
          >
            Home
          </Link>
          <ChevronRight className="h-4 w-4 text-[#46515C]" aria-hidden="true" />
          <span className="font-semibold text-[#1C2329]">{breadcrumbLabel}</span>
        </nav>

        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <div className="border-l-4 border-[#E14822] pl-3">
              <p className="text-sm font-semibold uppercase tracking-wide text-[#E14822]">
                {eyebrow}
              </p>
            </div>
            <h1
              className="mt-2 font-display font-bold uppercase text-[#1C2329]"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.25rem)', lineHeight: 1.05 }}
            >
              {title}
            </h1>
            <p className="mt-2 max-w-3xl text-base text-[#46515C] sm:text-lg">{subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-[#C9CFD4] bg-white px-4 py-2 text-sm font-semibold uppercase tracking-wide text-[#1C2329] transition-colors duration-150 hover:bg-[#16202A] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            {nextPage && (
              <Link
                to={nextPage.to}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-[#E14822] px-4 py-2 text-sm font-semibold uppercase tracking-wide text-white transition-colors duration-150 hover:bg-[#C83A17]"
              >
                <span>Next: {nextPage.label}</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
