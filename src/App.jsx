import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from './components/Header';
import Hero from './components/Hero';
import Work from './components/Work';
import Services from './components/Services';
import CTA from './components/CTA';
import Exemple from './components/Exemple';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import MenuOverlay from './components/MenuOverlay';
import Preloader from './components/Preloader';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    // Connect Lenis to GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(prev => !prev);
  };

  const handlePreloaderComplete = () => {
    setIsLoading(false);
  };

  return (
    <div className="app">
      <CustomCursor />

      {isLoading && <Preloader onComplete={handlePreloaderComplete} />}

      <Header
        isMenuOpen={isMenuOpen}
        onToggleMenu={toggleMenu}
      />

      <MenuOverlay isOpen={isMenuOpen} />

      <main>
        <Hero />
        <Work />
        <Services />
        <CTA />
        <Exemple />
      </main>

      <Footer />
    </div>
  );
}

export default App;
