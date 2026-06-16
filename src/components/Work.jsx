import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { id: 1, title: '1UP Nova', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2000' },
  { id: 2, title: 'Razer', img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=2000' },
  { id: 3, title: 'Themis', img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=2000' },
  { id: 4, title: 'AEVA Team', img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2000' },
  { id: 5, title: 'CHR Innovations', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2000' },
  { id: 6, title: 'Profit Saloon', img: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&q=80&w=2000' },
];

export default function Work() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate subtitle
      gsap.from('.work-section .section-subtitle', {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.work-section .section-subtitle',
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      });

      // Animate section title
      gsap.from('.work-section .section-title', {
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.work-section .section-title',
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      });

      // Animate cards with stagger
      gsap.from('.work-card', {
        y: 80,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.work-grid',
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="work-section container" ref={sectionRef}>
      <div className="work-header">
        <h2 className="section-subtitle">Work</h2>
        <p className="section-title">
          We are a <span className="h-word">diligent</span> team, that's passionate about turning ideas into digital realities.
        </p>
      </div>

      <div className="work-grid">
        {projects.map((project) => (
          <a href={`#${project.id}`} key={project.id} className="work-card">
            <img src={project.img} alt={project.title} />
            <div className="work-overlay">
              <div className="work-title-wrapper">
                <span className="work-arrow">
                  <svg width="100%" viewBox="0 0 271 226" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M271 113L157.575 226L136.762 205.265L214.658 127.662L-8.66836e-06 127.662V98.338L214.657 98.338L136.763 20.7349L157.575 0L271 113Z" fill="currentColor" />
                  </svg>
                </span>
                <h3 className="work-title">{project.title}</h3>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
