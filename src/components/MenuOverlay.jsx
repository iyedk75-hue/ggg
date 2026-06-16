import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const links = [
  { name: 'Home', url: '/' },
  { name: 'Studio', url: '/studio' },
  { name: 'Work', url: '/work' },
  { name: 'Contact', url: '/contact' }
];

export default function MenuOverlay({ isOpen }) {
  const overlayRef = useRef(null);
  const linksRef = useRef([]);

  useEffect(() => {
    if (isOpen) {
      gsap.to(overlayRef.current, {
        autoAlpha: 1,
        y: 0,
        duration: 0.5,
        ease: 'power3.out'
      });

      gsap.fromTo(linksRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.07, delay: 0.2, ease: 'power2.out' }
      );
    } else {
      gsap.to(overlayRef.current, {
        autoAlpha: 0,
        y: -20,
        duration: 0.4,
        ease: 'power2.in'
      });
    }
  }, [isOpen]);

  return (
    <div className="menu-dropdown" ref={overlayRef}>
      <nav className="menu-nav">
        {links.map((link, index) => (
          <a
            key={link.name}
            href={link.url}
            className="menu-link"
            ref={el => linksRef.current[index] = el}
          >
            <span className="menu-link-arrow">
              <svg width="100%" viewBox="0 0 45 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24.4118 2L41.5 19.0882L24.4118 36.1765M2.06726e-07 19.0882L40.2794 19.0882" stroke="currentColor" strokeWidth="4.88235" />
              </svg>
            </span>
            <span className="menu-link-text">{link.name}</span>
          </a>
        ))}
      </nav>
    </div>
  );
}
