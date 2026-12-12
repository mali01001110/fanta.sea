import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/navigation/Navbar';
import { Cursor } from './components/ui/Cursor';
import { Hero } from './sections/Hero';
import { IslandSection } from './sections/IslandSection';
import { PrincessSection } from './sections/PrincessSection';
import { GuardiansSection } from './sections/GuardiansSection';
import { CastleSection } from './sections/CastleSection';
import { ExploreSection } from './sections/ExploreSection';
import { TwinSunsSection } from './sections/TwinSunsSection';
import { JourneySection } from './sections/JourneySection';
import { useActiveSection } from './hooks/useActiveSection';
import { scrollToSection } from './hooks/scrollToSection';
import type { LocationId, NavId } from './types/content';

const SECTION_IDS: readonly NavId[] = ['hero', 'island', 'princess', 'guardians', 'castle', 'explore', 'suns', 'journey'];

export default function App() {
  const active = useActiveSection(SECTION_IDS);
  const [location, setLocation] = useState<LocationId>('castle');

  // "Discover" on an island card opens that place on the royal map.
  const discover = useCallback((id: LocationId) => {
    setLocation(id);
    scrollToSection('explore');
  }, []);

  return (
    // reducedMotion="user": Motion honours prefers-reduced-motion for transforms everywhere.
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar active={active === 'hero' ? null : (active as NavId | null)} />
      <Cursor />
      <main id="main">
        <Hero />
        <IslandSection onDiscover={discover} />
        <PrincessSection />
        <GuardiansSection />
        <CastleSection />
        <ExploreSection selected={location} onSelect={setLocation} />
        <TwinSunsSection />
        <JourneySection />
      </main>
    </MotionConfig>
  );
}
