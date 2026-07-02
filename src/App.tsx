import { Suspense, lazy, useState } from 'react';

import Nav from './components/layout/Nav';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import Achievements from './components/sections/Achievements';
import Contact from './components/sections/Contact';

import Cursor from './components/ui/Cursor';
import Scanlines from './components/ui/Scanlines';
import Terminal from './components/ui/Terminal';
import BootSequence from './components/ui/BootSequence';

// Lazy-load the WebGL background so Three.js is code-split from the main bundle.
const ParticleGrid = lazy(() => import('./components/background/ParticleGrid'));

export default function App() {
  // Boot plays once per session; skip it on subsequent in-session loads.
  const [booted, setBooted] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return sessionStorage.getItem('nk_booted') === '1';
  });

  const handleBootComplete = () => {
    sessionStorage.setItem('nk_booted', '1');
    setBooted(true);
  };

  return (
    <>
      {/* z-0 background */}
      <Suspense fallback={null}>
        <ParticleGrid />
      </Suspense>

      {/* Persistent overlays */}
      <Scanlines />
      <Cursor />

      {!booted && <BootSequence onComplete={handleBootComplete} />}

      {/* Content sits above the background (z-10) */}
      <div className="relative" style={{ zIndex: 10 }}>
        <Nav />
        <main>
          <Hero start={booted} />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Achievements />
          <Contact />
        </main>
        <Footer />
      </div>

      <Terminal />
    </>
  );
}
