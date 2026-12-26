import { RouterProvider } from './lib/router';
import { type RoutePath, useRouter } from './lib/routes';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PageBanner } from './components/PageBanner';
import { HeroSection } from './components/HeroSection';
import { KeyFiguresStrip } from './components/KeyFiguresStrip';
import { HomeSummarySections } from './components/HomeSummarySections';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { MachineryMatrix } from './components/MachineryMatrix';
import { QualityMetrologyLab } from './components/QualityMetrologyLab';
import { IndustriesAndGallery } from './components/IndustriesAndGallery';
import { FacilitiesLocations } from './components/FacilitiesLocations';

const PageRouterContent: React.FC = () => {
  const { path } = useRouter();

  return (
    <div className="min-h-screen bg-white text-[#1C2329]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[2px] focus:bg-[#E14822] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        {path === '/' && (
          <>
            <HeroSection />
            <KeyFiguresStrip />
            <HomeSummarySections />
          </>
        )}

        {path === '/capabilities' && (
          <>
            <PageBanner
              breadcrumbLabel="Capabilities"
              eyebrow="Introduction & Materials"
              title="Machining Scope, Materials & Finishing"
              subtitle="CNC/VMC precision machined parts, automotive components, SPM, jigs & fixtures, 6 materials handled, and 5 outsourced surface finishes."
              nextPage={{ label: 'Machinery', to: '/machinery' }}
            />
            <CapabilitiesSection />
          </>
        )}

        {path === '/machinery' && (
          <>
            <PageBanner
              breadcrumbLabel="Machinery"
              eyebrow="Machinery List"
              title="Installed Machinery & Expansion Plan"
              subtitle="10 CNC Turning Centres, 10 Vertical Machining Centres, conventional machines, and Business Expansion Plan Machinery."
              nextPage={{ label: 'Quality', to: '/quality' }}
            />
            <MachineryMatrix />
          </>
        )}

        {path === '/quality' && (
          <>
            <PageBanner
              breadcrumbLabel="Quality"
              eyebrow="Quality Management System"
              title="IATF 16949:2016 Quality & Instruments List"
              subtitle="Quality Policy, CMM with 5 Axis Probe, Vision Measurement Machine 3D-CNC, quality control facilities, and 22 listed instruments."
              nextPage={{ label: 'Products & Customers', to: '/products' }}
            />
            <QualityMetrologyLab />
          </>
        )}

        {path === '/products' && (
          <>
            <PageBanner
              breadcrumbLabel="Products"
              eyebrow="Major Customers & Samples"
              title="Major Customers & Machining Samples"
              subtitle="9 Major Customers and 15 captioned machining sample photographs."
              nextPage={{ label: 'Contact', to: '/contact' }}
            />
            <IndustriesAndGallery />
          </>
        )}

        {path === '/contact' && (
          <>
            <PageBanner
              breadcrumbLabel="Contact"
              eyebrow="Site Locations & Managing Partners"
              title="Managing Partners & Plant Locations"
              subtitle="Direct phone and email contact for Managing Partners plus Unit-I, Unit-II, and Fabrication Unit addresses."
              nextPage={{ label: 'Capabilities', to: '/capabilities' }}
            />
            <FacilitiesLocations />
          </>
        )}
      </main>

      <Footer />
    </div>
  );
};

export function App({ initialPath = '/' }: { initialPath?: RoutePath }) {
  return (
    <RouterProvider initialPath={initialPath}>
      <PageRouterContent />
    </RouterProvider>
  );
}

export default App;
