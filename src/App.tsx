import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { Navbar, NtiLogoMark } from './components/Navbar';
import { HeroExplodingAssembly } from './components/HeroExplodingAssembly';
import { TelemetryBar } from './components/TelemetryBar';
import { MachineryMatrix } from './components/MachineryMatrix';
import { QualityMetrologyLab } from './components/QualityMetrologyLab';
import { IndustriesAndGallery } from './components/IndustriesAndGallery';
import { FacilitiesLocations } from './components/FacilitiesLocations';
import { NTI_COMPANY } from './data/ntiData';

export function App() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mql.matches) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.92,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const smoothScrollTo = (selector: string) => {
    const target = document.querySelector(selector) as HTMLElement | null;
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.15 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToOffset = (topY: number) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(topY, { duration: 1.15 });
    } else {
      window.scrollTo({ top: topY, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#06070A] text-[#F3F4F6]">
      <div className="film-grain-overlay" aria-hidden="true" />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#E14822] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar
        onNavigateContact={() => smoothScrollTo('#facilities')}
        onNavigateSection={(href) => smoothScrollTo(href)}
      />

      <main id="main-content">
        <HeroExplodingAssembly
          onViewComponents={() => smoothScrollTo('#industries-parts')}
          onExploreMachinery={() => smoothScrollTo('#machinery')}
          onScrollToY={(y) => scrollToOffset(y)}
        />
        <TelemetryBar />
        <MachineryMatrix />
        <QualityMetrologyLab />
        <IndustriesAndGallery onNavigateContact={() => smoothScrollTo('#facilities')} />
        <FacilitiesLocations />
      </main>

      <footer className="border-t border-white/[0.08] bg-[#06070A] py-12 text-[#9CA3AF]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-3.5">
            <NtiLogoMark className="h-8 w-12 shrink-0" />
            <div>
              <p className="font-[var(--font-display)] text-sm font-semibold text-white">
                {NTI_COMPANY.name} ({NTI_COMPANY.shortName})
              </p>
              <p className="font-[var(--font-mono)] text-[11px] text-[#9CA3AF]">
                IATF 16949:2016 • ISO 9001:2015 • GSTIN: {NTI_COMPANY.gstin}
              </p>
            </div>
          </div>

          <div className="text-xs leading-relaxed">
            <p className="text-[#D1D5DB]">
              Maraimalai Nagar (Units I &amp; II) &amp; Thirumullaivoyal, Chennai — Tamil Nadu,
              India.
            </p>
            <p className="mt-0.5 font-[var(--font-mono)] text-[11px] text-[#9CA3AF]">
              Established {NTI_COMPANY.established} • CNC/VMC Precision Parts, SPM, Jigs &amp;
              Fixtures
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
