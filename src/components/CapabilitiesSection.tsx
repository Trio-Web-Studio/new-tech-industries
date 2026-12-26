import React from 'react';
import { NTI_MATERIALS, NTI_SURFACE_FINISHES } from '../data/ntiData';

interface CapabilityCard {
  id: string;
  title: string;
  subtitle: string;
  imgBase: string;
  imgW: number;
  imgH: number;
  imgAlt: string;
}

const CAPABILITY_CARDS: CapabilityCard[] = [
  {
    id: 'cnc-vmc',
    title: 'CNC / VMC Precision Machined Parts',
    subtitle: '10 CNC Turning Centres & 10 Vertical Machining Centres',
    imgBase: '/media/cap-cnc-turning',
    imgW: 800,
    imgH: 600,
    imgAlt: 'Galaxy CNC Turning Centre from NTI Machinery List',
  },
  {
    id: 'vmc-4th',
    title: '4th-Axis & Twin Spindle VMC',
    subtitle: 'STM VL850 & Cosmos CVM1160 (4th Axis) + BFW Omega Duo Twin Spindle VMC',
    imgBase: '/media/cap-vmc',
    imgW: 800,
    imgH: 600,
    imgAlt: 'Hurco Vertical Machining Centre from NTI Machinery List',
  },
  {
    id: 'automotive',
    title: 'Automotive Components',
    subtitle: 'Spline Shaft machining sample',
    imgBase: '/media/part-spline-shaft',
    imgW: 800,
    imgH: 800,
    imgAlt: 'Spline Shaft machining sample by New Tech Industries',
  },
  {
    id: 'spm',
    title: 'SPM',
    subtitle: 'Special Purpose Machines',
    imgBase: '/media/cap-spm',
    imgW: 800,
    imgH: 600,
    imgAlt: 'Conventional Lathe from NTI machinery list',
  },
  {
    id: 'jigs-fixtures',
    title: 'Jigs & Fixtures',
    subtitle: 'Jigs & Fixtures manufacturing',
    imgBase: '/media/cap-jigs',
    imgW: 800,
    imgH: 600,
    imgAlt: 'TIG/ARC welding machine from NTI machinery list',
  },
];

export const CapabilitiesSection: React.FC = () => {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="border-b border-[#C9CFD4] bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#C9CFD4] pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-[#E14822]">
              Introduction &amp; Material Handling
            </p>
            <h2
              id="capabilities-heading"
              className="mt-1 font-display font-bold uppercase text-[#1C2329]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.05 }}
            >
              Manufacturing Scope, Materials &amp; Finishing
            </h2>
          </div>
          <p className="max-w-md text-base text-[#46515C]">
            Manufacturers of CNC/VMC Precision machined parts, Automotive components, SPM, Jigs &amp;
            Fixtures.
          </p>
        </div>

        {/* Core Product Categories */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CAPABILITY_CARDS.map((cap) => (
            <article
              key={cap.id}
              className="flex flex-col justify-between rounded-[2px] border border-[#C9CFD4] bg-white"
            >
              <div>
                <div className="border-b border-[#C9CFD4] bg-[#EEF0F2]">
                  <img
                    src={`${cap.imgBase}-800w.webp`}
                    srcSet={`${cap.imgBase}-480w.webp 480w, ${cap.imgBase}-800w.webp 800w`}
                    sizes="(min-width: 1024px) 380px, (min-width: 768px) 45vw, 94vw"
                    width={cap.imgW}
                    height={cap.imgH}
                    loading="lazy"
                    decoding="async"
                    alt={cap.imgAlt}
                    className="h-56 w-full bg-white object-contain p-2"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-2xl font-bold uppercase text-[#1C2329]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-[#46515C]">{cap.subtitle}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Materials Handled & Outsourced Surface Finishing (Page 24 Exact Lists) */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-[2px] border border-[#C9CFD4] bg-[#EEF0F2] p-6">
            <div className="border-b border-[#C9CFD4] pb-3">
              <p className="text-sm font-semibold uppercase text-[#E14822]">Raw Materials</p>
              <h3 className="mt-0.5 font-display text-2xl font-bold uppercase text-[#1C2329]">
                Materials Handled ({NTI_MATERIALS.length})
              </h3>
            </div>
            <ul className="mt-4 divide-y divide-[#C9CFD4]">
              {NTI_MATERIALS.map((mat, i) => (
                <li key={mat} className="py-3 text-base font-semibold text-[#1C2329] first:pt-0 last:pb-0">
                  0{i + 1}. {mat}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[2px] border border-[#C9CFD4] bg-[#EEF0F2] p-6">
            <div className="border-b border-[#C9CFD4] pb-3">
              <p className="text-sm font-semibold uppercase text-[#E14822]">
                Outsourced End-to-End
              </p>
              <h3 className="mt-0.5 font-display text-2xl font-bold uppercase text-[#1C2329]">
                Surface Finishing Process Handled ({NTI_SURFACE_FINISHES.length})
              </h3>
            </div>
            <ul className="mt-4 divide-y divide-[#C9CFD4]">
              {NTI_SURFACE_FINISHES.map((fin, i) => (
                <li key={fin} className="py-3 text-base font-semibold text-[#1C2329] first:pt-0 last:pb-0">
                  0{i + 1}. {fin}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
