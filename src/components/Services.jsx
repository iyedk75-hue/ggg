import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: 'Brand',
    subtitle: 'Identities',
    desc: "Our team will assist in developing a consistent brand voice, ensuring that all messages align with the brand's tone, values, objectives and goals.",
    tags: ['Logo', 'Typography', 'Color Palette', 'Voice & Tone', 'Guidelines'],
    bg: '#0C1016'
  },
  {
    title: 'Smart',
    subtitle: 'Development',
    desc: "Our team will work closely with you, taking the time to understand your vision and feedback in order to bring your ideas to life. We'll provide regular updates and ensure that the final product surpasses your expectations.",
    tags: ['Web Development', 'App Development', 'UI/UX Design', 'Interactions', 'CMS'],
    bg: '#23272d'
  },
  {
    title: 'Marketing',
    subtitle: 'Campaigns',
    desc: "At SOHub, we recognize that effective marketing goes beyond simply promoting products or services. It involves understanding target audiences, crafting compelling messages, and improving the sustainable growth of an organization.",
    tags: ['Digital Marketing', 'SEO', 'Social Media', 'Content Creation', 'Email Marketing'],
    bg: '#3a3e44'
  },
  {
    title: '3D',
    subtitle: 'Visualization',
    desc: "Our company specializes in envisioning images and animations of architectural and engineering projects. We use the latest software to create stunning visuals that portray astonishing photorealistic end products.",
    tags: ['Architecture', 'Engineering', 'Construction', 'Interior Design', 'Product Design'],
    bg: '#50555a'
  }
];

// Decorative star/compass SVG icon
function StarIcon() {
  return (
    <svg className="service-star-icon" width="32" height="32" viewBox="0 0 44 44" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M19.6094 43.9991V22.582" strokeWidth="2" />
      <path d="M4.75391 35.8655L19.8966 20.7207" strokeWidth="2" />
      <path d="M0 19.6074H21.4171" strokeWidth="2" />
      <path d="M8.13672 4.75195L23.2815 19.8946" strokeWidth="2" />
      <path d="M24.3906 0V21.4171" strokeWidth="2" />
      <path d="M39.2481 8.13477L24.1055 23.2795" strokeWidth="2" />
      <path d="M43.9991 24.3926H22.582" strokeWidth="2" />
      <path d="M35.8635 39.2481L20.7188 24.1055" strokeWidth="2" />
    </svg>
  );
}

export default function Services() {
  const sectionRef = useRef(null);
  const wrapperRef = useRef(null);
  const cardsRef = useRef([]);
  const tagsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate subtitle
      gsap.from('.services-section .section-subtitle', {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.services-section .section-subtitle',
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      });

      // Animate section title
      gsap.from('.services-section .section-title', {
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.services-section .section-title',
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      });

      // === ScrollTrigger card stacking animation (desktop only) ===
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const cards = cardsRef.current.filter(Boolean);
        const wrapper = wrapperRef.current;

        if (!wrapper || cards.length === 0) return;

        // Set initial states: first card visible, rest hidden below
        cards.forEach((card, i) => {
          gsap.set(card, {
            zIndex: i,
            clipPath: 'inset(0 0 0 0)'
          });
          if (i > 0) {
            gsap.set(card, { yPercent: 120, autoAlpha: 0 });
          }
        });

        // For each card after the first, create a ScrollTrigger
        // that slides it up while clipping the previous card
        cards.forEach((card, i) => {
          if (i === 0) return;

          const prevCard = cards[i - 1];

          // Create a timeline for this transition
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: wrapper,
              start: () => `top+=${(i - 1) * window.innerHeight * 0.8} top`,
              end: () => `top+=${i * window.innerHeight * 0.8} top`,
              scrub: 0.5,
              invalidateOnRefresh: true,
              onEnter: () => gsap.set(card, { autoAlpha: 1 }),
              onLeaveBack: () => gsap.set(card, { autoAlpha: 0 })
            }
          });

          // Slide the new card up from 120% to 0%
          tl.to(card, {
            yPercent: 0,
            ease: 'none',
            duration: 1
          }, 0);

          // Simultaneously clip the previous card from bottom
          tl.to(prevCard, {
            clipPath: 'inset(0 0 20% 0)',
            ease: 'none',
            duration: 1
          }, 0);
        });

        // Pin the wrapper for the full scroll distance
        ScrollTrigger.create({
          trigger: wrapper,
          start: 'top top',
          end: () => `+=${(cards.length - 1) * window.innerHeight * 0.8}`,
          pin: true,
          pinSpacing: true,
          invalidateOnRefresh: true
        });
      });

      // Magnetic effect on service tags
      tagsRef.current.forEach(tag => {
        if (!tag) return;

        const onMouseMove = (e) => {
          const rect = tag.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          const distX = e.clientX - centerX;
          const distY = e.clientY - centerY;

          gsap.to(tag, {
            x: distX * 0.3,
            y: distY * 0.3,
            duration: 0.4,
            ease: 'power2.out'
          });
        };

        const onMouseLeave = () => {
          gsap.to(tag, {
            x: 0,
            y: 0,
            duration: 0.6,
            ease: 'elastic.out(1, 0.3)'
          });
        };

        tag.addEventListener('mousemove', onMouseMove);
        tag.addEventListener('mouseleave', onMouseLeave);
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  let tagIndex = 0;

  return (
    <section className="services-section container" ref={sectionRef}>
      <div className="services-header">
        <h2 className="section-subtitle">Services</h2>
        <p className="section-title">
          We are an <span className="h-word">unusual</span> digital agency focusing on transforming your vision into a captivating digital experience.
        </p>
      </div>

      <div className="services-wrapper" ref={wrapperRef}>
        {services.map((service, index) => (
          <div
            key={index}
            className="service-card"
            ref={el => cardsRef.current[index] = el}
            style={{ backgroundColor: service.bg }}
          >
            <h3 className="service-title">
              <span className="white">{service.title}</span><br />
              <span className="grey">{service.subtitle}</span>
            </h3>

            <div className="service-bottom">
              <div className="service-tags">
                {service.tags.map(tag => {
                  const currentIndex = tagIndex++;
                  return (
                    <span
                      key={tag}
                      className="service-tag magnetic-tag"
                      ref={el => tagsRef.current[currentIndex] = el}
                    >
                      {tag}
                    </span>
                  );
                })}
              </div>
              <div className="service-desc-row">
                <StarIcon />
                <p className="service-desc">{service.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
