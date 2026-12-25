import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { NTI_COMPANY, NTI_FACILITIES, NTI_PARTNERS } from '../data/ntiData';
import { Link } from '../lib/router';
import { type RoutePath } from '../lib/routes';
import { NtiLogoMark } from './Navbar';

const COPYRIGHT_YEAR = new Date().getFullYear();

const FOOTER_LINKS: Array<{ label: string; to: RoutePath }> = [
  { label: 'Home', to: '/' },
  { label: 'Capabilities', to: '/capabilities' },
  { label: 'Machinery', to: '/machinery' },
  { label: 'Quality Lab', to: '/quality' },
  { label: 'Products', to: '/products' },
  { label: 'Order Process', to: '/process' },
  { label: 'Contact', to: '/contact' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="border-t-4 border-[#E14822] bg-[#16202A] text-white dark:bg-[#0B0F14] safe-bottom">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[#2B3744] pb-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Company Summary */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <NtiLogoMark className="h-9 w-14 shrink-0" />
              <div>
                <p className="font-display text-2xl font-bold uppercase tracking-tight text-white">
                  {NTI_COMPANY.name} ({NTI_COMPANY.shortName})
                </p>
                <p className="text-sm text-[#D6DCE2]">
                  {NTI_COMPANY.certifications.join(' • ')} • Established {NTI_COMPANY.established}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-md text-base leading-relaxed text-[#D6DCE2]">
              {NTI_COMPANY.coreOfferings}
            </p>

            <p className="mt-4 inline-block border border-[#2B3744] bg-[#1C2834] px-3 py-1.5 text-sm font-medium text-white">
              GSTIN: {NTI_COMPANY.gstin}
            </p>
          </div>

          {/* Quick Page Navigation */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-lg font-bold uppercase tracking-wider text-white">
              Factory Pages
            </h2>
            <ul className="mt-3 space-y-1">
              {FOOTER_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center text-base text-[#D6DCE2] transition-colors duration-150 hover:text-[#E14822]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact & Facilities Summary */}
          <div className="lg:col-span-4">
            <h2 className="font-display text-lg font-bold uppercase tracking-wider text-white">
              Direct Contact &amp; Plants
            </h2>
            <div className="mt-3 space-y-2.5 text-base text-[#D6DCE2]">
              {NTI_PARTNERS.map((p) => (
                <div key={p.name}>
                  <a
                    href={p.phoneHref}
                    className="inline-flex min-h-[44px] items-center gap-2 font-medium text-white transition-colors duration-150 hover:text-[#E14822]"
                  >
                    <Phone className="h-4 w-4 text-[#E14822]" strokeWidth={2} aria-hidden="true" />
                    <span>
                      {p.name}: <span className="tabular-nums">{p.phone}</span>
                    </span>
                  </a>
                </div>
              ))}
              <div>
                <a
                  href={`mailto:${NTI_COMPANY.generalEmail}`}
                  className="inline-flex min-h-[44px] items-center gap-2 text-[#D6DCE2] transition-colors duration-150 hover:text-[#E14822]"
                >
                  <Mail className="h-4 w-4 text-[#E14822]" strokeWidth={2} aria-hidden="true" />
                  <span>{NTI_COMPANY.generalEmail}</span>
                </a>
              </div>
              <p className="flex items-start gap-2 pt-1 text-sm leading-relaxed text-[#D6DCE2]">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#E14822]" strokeWidth={2} aria-hidden="true" />
                <span>
                  {NTI_FACILITIES[0].unitName}: {NTI_FACILITIES[0].fullAddress}
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-6 text-sm text-[#D6DCE2] sm:flex-row sm:items-center">
          <p>© {COPYRIGHT_YEAR} New Tech Industries (NTI). All rights reserved.</p>
          <p>Maraimalai Nagar (Units I &amp; II) &amp; Thirumullaivoyal, Chennai — Tamil Nadu, India.</p>
        </div>
      </div>
    </footer>
  );
};
