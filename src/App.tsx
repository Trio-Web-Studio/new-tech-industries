import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { KeyFiguresStrip } from './components/KeyFiguresStrip';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { MachineryMatrix } from './components/MachineryMatrix';
import { QualityMetrologyLab } from './components/QualityMetrologyLab';
import { IndustriesAndGallery } from './components/IndustriesAndGallery';
import { OrderProcessSection } from './components/OrderProcessSection';
import { FacilitiesLocations } from './components/FacilitiesLocations';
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
        <MachineryMatrix />
        <QualityMetrologyLab />
        <IndustriesAndGallery />
        <OrderProcessSection />
        <FacilitiesLocations />
      </main>

      <Footer />
    </div>
  );
}

export default App;
