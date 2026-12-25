import { Navbar } from './components/Navbar';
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
        {/* Phase 1 Token, Typography, Header, Footer & Anchor Scaffold — Sections filled in Phases 2-4 */}
        <section
          id="home"
          className="border-b border-[#C9CFD4] bg-white py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#E14822]">
              Phase 1 — Engineering Catalogue Layout Ready
            </p>
            <h1
              className="mt-2 font-display font-bold uppercase text-[#1C2329]"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 3.75rem)', lineHeight: 1.05 }}
            >
              Precision machined parts for global OEMs
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#46515C] sm:text-lg">
              Industrial light theme (`#FFFFFF` / `#EEF0F2` / `#16202A`), Barlow Condensed headings,
              Barlow 16px+ body typography, 0–4px corners, slim sticky navigation, and mobile drawer.
            </p>
          </div>
        </section>

        <section id="capabilities" className="border-b border-[#C9CFD4] bg-[#EEF0F2] py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold uppercase text-[#1C2329]">
              Capabilities (Phase 2)
            </h2>
          </div>
        </section>

        <section id="machinery" className="border-b border-[#C9CFD4] bg-white py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold uppercase text-[#1C2329]">
              Machinery Fleet (Phase 3)
            </h2>
          </div>
        </section>

        <section id="quality" className="border-b border-[#C9CFD4] bg-[#EEF0F2] py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold uppercase text-[#1C2329]">
              Quality &amp; Inspection (Phase 3)
            </h2>
          </div>
        </section>

        <section id="products" className="border-b border-[#C9CFD4] bg-white py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold uppercase text-[#1C2329]">
              Industries, Product Gallery &amp; Order Process (Phase 4)
            </h2>
          </div>
        </section>

        <section id="contact" className="bg-[#EEF0F2] py-12">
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
