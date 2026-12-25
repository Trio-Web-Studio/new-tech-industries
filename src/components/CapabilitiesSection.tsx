import React from 'react';
import { NTI_MATERIALS, NTI_SURFACE_FINISHES } from '../data/ntiData';
import { Reveal } from '../lib/reveal';

interface CapabilityItem {
  id: string;
  title: string;
  specBadge: string;
  description: string;
  highlights: string;
  imgBase: string;
  imgW: number;
  imgH: number;
  imgAlt: string;
  todoNote?: string;
}

const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'cnc-turning',
    title: 'CNC Turning',
    specBadge: '10 Active Centers • Chuck Ø135–Ø250mm',
    description:
      'High-repeatability 2-axis chucking and shaft turning across Galaxy, Parisudh, Pride Torpedo, Jyoti DX60, and Gedee Weiler lathes.',
    highlights: 'Stepped drive shafts, pistons, cam rings, threaded fittings, and close batch work.',
    imgBase: '/media/cap-cnc-turning',
    imgW: 800,
    imgH: 600,
    imgAlt: 'Galaxy CNC Turning Center on New Tech Industries shop floor',
  },
  {
    id: 'vmc-machining',
    title: 'VMC & 4th-Axis Machining',
    specBadge: '10 Active VMCs • Stroke up to 1100×650×850mm',
    description:
      'Multi-face milling, indexing, and pocket profiling on Cosmos CVM1160, STM VL850, Hurco VM10, AMS, Kitamura, and BFW Omega Duo Twin-Spindle VMC.',
    highlights: '200mm & 250mm 4th-axis rotary tables plus twin-spindle 2× batch productivity.',
    imgBase: '/media/cap-vmc',
    imgW: 800,
    imgH: 600,
    imgAlt: 'Hurco VM10 Vertical Machining Center inside NTI workshop',
  },
  {
    id: 'ev-auto',
    title: 'EV & Automotive Parts',
    specBadge: 'IATF 16949:2016 Production Control',
    description:
      'OEM-supplied powertrain, steering, engine, and electric-vehicle sub-assemblies delivered to Tier-1 automotive and two-wheeler manufacturers.',
    highlights: 'Piston housings, spline shafts, cam rings, ball studs, and EV brackets.',
    imgBase: '/media/part-spline-shaft',
    imgW: 800,
    imgH: 800,
    imgAlt: 'Precision machined automotive and EV spline shaft sample by NTI',
  },
  {
    id: 'spm',
    title: 'Special Purpose Machines (SPM)',
    specBadge: 'Custom Fabrication & Toolroom Support',
    description:
      'Built-to-order special purpose machines supported by in-house conventional lathes (7 ft & 4.5 ft), 50-Ton mechanical press, and hydraulic press.',
    highlights: 'Dedicated batch-operation setups tailored for repeatable production lines.',
    imgBase: '/media/cap-spm',
    imgW: 800,
    imgH: 600,
    imgAlt: 'Conventional lathe equipment used for SPM and toolroom fabrication at NTI',
    // TODO: Replace cap-spm with a dedicated real SPM machine build photograph supplied by NTI
    todoNote: 'TODO: Replace photo with a dedicated NTI SPM build photo upon client supply.',
  },
  {
    id: 'jigs-fixtures',
    title: 'Jigs & Fixtures',
    specBadge: 'In-House Design, Machining & Welding',
    description:
      'Custom CNC/VMC workholding fixtures, checking gauges, and welded fabrication assemblies produced at our Maraimalai Nagar and Chennai Fabrication units.',
    highlights: 'Supported by TIG/ARC 200 welding, Laxon 200mm saws, drilling/tapping, and surface plates.',
    imgBase: '/media/cap-jigs',
    imgW: 800,
    imgH: 600,
    imgAlt: 'TIG/ARC 200 welding equipment supporting NTI jigs, fixtures, and fabrication work',
    // TODO: Replace cap-jigs with a dedicated Jigs & Fixtures shop-floor photograph supplied by NTI
    todoNote: 'TODO: Replace photo with a dedicated Jigs & Fixtures photo upon client supply.',
  },
];

