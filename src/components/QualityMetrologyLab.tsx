import React, { useEffect, useMemo, useRef, useState } from 'react';
import { animate, createScope, createTimeline, onScroll, svg } from 'animejs';
import { ChevronDown, ChevronUp, Pause, Play, Search } from 'lucide-react';
import { NTI_COMPANY, NTI_INSTRUMENTS } from '../data/ntiData';
import { QualityMachineViewer } from './QualityMachineViewer';

export const QualityMetrologyLab: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const coordXRef = useRef<HTMLSpanElement>(null);
  const coordYRef = useRef<HTMLSpanElement>(null);
  const coordZRef = useRef<HTMLSpanElement>(null);
  const timelineRef = useRef<ReturnType<typeof createTimeline> | null>(null);

  const [activeTab, setActiveTab] = useState<'cmm' | 'vmc'>('cmm');
  const [isScanning, setIsScanning] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllInstruments, setShowAllInstruments] = useState(false);

  const filteredInstruments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return NTI_INSTRUMENTS;
    return NTI_INSTRUMENTS.filter(
      (item) =>
        item.description.toLowerCase().includes(q) ||
        item.idNo.toLowerCase().includes(q) ||
        item.make.toLowerCase().includes(q) ||
        item.range.toLowerCase().includes(q),
    );
  }, [searchQuery]);

  const displayedInstruments = useMemo(() => {
    if (showAllInstruments || searchQuery.trim().length > 0) {
      return filteredInstruments;
    }
    return filteredInstruments.slice(0, 8);
  }, [filteredInstruments, showAllInstruments, searchQuery]);

  useEffect(() => {
    if (activeTab !== 'cmm') {
      timelineRef.current = null;
      return;
    }

    const root = sectionRef.current;
    if (!root) return;

    const scope = createScope({
      root,
      mediaQueries: {
        reduced: '(prefers-reduced-motion: reduce)',
      },
    }).add((self) => {
      if (self?.matches?.reduced) {
        setIsScanning(false);
        animate(svg.createDrawable('#cmm-trace-overlay'), { draw: '0 1', duration: 0 });
        return;
      }

      const motionPath = svg.createMotionPath('#cmm-scan-path');
      const traceDrawable = svg.createDrawable('#cmm-trace-overlay');
      const probeEl = root.querySelector('#cmm-probe-head') as SVGGElement | null;

      const tl = createTimeline({
        loop: true,
        autoplay: onScroll({
          target: '#cmm-chamber-stage',
          enter: 'bottom 85%',
          leave: 'top 15%',
          sync: 'play pause',
        }),
      });

      if (motionPath && probeEl) {
        tl.add(
          probeEl,
          {
            translateX: motionPath.translateX,
            translateY: motionPath.translateY,
            duration: 9500,
            ease: 'linear',
            onRender: () => {
              const match = probeEl.style.transform.match(
                /translateX\(([-\d.]+)px\)\s*translateY\(([-\d.]+)px\)/,
              );
              if (match) {
                const px = parseFloat(match[1]);
                const py = parseFloat(match[2]);
                const mmX = (px * 1.42).toFixed(3);
                const mmY = (py * 1.42).toFixed(3);
                const mmZ = (-14.2 + Math.sin(px * 0.04) * 2.15).toFixed(3);
                if (coordXRef.current) coordXRef.current.textContent = `${mmX} mm`;
                if (coordYRef.current) coordYRef.current.textContent = `${mmY} mm`;
                if (coordZRef.current) coordZRef.current.textContent = `${mmZ} mm`;
              }
            },
          },
          0,
        ).add(
          traceDrawable,
          {
            draw: ['0 0', '0 1'],
            duration: 9500,
            ease: 'linear',
          },
          0,
        );
      }

      timelineRef.current = tl;
      setIsScanning(true);
    });

    return () => {
      scope.revert();
    };
  }, [activeTab]);

  const toggleScanPlayback = () => {
    const tl = timelineRef.current;
    if (!tl) return;
    if (isScanning) {
      tl.pause();
      setIsScanning(false);
    } else {
      tl.play();
      setIsScanning(true);
    }
  };

  return (
    <section
      id="quality-lab"
      ref={sectionRef}
      aria-labelledby="quality-heading"
      className="border-t border-white/[0.08] bg-[#080A0E] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Quality Header */}
        <div className="grid grid-cols-1 gap-8 border-b border-white/[0.08] pb-12 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-7">
            <span className="inline-block rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.2em] text-[#9CA3AF]">
              Metrology &amp; QA Lab
            </span>
            <h2
              id="quality-heading"
              className="mt-4 font-[var(--font-display)] text-4xl font-semibold tracking-[-0.025em] leading-[1.02] text-white sm:text-5xl"
            >
              5-Axis CMM Inspection &amp; Zero-Defect Policy
            </h2>
          </div>

          <blockquote className="min-w-0 border-l border-[#E14822] pl-5 text-sm leading-relaxed text-[#D1D5DB] lg:col-span-5">
            &ldquo;{NTI_COMPANY.qualityPolicy}&rdquo;
          </blockquote>
        </div>

        {/* Split-Screen Interactive Metrology Chamber */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* LEFT: Spotlight Metrology Hardware & 24-Instrument Ledger */}
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-[1.75rem] border border-white/[0.08] bg-white/[0.02] p-1.5">
                <div className="h-full rounded-[calc(1.75rem-0.375rem)] bg-[#0C0F14] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                  <div className="flex items-center justify-between">
                    <span className="font-[var(--font-mono)] text-[11px] font-medium text-[#E14822]">
                      CMM-01
                    </span>
                    <span className="font-[var(--font-mono)] text-[10px] tracking-wider text-[#9CA3AF]">
                      ACCURATE SPECTRA
                    </span>
                  </div>
                  <h3 className="mt-3 font-[var(--font-display)] text-xl font-semibold text-white">
                    CMM with 5-Axis Probe
                  </h3>
                  <p className="mt-3 font-[var(--font-mono)] text-xs text-[#D1D5DB] tabular-nums">
                    Travel: 800 × 1000 × 600 mm
                  </p>
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-white/[0.08] bg-white/[0.02] p-1.5">
                <div className="h-full rounded-[calc(1.75rem-0.375rem)] bg-[#0C0F14] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                  <div className="flex items-center justify-between">
                    <span className="font-[var(--font-mono)] text-[11px] font-medium text-[#F3F4F6]">
                      VMM-01
                    </span>
                    <span className="font-[var(--font-mono)] text-[10px] tracking-wider text-[#9CA3AF]">
                      OMEGA OPTICS
                    </span>
                  </div>
                  <h3 className="mt-3 font-[var(--font-display)] text-xl font-semibold text-white">
                    3D-CNC Vision Machine
                  </h3>
                  <p className="mt-3 font-[var(--font-mono)] text-xs text-[#D1D5DB] tabular-nums">
                    Travel: 250 × 200 × 150 mm
                  </p>
                </div>
              </div>
            </div>

            {/* Searchable 24-Instrument Ledger inside Double-Bezel */}
            <div className="rounded-[2rem] border border-white/[0.08] bg-white/[0.02] p-1.5">
              <div className="overflow-hidden rounded-[calc(2rem-0.375rem)] bg-[#0C0F14] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <div className="flex flex-col gap-3 border-b border-white/[0.08] p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-[var(--font-display)] text-lg font-semibold text-white">
                      Calibrated Instrument Ledger ({NTI_INSTRUMENTS.length})
                    </h3>
                    <p className="text-xs text-[#9CA3AF]">
                      Mitutoyo, Insize, Yamayo, Baker, Accurate &amp; Omega
                    </p>
                  </div>

                  <div className="beam-shell w-full rounded-full sm:w-64">
                    <div className="beam-inner relative flex items-center rounded-full bg-[#06070A]">
                      <Search
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]"
                        strokeWidth={1.4}
                        aria-hidden="true"
                      />
                      <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Filter instrument or ID..."
                        aria-label="Filter calibrated inspection instruments"
                        className="min-h-[40px] w-full rounded-full bg-transparent pl-10 pr-4 text-xs text-white placeholder:text-[#9CA3AF] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-white/[0.07] font-[var(--font-mono)] text-[10px] tracking-wider text-[#9CA3AF]">
                        <th className="px-5 py-3 font-medium">NO.</th>
                        <th className="px-5 py-3 font-medium">INSTRUMENT</th>
                        <th className="px-5 py-3 font-medium">ID NO.</th>
                        <th className="px-5 py-3 font-medium">RANGE</th>
                        <th className="px-5 py-3 font-medium">MAKE</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.05]">
                      {displayedInstruments.length > 0 ? (
                        displayedInstruments.map((inst) => (
                          <tr key={inst.sNo} className="transition-colors hover:bg-white/[0.02]">
                            <td className="px-5 py-3 font-[var(--font-mono)] text-[#9CA3AF] tabular-nums">
                              {String(inst.sNo).padStart(2, '0')}
                            </td>
                            <td className="px-5 py-3 font-medium text-[#F3F4F6]">
                              {inst.description}
                            </td>
                            <td className="px-5 py-3 font-[var(--font-mono)] text-[#9CA3AF]">
                              {inst.idNo}
                            </td>
                            <td className="px-5 py-3 font-[var(--font-mono)] text-[#D1D5DB] tabular-nums">
                              {inst.range}
                            </td>
                            <td className="px-5 py-3 text-[#9CA3AF]">{inst.make}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="px-5 py-8 text-center text-xs text-[#9CA3AF]">
                            No instruments match &ldquo;{searchQuery}&rdquo;.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {searchQuery.trim() === '' && (
                  <div className="border-t border-white/[0.07] px-5 py-3.5 text-center">
                    <button
                      type="button"
                      onClick={() => setShowAllInstruments((prev) => !prev)}
                      className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 font-[var(--font-mono)] text-[11px] font-medium text-[#D1D5DB] transition-colors hover:border-white/25 hover:text-white cursor-pointer"
                    >
                      {showAllInstruments ? (
                        <>
                          Collapse List
                          <ChevronUp className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                        </>
                      ) : (
                        <>
                          Show All {NTI_INSTRUMENTS.length} Instruments
                          <ChevronDown className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: Interactive Metrology & 3D VMC Chamber (Tabbed) */}
          <div
            id="cmm-chamber-stage"
            className="min-w-0 lg:sticky lg:top-28 lg:col-span-5"
          >
            <div className="rounded-[2rem] border border-white/[0.08] bg-white/[0.02] p-1.5">
              <div className="rounded-[calc(2rem-0.375rem)] bg-[#0C0F14] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                {/* 2-Tab Mode Switcher */}
                <div
                  className="mb-4 flex rounded-full border border-white/[0.08] bg-[#06070A] p-1"
                  role="tablist"
                  aria-label="Quality Lab interactive visualization mode"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'cmm'}
                    onClick={() => setActiveTab('cmm')}
                    className={`flex-1 rounded-full px-3 py-1.5 font-[var(--font-mono)] text-[11px] font-medium transition-colors cursor-pointer ${
                      activeTab === 'cmm'
                        ? 'bg-[#E14822] text-white'
                        : 'text-[#9CA3AF] hover:text-white'
                    }`}
                  >
                    5-Axis CMM Trace
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'vmc'}
                    onClick={() => setActiveTab('vmc')}
                    className={`flex-1 rounded-full px-3 py-1.5 font-[var(--font-mono)] text-[11px] font-medium transition-colors cursor-pointer ${
                      activeTab === 'vmc'
                        ? 'bg-[#E14822] text-white'
                        : 'text-[#9CA3AF] hover:text-white'
                    }`}
                  >
                    3D VMC Machine
                  </button>
                </div>

                {activeTab === 'cmm' ? (
                  <>
                    <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] pb-4">
                      <div>
                        <h3 className="font-[var(--font-display)] text-base font-semibold text-white">
                          5-Axis Probe Contour Trace
                        </h3>
                        <p className="font-[var(--font-mono)] text-[10px] tracking-wider text-[#9CA3AF]">
                          CMM-01 • PISTON HOUSING DATUM
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={toggleScanPlayback}
                        aria-label={isScanning ? 'Pause CMM probe simulation' : 'Play CMM probe simulation'}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 font-[var(--font-mono)] text-[11px] text-[#F3F4F6] transition-colors hover:border-white/25 cursor-pointer"
                      >
                        {isScanning ? (
                          <>
                            <Pause className="h-3 w-3 text-[#E14822]" strokeWidth={1.6} aria-hidden="true" />
                            PAUSE
                          </>
                        ) : (
                          <>
                            <Play className="h-3 w-3 text-white" strokeWidth={1.6} aria-hidden="true" />
                            SCAN
                          </>
                        )}
                      </button>
                    </div>

                    {/* High-Contrast Precision Blueprint */}
                    <div className="mt-4 overflow-hidden rounded-2xl border border-white/[0.07] bg-[#06070A] bg-precision-grid">
                      <svg
                        viewBox="0 0 460 360"
                        className="h-auto w-full select-none"
                        role="img"
                        aria-label="Animated 5-Axis CMM probe tracing twin-bore piston housing CAD geometry"
                      >
                        <g stroke="rgba(255,255,255,0.08)" strokeWidth="0.75">
                          <line x1="230" y1="15" x2="230" y2="345" strokeDasharray="4 4" />
                          <line x1="20" y1="180" x2="440" y2="180" strokeDasharray="4 4" />
                        </g>

                        <g fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2">
                          <rect x="75" y="75" width="310" height="210" rx="18" fill="rgba(255,255,255,0.02)" />
                          <rect x="95" y="95" width="270" height="170" rx="10" strokeDasharray="3 3" stroke="rgba(255,255,255,0.16)" />
                          <circle cx="168" cy="180" r="52" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
                          <circle cx="168" cy="180" r="38" stroke="rgba(255,255,255,0.2)" />
                          <circle cx="292" cy="180" r="52" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
                          <circle cx="292" cy="180" r="38" stroke="rgba(255,255,255,0.2)" />
                          {[
                            [108, 108],
                            [352, 108],
                            [352, 252],
                            [108, 252],
                          ].map(([cx, cy], idx) => (
                            <circle key={idx} cx={cx} cy={cy} r="7" />
                          ))}
                        </g>

                        <g fill="#9CA3AF" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">
                          <text x="196" y="62">310.00 MM</text>
                          <text x="144" y="250">Ø76.00 H7</text>
                          <text x="268" y="250">Ø76.00 H7</text>
                        </g>

                        <path
                          id="cmm-scan-path"
                          d="M 93 75 L 367 75 A 18 18 0 0 1 385 93 L 385 267 A 18 18 0 0 1 367 285 L 93 285 A 18 18 0 0 1 75 267 L 75 93 A 18 18 0 0 1 93 75 M 168 128 A 52 52 0 1 1 167.9 128 M 292 128 A 52 52 0 1 1 291.9 128"
                          fill="none"
                          stroke="rgba(225,72,34,0.2)"
                          strokeWidth="1.2"
                        />
                        <path
                          id="cmm-trace-overlay"
                          d="M 93 75 L 367 75 A 18 18 0 0 1 385 93 L 385 267 A 18 18 0 0 1 367 285 L 93 285 A 18 18 0 0 1 75 267 L 75 93 A 18 18 0 0 1 93 75 M 168 128 A 52 52 0 1 1 167.9 128 M 292 128 A 52 52 0 1 1 291.9 128"
                          fill="none"
                          stroke="#E14822"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />

                        <g id="cmm-probe-head">
                          <circle cx="0" cy="0" r="13" fill="#E14822" fillOpacity="0.18" />
                          <line x1="0" y1="0" x2="10" y2="-22" stroke="#E5E7EB" strokeWidth="2.2" />
                          <rect x="6" y="-32" width="11" height="11" rx="2" fill="#1F2937" stroke="#9CA3AF" strokeWidth="1" />
                          <circle cx="0" cy="0" r="4.5" fill="#E14822" stroke="#FFFFFF" strokeWidth="1.2" />
                        </g>
                      </svg>
                    </div>

                    {/* Live X/Y/Z Telemetry */}
                    <dl className="mt-4 grid grid-cols-2 gap-2.5">
                      <div className="rounded-xl bg-[#06070A] px-3.5 py-2.5">
                        <dt className="font-[var(--font-mono)] text-[10px] text-[#9CA3AF]">X-AXIS</dt>
                        <dd
                          ref={coordXRef}
                          className="mt-0.5 font-[var(--font-mono)] text-sm font-medium text-white tabular-nums"
                        >
                          132.060 mm
                        </dd>
                      </div>
                      <div className="rounded-xl bg-[#06070A] px-3.5 py-2.5">
                        <dt className="font-[var(--font-mono)] text-[10px] text-[#9CA3AF]">Y-AXIS</dt>
                        <dd
                          ref={coordYRef}
                          className="mt-0.5 font-[var(--font-mono)] text-sm font-medium text-white tabular-nums"
                        >
                          106.500 mm
                        </dd>
                      </div>
                      <div className="rounded-xl bg-[#06070A] px-3.5 py-2.5">
                        <dt className="font-[var(--font-mono)] text-[10px] text-[#9CA3AF]">Z-PROBE</dt>
                        <dd
                          ref={coordZRef}
                          className="mt-0.5 font-[var(--font-mono)] text-sm font-medium text-[#D1D5DB] tabular-nums"
                        >
                          -14.200 mm
                        </dd>
                      </div>
                      <div className="rounded-xl bg-[#06070A] px-3.5 py-2.5">
                        <dt className="font-[var(--font-mono)] text-[10px] text-[#9CA3AF]">PROBE MODE</dt>
                        <dd className="mt-0.5 font-[var(--font-mono)] text-sm font-medium text-[#E14822]">
                          5-Axis Touch
                        </dd>
                      </div>
                    </dl>
                  </>
                ) : (
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
                      <div>
                        <h3 className="font-[var(--font-display)] text-base font-semibold text-white">
                          BFW Omega Duo • Twin Spindle VMC
                        </h3>
                        <p className="font-[var(--font-mono)] text-[10px] tracking-wider text-[#9CA3AF]">
                          700 × 450 × 330 MM • BBT-30 12,000 RPM
                        </p>
                      </div>
                    </div>
                    <QualityMachineViewer />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
