import { useCallback, useEffect, useRef, useState } from 'react';
import { IntroSequence } from './components/IntroSequence';
import { CinematicJourney } from './components/CinematicJourney';
import { Header, type NavSection } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutPage } from './pages/AboutPage';
import { ProductsPage } from './pages/ProductsPage';
import { CustomersPage } from './pages/CustomersPage';
import { QualityPage } from './pages/QualityPage';
import { ContactPage } from './pages/ContactPage';

const SECTION_ROUTES: Record<NavSection, string> = {
  HOME: '/',
  ABOUT: '/about',
  PRODUCTS: '/products',
  'OUR CUSTOMERS': '/customers',
  QUALITY: '/quality',
  CONTACT: '/contact',
};

function pathToSection(pathname: string): NavSection {
  const normalized = pathname.replace(/\/+$/, '').toLowerCase() || '/';
  switch (normalized) {
    case '/about':
      return 'ABOUT';
    case '/products':
      return 'PRODUCTS';
    case '/customers':
      return 'OUR CUSTOMERS';
    case '/quality':
      return 'QUALITY';
    case '/contact':
      return 'CONTACT';
    default:
      return 'HOME';
  }
}

export function App() {
  const initialSection =
    typeof window !== 'undefined' ? pathToSection(window.location.pathname) : 'HOME';

  // Play cinematic intro on fresh "/" entry; direct deep-links land straight on the page
  const [introDone, setIntroDone] = useState<boolean>(initialSection !== 'HOME');
  const [activeSection, setActiveSection] = useState<NavSection>(initialSection);
  const [transitionState, setTransitionState] = useState<'idle' | 'exiting' | 'entering'>('idle');

  const homeRef = useRef<HTMLDivElement>(null);
  const transitionTimerRef = useRef<number | null>(null);
  const enterTimerRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
    if (enterTimerRef.current !== null) {
      window.clearTimeout(enterTimerRef.current);
      enterTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const scrollTargetForSection = useCallback((section: NavSection) => {
    if (section === 'HOME') {
      const heroEl = document.getElementById('home-hero');
      if (heroEl) {
        heroEl.scrollIntoView({ behavior: 'instant' as ScrollBehavior });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const performRouteChange = useCallback(
    (target: NavSection, pushHistory: boolean) => {
      if (target === activeSection) {
        if (target === 'HOME') {
          const heroEl = document.getElementById('home-hero');
          heroEl?.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      clearTimers();

      if (pushHistory) {
        const nextPath = SECTION_ROUTES[target];
        if (window.location.pathname !== nextPath) {
          window.history.pushState({ section: target }, '', nextPath);
        }
      }

      if (prefersReduced) {
        setActiveSection(target);
        window.requestAnimationFrame(() => scrollTargetForSection(target));
        return;
      }

      setTransitionState('exiting');
      transitionTimerRef.current = window.setTimeout(() => {
        setActiveSection(target);
        setTransitionState('entering');

        window.requestAnimationFrame(() => {
          scrollTargetForSection(target);
        });

        enterTimerRef.current = window.setTimeout(() => {
          setTransitionState('idle');
        }, 320);
      }, 210);
    },
    [activeSection, clearTimers, scrollTargetForSection]
  );

  useEffect(() => {
    const handlePopState = () => {
      const next = pathToSection(window.location.pathname);
      setIntroDone(true);
      performRouteChange(next, false);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [performRouteChange]);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleNavigate = useCallback(
    (section: NavSection) => {
      performRouteChange(section, true);
    },
    [performRouteChange]
  );

  const handleExplore = useCallback(() => {
    performRouteChange('PRODUCTS', true);
  }, [performRouteChange]);

  return (
    <>
      {!introDone && <IntroSequence onComplete={handleIntroComplete} />}

      {introDone && (
        <div className={`experience-root page-transition-${transitionState}`}>
          {activeSection === 'HOME' && <CinematicJourney />}

          <div
            ref={homeRef}
            className={activeSection === 'HOME' ? 'home-shell' : 'subpage-shell'}
          >
            <Header activeSection={activeSection} onNavigate={handleNavigate} />
            <main>
              {activeSection === 'HOME' && (
                <HeroSection onExplore={handleExplore} onNavigate={handleNavigate} />
              )}
              {activeSection === 'ABOUT' && <AboutPage onNavigate={handleNavigate} />}
              {activeSection === 'PRODUCTS' && <ProductsPage onNavigate={handleNavigate} />}
              {activeSection === 'OUR CUSTOMERS' && <CustomersPage onNavigate={handleNavigate} />}
              {activeSection === 'QUALITY' && <QualityPage onNavigate={handleNavigate} />}
              {activeSection === 'CONTACT' && <ContactPage onNavigate={handleNavigate} />}
            </main>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
