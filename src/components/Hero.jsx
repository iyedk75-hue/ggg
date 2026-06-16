import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function Hero() {
  const titleRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Setup the initial state
      gsap.set('.hero-anim-line', { y: 100, opacity: 0 });
      gsap.set(scrollRef.current, { opacity: 0 });
      gsap.set('.hero-logo-svg', { y: 40, opacity: 0 });

      // Animate in the large SVG logo
      gsap.to('.hero-logo-svg', {
        y: 0,
        opacity: 1,
        duration: 1.4,
        ease: 'power4.out',
        delay: 2.6
      });

      // Animate in the title lines
      gsap.to('.hero-anim-line', {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.2,
        ease: 'power4.out',
        delay: 2.8
      });

      // Animate in the scroll indicator
      gsap.to(scrollRef.current, {
        opacity: 1,
        duration: 1,
        delay: 3.5
      });
    }, titleRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero container">
      <div className="hero-content" ref={titleRef}>
        {/* Large SVG Logo */}
        <div className="hero-logo-svg-wrapper">
          <svg className="hero-logo-svg" width="100%" viewBox="0 0 485 135" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M75.71 65.34H57.26C56.88 56.88 49.38 51.12 38.43 51.12C28.44 51.12 21.14 56.12 21.14 63.23C21.14 73.03 29.79 74.57 40.74 76.68C54.19 79.18 78.02 83.21 78.02 105.89C78.02 122.99 61.88 134.72 39.2 134.72C16.52 134.72 0.19 122.6 0 105.12H19.22C19.6 114.15 28.06 120.11 39.78 120.11C50.73 120.11 58.61 114.92 58.61 107.04C58.61 97.24 49.19 95.7 38.43 93.78C24.21 91.67 1.73 87.44 1.73 65.15C1.73 48.05 16.72 36.71 38.82 36.71C60.92 36.71 75.72 48.43 75.72 65.34H75.71Z" fill="currentColor" />
            <path d="M186.913 85.71C186.913 114.15 165.773 134.71 136.563 134.71C107.353 134.71 86.0234 114.15 86.0234 85.71C86.0234 57.27 107.353 36.71 136.563 36.71C165.773 36.71 186.913 57.27 186.913 85.71ZM106.203 85.71C106.203 104.35 118.883 117.61 136.373 117.61C153.863 117.61 166.733 104.35 166.733 85.71C166.733 67.07 154.053 53.81 136.373 53.81C118.693 53.81 106.203 67.26 106.203 85.71Z" fill="currentColor" />
            <path d="M281.78 74.94V132.97H261.99V77.62C261.99 62.44 252.77 52.45 238.55 52.45C224.33 52.45 214.53 62.44 214.53 77.62V132.97H194.93V0H214.53V52.65C220.68 42.46 231.25 36.7 244.32 36.7C266.03 36.7 281.79 52.07 281.79 74.94H281.78Z" fill="currentColor" />
            <path d="M376.071 93.9697C376.071 118.18 358.581 134.71 333.021 134.71C307.461 134.71 289.781 118.18 289.781 93.9697V38.4297H309.381V93.9697C309.381 108.77 318.601 118.37 332.821 118.37C347.041 118.37 356.461 108.76 356.461 93.9697V38.4297H376.061V93.9697H376.071Z" fill="currentColor" />
            <path d="M484.39 85.13C484.39 114.15 463.44 134.71 434.23 134.71C405.02 134.71 384.07 114.15 384.07 85.71V0H403.67V51.5C411.16 42.47 422.89 36.7 436.72 36.7C464.58 36.7 484.38 57.26 484.38 85.13H484.39ZM464.21 85.71C464.21 67.26 451.53 53.81 434.04 53.81C416.55 53.81 403.68 67.26 403.68 85.71C403.68 104.16 416.36 117.61 434.04 117.61C451.72 117.61 464.21 104.35 464.21 85.71Z" fill="currentColor" />
          </svg>
        </div>

        {/* Title */}
        <h1 className="hero-title">
          <div className="overflow-hidden">
            <div className="hero-anim-line">Your story builds</div>
          </div>
          <div className="overflow-hidden">
            <div className="hero-anim-line">our history.</div>
          </div>
        </h1>
      </div>

      <div className="hero-scroll" ref={scrollRef}>
        Scroll
      </div>
    </section>
  );
}
