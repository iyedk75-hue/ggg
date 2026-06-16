import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageSquare, CalendarDays } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate CTA title lines
      gsap.from('.cta-anim', {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.cta-content',
          start: 'top 70%',
          toggleActions: 'play none none none'
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="cta-section container" ref={sectionRef}>
      {/* Decorative floating image */}
      <img
        src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1200"
        alt=""
        className="cta-float-image"
      />

      <div className="cta-content">
        <h2 className="cta-title">
          <span className="cta-anim">Don't</span>
          <span className="cta-anim">be shy</span>
        </h2>

        <div className="cta-actions cta-anim">
          <a href="/contact" className="btn-cta btn-cta-dark">
            <span className="btn-cta-text">Chat with SOHub</span>
            <span className="btn-cta-icon dark-icon">
              <MessageSquare size={16} />
            </span>
          </a>

          <button className="btn-cta btn-cta-light">
            <span className="btn-cta-icon light-icon">
              <CalendarDays size={16} />
            </span>
            <span className="btn-cta-text">Book a meeting</span>
          </button>
        </div>
      </div>
    </section>
  );
}
