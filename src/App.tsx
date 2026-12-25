import { RouterProvider } from './lib/router';
import { type RoutePath, useRouter } from './lib/routes';
import { ThemeProvider } from './lib/theme';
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
import { OrderProcessSection } from './components/OrderProcessSection';
import { FacilitiesLocations } from './components/FacilitiesLocations';

const PageRouterContent: React.FC = () => {
  const { path } = useRouter();

  return (
    <div className="min-h-screen bg-white text-[#1C2329] transition-colors duration-200 dark:bg-[#0F1419] dark:text-[#F1F5F8]">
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
              eyebrow="01 / Capabilities & Materials"
              title="Machining, SPM & Jigs & Fixtures"
              subtitle="Five integrated machining disciplines, 6 industrial metals, and 5 outsourced surface finishing processes."
              nextPage={{ label: 'Machinery', to: '/machinery' }}
            />
            <CapabilitiesSection />
          </>
        )}

        {path === '/machinery' && (
          <>
            <PageBanner
              breadcrumbLabel="Machinery"
              eyebrow="02 / Production Fleet"
              title="Installed CNC, VMC & Support Machinery"
              subtitle="10 CNC Turning Centers, 10 VMCs (including 4th-axis & twin-spindle), support machines, and 8 planned 2026 additions."
              nextPage={{ label: 'Quality Lab', to: '/quality' }}
            />
            <MachineryMatrix />
          </>
        )}

        {path === '/quality' && (
          <>
            <PageBanner
              breadcrumbLabel="Quality & Metrology"
              eyebrow="03 / Quality Assurance"
              title="IATF 16949:2016 Metrology & Instruments"
              subtitle="Full 3D CMM verification, optical 3D-CNC Vision Measurement, and 24 calibrated inspection instruments."
              nextPage={{ label: 'Products & Customers', to: '/products' }}
            />
            <QualityMetrologyLab />
          </>
        )}

        {path === '/products' && (
          <>
            <PageBanner
              breadcrumbLabel="Products & Customers"
              eyebrow="04 / Industries & Sample Gallery"
              title="OEM Supply Matrix & Machined Samples"
              subtitle="9 OEM-tier customers across Automotive, Electric Vehicles, Petrochemical & Telecom plus 19 square-crop part profiles."
              nextPage={{ label: 'Order Process', to: '/process' }}
            />
            <IndustriesAndGallery />
          </>
        )}

        {path === '/process' && (
          <>
            <PageBanner
              breadcrumbLabel="Order Process"
              eyebrow="05 / Manufacturing Workflow"
              title="5-Step RFQ to Dispatch Workflow"
              subtitle="Structured B2B engagement from technical drawing enquiry to first-article sign-off, production, and dispatch."
              nextPage={{ label: 'Contact & Locations', to: '/contact' }}
            />
            <OrderProcessSection />
          </>
        )}

        {path === '/contact' && (
          <>
            <PageBanner
              breadcrumbLabel="Contact & Locations"
              eyebrow="06 / Quote Desk & Plants"
              title="Managing Partners & Plant Addresses"
              subtitle="Direct phone and email contact with Partners plus Google Maps directions for Units I & II (Maraimalai Nagar) and Chennai Fabrication."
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
    <ThemeProvider>
      <RouterProvider initialPath={initialPath}>
        <PageRouterContent />
      </RouterProvider>
    </ThemeProvider>
  );
}

export default App;
