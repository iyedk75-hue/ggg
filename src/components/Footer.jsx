import React from 'react';

const navLinks = [
  { name: 'Home', url: '/' },
  { name: 'Studio', url: '/studio' },
  { name: 'Work', url: '/work' },
  { name: 'Contact', url: '/contact' }
];

const socialLinks = [
  { name: 'Instagram', url: '#' },
  { name: 'LinkedIn', url: '#' },
  { name: 'Behance', url: '#' },
  { name: 'Dribbble', url: '#' }
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="/" className="footer-logo">sohub</a>
            <p className="footer-tagline">
              Creative Digital Experiences
            </p>
          </div>

          <div className="footer-columns">
            <div className="footer-col">
              <h4 className="footer-col-title">Pages</h4>
              <nav className="footer-nav">
                {navLinks.map(link => (
                  <a key={link.name} href={link.url} className="footer-link">
                    {link.name}
                  </a>
                ))}
              </nav>
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">Socials</h4>
              <nav className="footer-nav">
                {socialLinks.map(link => (
                  <a
                    key={link.name}
                    href={link.url}
                    className="footer-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.name}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} SOHub Digital. All rights reserved.
          </p>
          <p className="footer-credit">
            Designed &amp; Developed by SOHub
          </p>
        </div>
      </div>
    </footer>
  );
}
