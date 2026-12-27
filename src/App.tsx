import { useCallback, useRef, useState } from 'react';
import { IntroSequence } from './components/IntroSequence';
import { CinematicJourney } from './components/CinematicJourney';
import { Header, type NavSection } from './components/Header';
import { HeroSection } from './components/HeroSection';

export function App() {
  const [introDone, setIntroDone] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSection>('HOME');
  const homeRef = useRef<HTMLDivElement>(null);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleNavigate = useCallback((section: NavSection) => {
    setActiveSection(section);
    if (homeRef.current) {
      homeRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleExplore = useCallback(() => {
    setActiveSection('PRODUCTS');
  }, []);

  return (
    <>
      {!introDone && <IntroSequence onComplete={handleIntroComplete} />}

      {introDone && (
        <div className="experience-root">
          <CinematicJourney />

          <div ref={homeRef} className="home-shell">
            <Header activeSection={activeSection} onNavigate={handleNavigate} />
            <main>
              <HeroSection activeSection={activeSection} onExplore={handleExplore} />
            </main>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
