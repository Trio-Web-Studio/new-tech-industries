import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { KeyFiguresStrip } from './components/KeyFiguresStrip';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-white text-[#1C2329]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[2px] focus:bg-[#E14822] focus:px-4 focus:py-2 focus:text-sm font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <KeyFiguresStrip />
        <CapabilitiesSection />

        {/* Phase 3 & 4 Section Placeholders */}
        <section id="machinery" className="border-b border-[#C9CFD4] bg-[#EEF0F2] py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold uppercase text-[#1C2329]">
              Machinery Fleet (Phase 3)
            </h2>
          </div>
        </section>

        <section id="quality" className="border-b border-[#C9CFD4] bg-white py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold uppercase text-[#1C2329]">
              Quality &amp; Inspection (Phase 3)
            </h2>
          </div>
        </section>

        <section id="products" className="border-b border-[#C9CFD4] bg-[#EEF0F2] py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold uppercase text-[#1C2329]">
              Industries, Product Gallery &amp; Order Process (Phase 4)
            </h2>
          </div>
        </section>

        <section id="contact" className="bg-white py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold uppercase text-[#1C2329]">
              Contact &amp; Facilities (Phase 4)
            </h2>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
