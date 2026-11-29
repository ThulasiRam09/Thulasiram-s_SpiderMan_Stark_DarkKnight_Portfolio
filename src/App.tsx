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
  const { isStarkBooting, setIsStarkBooting } = useTheme();

  return (
    <div className="min-h-screen bg-gotham-bg text-theme-heading font-sans relative selection:bg-batman-gold selection:text-black overflow-x-hidden transition-colors duration-300">
      {/* Initial Batcomputer Loading Screen */}
      {isLoading && (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      )}

      {/* Cinematic Stark Industries Boot Sequence when entering Iron Man mode */}
      {isStarkBooting && (
        <StarkBootSequence onComplete={() => setIsStarkBooting(false)} />
      )}

      {/* Interactive Batman Crosshair Reticle Cursor */}
      <BatmanCursor />

      {/* Ambient Gotham City Skyline / Rain / Stark Hologram / Matrix Background */}
      <GothamBackground />

      {/* Bat Symbol gliding forward on scroll down & backward on scroll up */}
      <BatScrollVoyager />

      {/* Secret "BATMAN" keystroke Easter Egg */}
      <BatmanEasterEgg />

      {/* Secret "ULTRON" keystroke Easter Egg */}
      <UltronProtocol />

      {/* Interactive J.A.R.V.I.S. & F.R.I.D.A.Y. Voice & Chat Assistant */}
      <JarvisAssistant />

      {/* Top Marquee Ticker Bar with Live Date, Location & Gliding Symbol */}
      <TopTickerBar />

      {/* Tactical Navbar with 4 Theme Switchers */}
      <Navbar />

      {/* Main Narrative Flow */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <CodingProfiles />
        <LifeGallery />
        <Contact />
      </main>

      {/* Wayne Enterprises & Stark Industries Footer */}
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
