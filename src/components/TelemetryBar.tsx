import React, { useEffect, useRef } from 'react';
import { animate, createScope, onScroll, stagger } from 'animejs';

export const TelemetryBar: React.FC = () => {
  const barRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = barRef.current;
    if (!root) return;

    const scope = createScope({
      root,
      mediaQueries: {
        reduced: '(prefers-reduced-motion: reduce)',
      },
    }).add((self) => {
      if (self?.matches?.reduced) return;

      const yearCounter = { value: 1988 };
      const areaCounter = { value: 0 };
      const fleetCounter = { value: 0 };
      const solarCounter = { value: 0 };
      const gensetCounter = { value: 0 };

      const yearEl = root.querySelector('[data-metric="year"]');
      const areaEl = root.querySelector('[data-metric="area"]');
      const fleetEl = root.querySelector('[data-metric="fleet"]');
      const solarEl = root.querySelector('[data-metric="solar"]');
      const gensetEl = root.querySelector('[data-metric="genset"]');

      animate('.telemetry-item', {
        opacity: [0, 1],
        y: [20, 0],
        duration: 650,
        delay: stagger(75),
        ease: 'out(3)',
        autoplay: onScroll({
          target: root,
          enter: 'bottom 90%',
          sync: 'play',
        }),
      });

      if (yearEl) {
        animate(yearCounter, {
          value: 2001,
          duration: 1000,
          ease: 'out(3)',
          autoplay: onScroll({ target: root, enter: 'bottom 90%', sync: 'play' }),
          onRender: () => {
            yearEl.textContent = String(Math.round(yearCounter.value));
          },
        });
      }

      if (areaEl) {
        animate(areaCounter, {
          value: 15000,
          duration: 1150,
          ease: 'out(3)',
          autoplay: onScroll({ target: root, enter: 'bottom 90%', sync: 'play' }),
          onRender: () => {
            areaEl.textContent = Math.round(areaCounter.value).toLocaleString('en-IN');
          },
        });
      }

      if (fleetEl) {
        animate(fleetCounter, {
          value: 20,
          duration: 900,
          ease: 'out(3)',
          autoplay: onScroll({ target: root, enter: 'bottom 90%', sync: 'play' }),
          onRender: () => {
            fleetEl.textContent = `${Math.round(fleetCounter.value)}+`;
          },
        });
      }

      if (solarEl && gensetEl) {
        animate(solarCounter, {
          value: 26,
          duration: 850,
          ease: 'out(3)',
          autoplay: onScroll({ target: root, enter: 'bottom 90%', sync: 'play' }),
          onRender: () => {
            solarEl.textContent = `${Math.round(solarCounter.value)} KVA`;
          },
        });
        animate(gensetCounter, {
          value: 82.5,
          duration: 950,
          ease: 'out(3)',
          autoplay: onScroll({ target: root, enter: 'bottom 90%', sync: 'play' }),
          onRender: () => {
            gensetEl.textContent = `${gensetCounter.value.toFixed(1)} KVA`;
          },
        });
      }
    });

    return () => {
      scope.revert();
    };
  }, []);

  return (
    <section
      ref={barRef}
      aria-label="Credibility and Infrastructure Telemetry"
      className="border-y border-white/[0.08] bg-[#080A0E]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/[0.08] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-5">
        <div className="telemetry-item px-6 py-10">
          <p className="font-[var(--font-mono)] text-[11px] font-medium tracking-wider text-[#9CA3AF]">
            ESTABLISHED
          </p>
          <p
            data-metric="year"
            className="mt-3 font-[var(--font-display)] text-4xl font-semibold tracking-tight text-white tabular-nums"
          >
            2001
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#9CA3AF]">
            25+ Years of Precision Engineering
          </p>
        </div>

        <div className="telemetry-item px-6 py-10">
          <p className="font-[var(--font-mono)] text-[11px] font-medium tracking-wider text-[#9CA3AF]">
            QUALITY SYSTEMS
          </p>
          <p className="mt-3 font-[var(--font-display)] text-2xl font-semibold leading-tight tracking-tight text-white">
            IATF 16949:2016
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#9CA3AF]">
            &amp; ISO 9001:2015 Certified
          </p>
        </div>

        <div className="telemetry-item px-6 py-10">
          <p className="font-[var(--font-mono)] text-[11px] font-medium tracking-wider text-[#9CA3AF]">
            BUILDUP AREA
          </p>
          <p className="mt-3 font-[var(--font-display)] text-4xl font-semibold tracking-tight text-white tabular-nums">
            <span data-metric="area">15,000</span>
            <span className="ml-1.5 text-lg font-medium text-[#9CA3AF]">Sq. Ft.</span>
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#9CA3AF]">
            Across 3 Production Units
          </p>
        </div>

        <div className="telemetry-item px-6 py-10">
          <p className="font-[var(--font-mono)] text-[11px] font-medium tracking-wider text-[#9CA3AF]">
            PRODUCTION FLEET
          </p>
          <p className="mt-3 font-[var(--font-display)] text-4xl font-semibold tracking-tight text-white tabular-nums">
            <span data-metric="fleet">20+</span>
            <span className="ml-1.5 text-lg font-medium text-[#E14822]">CNC/VMC</span>
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#9CA3AF]">
            +8 Machines in 2026 Expansion
          </p>
        </div>

        <div className="telemetry-item px-6 py-10 sm:col-span-2 lg:col-span-1">
          <p className="font-[var(--font-mono)] text-[11px] font-medium tracking-wider text-[#9CA3AF]">
            UNINTERRUPTED POWER
          </p>
          <p className="mt-3 font-[var(--font-display)] text-2xl font-semibold leading-tight tracking-tight text-white tabular-nums">
            <span data-metric="solar">26 KVA</span> Solar
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#9CA3AF]">
            + <span data-metric="genset">82.5 KVA</span> Genset Backup
          </p>
        </div>
      </div>
    </section>
  );
};
