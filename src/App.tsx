import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { ContactHero } from './components/ContactHero';
import { ContactChannels } from './components/ContactChannels';
import { PhysicsWindStudio } from './components/PhysicsWindStudio';
import { ContactFormSection } from './components/ContactFormSection';
import { OfficeLocation } from './components/OfficeLocation';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { CursorAuraLayer, SilkPageLayer } from './vfx/VfxPrimitives';
import { useMotionProfile } from './vfx/useMotionProfile';

export const App: React.FC = () => {
  const { reducedMotion, setUserOverride, isTouch } = useMotionProfile();
  const [gravitySignal, setGravitySignal] = useState(0);
  const [windSignal, setWindSignal] = useState(0);

  const toggleMotion = () => {
    setUserOverride(!reducedMotion);
  };

  const scrollToStudioAndTrigger = (kind: 'gravity' | 'wind') => {
    const target = document.getElementById('physics-studio');
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
    window.setTimeout(() => {
      if (kind === 'gravity') {
        setGravitySignal((n) => n + 1);
      } else {
        setWindSignal((n) => n + 1);
      }
    }, 360);
  };

  return (
    <div className={reducedMotion ? 'reduced-motion-active' : ''}>
      <SilkPageLayer reducedMotion={reducedMotion} />
      <CursorAuraLayer disabled={reducedMotion || isTouch} />

      <Navbar reducedMotion={reducedMotion} onToggleMotion={toggleMotion} />

      <main id="main-content">
        <ContactHero
          reducedMotion={reducedMotion}
          onJumpToGravity={() => scrollToStudioAndTrigger('gravity')}
          onJumpToWind={() => scrollToStudioAndTrigger('wind')}
        />
        <ContactChannels reducedMotion={reducedMotion} />
        <PhysicsWindStudio
          reducedMotion={reducedMotion}
          gravityTriggerSignal={gravitySignal}
          windTriggerSignal={windSignal}
        />
        <ContactFormSection reducedMotion={reducedMotion} />
        <OfficeLocation reducedMotion={reducedMotion} />
        <FinalCta reducedMotion={reducedMotion} />
      </main>

      <Footer />
    </div>
  );
};

export default App;