export const CapabilitiesSection: React.FC = () => {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="border-b border-[#C9CFD4] bg-white py-12 transition-colors duration-200 dark:border-[#2C3845] dark:bg-[#0F1419] sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#C9CFD4] pb-6 dark:border-[#2C3845] md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-[#E14822] dark:text-[#FF7852]">
              Core Capabilities
            </p>
            <h2
              id="capabilities-heading"
              className="mt-1 font-display font-bold uppercase text-[#1C2329] dark:text-[#F1F5F8]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.05 }}
            >
              Machining, SPM &amp; Component Manufacturing
            </h2>
          </div>
          <p className="max-w-md text-base text-[#46515C] dark:text-[#B4BEC8]">
            Five integrated production disciplines spanning raw bar sizing, multi-axis CNC/VMC
            machining, and outsourced finishing.
          </p>
        </div>

        {/* 5 Capability Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((cap, idx) => (
            <Reveal key={cap.id} delayMs={idx * 45}>
              <article className="group flex h-full flex-col justify-between rounded-[2px] border border-[#C9CFD4] bg-white transition-colors duration-150 hover:border-[#E14822] dark:border-[#2C3845] dark:bg-[#1A232C]">
                <div>
                  <div className="overflow-hidden border-b border-[#C9CFD4] bg-[#EEF0F2] dark:border-[#2C3845] dark:bg-[#161D24]">
                    <img
                      src={`${cap.imgBase}-800w.webp`}
                      srcSet={`${cap.imgBase}-480w.webp 480w, ${cap.imgBase}-800w.webp 800w`}
                      sizes="(min-width: 1024px) 380px, (min-width: 768px) 45vw, 94vw"
                      width={cap.imgW}
                      height={cap.imgH}
                      loading="lazy"
                      decoding="async"
                      alt={cap.imgAlt}
                      className="h-56 w-full bg-white object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-sm font-semibold uppercase text-[#E14822] dark:text-[#FF7852]">
                      {cap.specBadge}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold uppercase text-[#1C2329] dark:text-[#F1F5F8]">
                      {cap.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-[#1C2329] dark:text-[#F1F5F8]">
                      {cap.description}
                    </p>
                    <p className="mt-2.5 text-sm text-[#46515C] dark:text-[#B4BEC8]">
                      {cap.highlights}
                    </p>
                  </div>
                </div>

                {cap.todoNote && (
                  <p className="border-t border-[#C9CFD4] bg-[#EEF0F2] px-5 py-2 text-sm text-[#46515C] dark:border-[#2C3845] dark:bg-[#161D24] dark:text-[#B4BEC8]">
                    {cap.todoNote}
                  </p>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        {/* 6 Metals Handled & 5 Surface Finishes Specification Ledger */}
        <Reveal delayMs={80}>
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-[2px] border border-[#C9CFD4] bg-[#EEF0F2] p-6 dark:border-[#2C3845] dark:bg-[#161D24]">
              <div className="border-b border-[#C9CFD4] pb-3 dark:border-[#2C3845]">
                <p className="text-sm font-semibold uppercase text-[#E14822] dark:text-[#FF7852]">
                  Raw Materials
                </p>
                <h3 className="mt-0.5 font-display text-2xl font-bold uppercase text-[#1C2329] dark:text-[#F1F5F8]">
                  6 Metals Handled
                </h3>
              </div>
              <ul className="mt-4 divide-y divide-[#C9CFD4] dark:divide-[#2C3845]">
                {NTI_MATERIALS.map((mat, i) => (
                  <li key={mat.name} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-base font-semibold text-[#1C2329] dark:text-[#F1F5F8]">
                        0{i + 1}. {mat.name}
                      </span>
                      <span className="text-sm font-semibold text-[#E14822] dark:text-[#FF7852]">
                        {mat.grades}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm text-[#46515C] dark:text-[#B4BEC8]">
                      {mat.application}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[2px] border border-[#C9CFD4] bg-[#EEF0F2] p-6 dark:border-[#2C3845] dark:bg-[#161D24]">
              <div className="border-b border-[#C9CFD4] pb-3 dark:border-[#2C3845]">
                <p className="text-sm font-semibold uppercase text-[#E14822] dark:text-[#FF7852]">
                  Outsourced End-to-End
                </p>
                <h3 className="mt-0.5 font-display text-2xl font-bold uppercase text-[#1C2329] dark:text-[#F1F5F8]">
                  5 Surface Finishing Processes
                </h3>
              </div>
              <ul className="mt-4 divide-y divide-[#C9CFD4] dark:divide-[#2C3845]">
                {NTI_SURFACE_FINISHES.map((fin, i) => (
                  <li key={fin.name} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-base font-semibold text-[#1C2329] dark:text-[#F1F5F8]">
                        0{i + 1}. {fin.name}
                      </span>
                      <span className="text-sm font-medium text-[#1C2329] dark:text-[#F1F5F8]">
                        {fin.spec}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm text-[#46515C] dark:text-[#B4BEC8]">{fin.note}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
