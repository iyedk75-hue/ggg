import React, { useEffect, useRef } from 'react';
import { MessageSquare, MoreVertical, X } from 'lucide-react';
import { gsap } from 'gsap';

export default function Header({ isMenuOpen, onToggleMenu }) {
  const btnChatRef = useRef(null);
  const btnMenuRef = useRef(null);

  useEffect(() => {
    const attachMagneticEffect = (button) => {
      const icon = button.querySelector('.btn-icon-wrapper');

      const onMouseMove = (e) => {
        const rect = button.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const distanceX = e.clientX - centerX;
        const distanceY = e.clientY - centerY;

        gsap.to(button, {
          x: distanceX * 0.2,
          y: distanceY * 0.2,
          duration: 0.4,
          ease: 'power2.out'
        });

        if(icon) {
          gsap.to(icon, {
            x: distanceX * 0.4,
            y: distanceY * 0.4,
            duration: 0.4,
            ease: 'power2.out'
          });
        }
      };

      const onMouseLeave = () => {
        gsap.to(button, {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: 'elastic.out(1, 0.3)'
        });
        if(icon) {
          gsap.to(icon, {
            x: 0,
            y: 0,
            duration: 0.6,
            ease: 'elastic.out(1, 0.3)'
          });
        }
      };

      button.addEventListener('mousemove', onMouseMove);
      button.addEventListener('mouseleave', onMouseLeave);

      return () => {
        button.removeEventListener('mousemove', onMouseMove);
        button.removeEventListener('mouseleave', onMouseLeave);
      };
    };

    const cleanupChat = attachMagneticEffect(btnChatRef.current);
    const cleanupMenu = attachMagneticEffect(btnMenuRef.current);

    return () => {
      cleanupChat();
      cleanupMenu();
    };
  }, []);

  return (
    <header className="header">
      <a href="/" className="header-logo">
        sohub
      </a>

      <div className="header-actions">
        <a href="/contact" className="btn-chat magnetic" ref={btnChatRef}>
          <span className="btn-text">CHAT WITH SOHUB</span>
          <div className="btn-icon-wrapper btn-icon-anim">
            <span className="btn-icon-normal">
              <MessageSquare size={14} color="#0c1016" strokeWidth={2.5} />
            </span>
            <span className="btn-icon-hover">
              <MessageSquare size={14} color="#0c1016" strokeWidth={2.5} />
            </span>
          </div>
        </a>

        <button className="btn-menu magnetic" ref={btnMenuRef} onClick={onToggleMenu}>
          <span className="btn-text">
            <span className="btn-text-slider">
              <span className={`btn-text-item ${!isMenuOpen ? 'active' : ''}`}>MENU</span>
              <span className={`btn-text-item ${isMenuOpen ? 'active' : ''}`}>CLOSE</span>
            </span>
          </span>
          <div className="btn-icon-wrapper dark-icon btn-icon-anim">
            <span className="btn-icon-normal">
              {isMenuOpen ? <X size={14} color="#f0f6f8" strokeWidth={3} /> : <MoreVertical size={14} color="#f0f6f8" strokeWidth={3} />}
            </span>
          </div>
        </button>
      </div>
    </header>
  );
}
