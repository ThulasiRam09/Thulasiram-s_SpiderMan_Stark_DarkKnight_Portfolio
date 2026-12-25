import { TopTickerBar } from './components/TopTickerBar';
import React, { useState } from 'react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { GothamBackground } from './components/GothamBackground';
import { BatmanCursor } from './components/BatmanCursor';
import { BatmanEasterEgg } from './components/BatmanEasterEgg';
import { UltronProtocol } from './components/UltronProtocol';
import { BatScrollVoyager } from './components/BatScrollVoyager';
import { JarvisAssistant } from './components/JarvisAssistant';
import { StarkBootSequence } from './components/StarkBootSequence';
import { MultiverseIntro } from './components/MultiverseIntro';
import { SpiderVerseHero } from './components/SpiderVerseHero';
import { SpiderManUniverse } from './components/SpiderManUniverse';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { CodingProfiles } from './components/CodingProfiles';
import { LifeGallery } from './components/LifeGallery';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function AppContent() {
  const [isLoading, setIsLoading] = useState(true);
  const { theme, isStarkBooting, setIsStarkBooting, isSpiderBooting, setIsSpiderBooting } = useTheme();
  const isSpiderVerse = theme === 'spider-verse';

  return (
    <div className="min-h-screen bg-gotham-bg text-theme-heading font-sans relative selection:bg-batman-gold selection:text-black overflow-x-clip transition-colors duration-300">
      {/* Initial Batcomputer Loading Screen */}
      {isLoading && (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      )}

      {/* Cinematic Stark Industries Boot Sequence when entering Iron Man mode */}
      {isStarkBooting && (
        <StarkBootSequence onComplete={() => setIsStarkBooting(false)} />
      )}

      {/* Cinematic Spider-Verse × Venom × Stark Intro */}
      {isSpiderBooting && (
        <MultiverseIntro onComplete={() => setIsSpiderBooting(false)} />
      )}

      {/* Interactive Crosshair Reticle Cursor */}
      <BatmanCursor />

      {/* Ambient Gotham / Stark / Spider-Verse / Matrix Background */}
      <GothamBackground />

      {/* Scroll Voyager Emblem */}
      <BatScrollVoyager />

      {/* Secret "BATMAN" keystroke Easter Egg */}
      <BatmanEasterEgg />

      {/* Secret "ULTRON" keystroke Easter Egg */}
      <UltronProtocol />

      {/* Interactive J.A.R.V.I.S. & F.R.I.D.A.Y. Voice & Chat Assistant */}
      <JarvisAssistant />

      {/* Top Marquee Ticker Bar with Live Date, Location & Gliding Symbol */}
      <TopTickerBar />

      {/* Tactical Navbar with 5 Theme Switchers */}
      <Navbar />

      {/* Main Narrative Flow */}
      <main className="relative z-10">
        {isSpiderVerse ? <SpiderVerseHero /> : <Hero />}
        <About />
        <Skills />
        {isSpiderVerse && (
          <div className="h-16 relative overflow-hidden bg-gradient-to-b from-[#071421] via-[#0A1636] to-[#10070B]" aria-hidden="true">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3B82F6]/60 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#E11D48]/60 to-transparent" />
          </div>
        )}
        <Projects />
        <Experience />
        <Education />
        <CodingProfiles />
        <LifeGallery />
        <Contact />
        {isSpiderVerse && <SpiderManUniverse />}
      </main>

      {/* Wayne Enterprises, Stark Industries & Spider-Verse Footer */}
      <Footer />
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
