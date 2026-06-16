import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import videoFile from '../assets/1.mp4';
import roadBg from '../assets/tunis_auto_ecole_bg.png';

gsap.registerPlugin(ScrollTrigger);

const Exemple = () => {
  const containerRef = useRef(null);
  const videoMaskRef = useRef(null);
  const videoRef = useRef(null);
  const textRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animation moderne : la vidéo "mobile" grandit pour remplir l'écran
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",      // Commence quand la section touche le haut de l'écran
          end: "+=150%",         // Dure sur 150% de la hauteur de l'écran (scroll)
          scrub: 1,              // Lisse l'animation avec le scroll
          pin: true,             // "Épingle" la section pendant l'animation
        }
      });

      // Parallaxe sur l'image de fond (route auto-école)
      tl.to(bgRef.current, {
        yPercent: 15,
        ease: "none",
      }, 0);

      // 1. Agrandir le masque vidéo de format mobile à format plein écran
      tl.to(videoMaskRef.current, {
        width: "100vw",
        height: "100vh",
        borderRadius: "0px",
        ease: "power2.inOut",
      }, 0);

      // 2. Léger dézoom de la vidéo pendant l'expansion (effet de profondeur)
      tl.to(videoRef.current, {
        scale: 1,
        ease: "none",
      }, 0);

      // 3. Faire apparaître le texte à la fin de l'expansion
      tl.from(".text-reveal", {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
      }, "-=0.2"); // Commence un peu avant la fin de l'expansion vidéo
      
    }, containerRef);

    return () => ctx.revert(); // Nettoyage
  }, []);

  return (
    <section ref={containerRef} className="exemple-container">
      <div className="exemple-sticky">
        {/* Arrière-plan Auto-École */}
        <div className="driving-school-bg">
          <img ref={bgRef} src={roadBg} alt="Route Auto Ecole" className="ds-bg-img" />
          <div className="ds-overlay"></div>
        </div>

        {/* Le masque qui commence au format mobile */}
        <div className="exemple-video-mask" ref={videoMaskRef}>
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            className="exemple-video-bg-modern"
          >
            <source src={videoFile} type="video/mp4" />
          </video>
          <div className="exemple-overlay-modern"></div>
        </div>

        {/* Le contenu textuel */}
        <div className="exemple-content-modern" ref={textRef}>
          <div className="text-overflow">
            <h2 className="section-title text-reveal">Lancement</h2>
          </div>
          <div className="text-overflow">
            <p className="section-subtitle text-reveal" style={{ color: '#f0f6f8' }}>
              Une immersion vidéo moderne et réactive
            </p>
          </div>
          <div className="text-overflow" style={{ marginTop: '3rem' }}>
            <button className="exemple-btn text-reveal">
              Découvrir
              <span className="btn-glow"></span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Exemple;
