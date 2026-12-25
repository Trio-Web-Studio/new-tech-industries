import React from 'react';
import { Reveal } from '../lib/reveal';

// TODO (Client Confirmation Required): Confirm step wording, lead times, and sample/PPAP approval details with New Tech Industries.
const ORDER_STEPS = [
  {
    step: '01',
    title: 'Enquiry',
    detail:
      'Share your engineering drawing, part specification, target metal grade, and batch quantity via email or phone with our partners.',
  },
  {
    step: '02',
    title: 'Quotation',
    detail:
      'Review of CNC turning, 4th-axis VMC, Twin-Spindle VMC, or outsourced surface-finishing scope followed by a formal commercial quotation.',
  },
  {
    step: '03',
    title: 'Approval',
    detail:
      'Confirmation of purchase order, tooling/fixture plan, and first-article sample sign-off before series production.',
  },
  {
    step: '04',
    title: 'Production & Inspection',
    detail:
      'Batch manufacturing across Units I & II backed by 5-axis CMM, 3D-CNC Vision Machine (VMM), and calibrated shop gauges.',
  },
  {
    step: '05',
    title: 'Dispatch',
    detail:
      'Final lot verification, surface-finish incoming check (where applicable), and scheduled dispatch to customer OEM plants.',
  },
];

export const OrderProcessSection: React.FC = () => {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-b border-[#C9CFD4] bg-white py-12 transition-colors duration-200 dark:border-[#2C3845] dark:bg-[#0F1419] sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#C9CFD4] pb-6 dark:border-[#2C3845] md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-[#E14822] dark:text-[#FF7852]">
              Workflow Overview
            </p>
            <h2
              id="process-heading"
              className="mt-1 font-display font-bold uppercase text-[#1C2329] dark:text-[#F1F5F8]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.05 }}
            >
              Order Process
            </h2>
          </div>

          <p className="rounded-[2px] border border-[#C9CFD4] bg-[#EEF0F2] px-3.5 py-2 text-sm font-medium text-[#1C2329] dark:border-[#2C3845] dark:bg-[#161D24] dark:text-[#F1F5F8]">
            <span className="font-bold text-[#E14822] dark:text-[#FF7852]">
              TODO (For Client Confirmation):
            </span>{' '}
            Confirm turnaround SLAs &amp; sample approval workflow details.
          </p>
        </div>

        <ol className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {ORDER_STEPS.map((item, idx) => (
            <Reveal key={item.step} delayMs={idx * 45}>
              <li className="flex h-full flex-col justify-between rounded-[2px] border border-[#C9CFD4] bg-[#EEF0F2] p-5 transition-colors duration-150 hover:border-[#E14822] dark:border-[#2C3845] dark:bg-[#1A232C]">
                <div>
                  <div className="flex items-center justify-between border-b border-[#C9CFD4] pb-3 dark:border-[#2C3845]">
                    <span className="font-display text-3xl font-bold text-[#E14822] tabular-nums dark:text-[#FF7852]">
                      {item.step}
                    </span>
                    <span className="text-sm font-semibold uppercase text-[#46515C] dark:text-[#B4BEC8]">
                      Step
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold uppercase text-[#1C2329] dark:text-[#F1F5F8]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-[#46515C] dark:text-[#B4BEC8]">
                    {item.detail}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
};
