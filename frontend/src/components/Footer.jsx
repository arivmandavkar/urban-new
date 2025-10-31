import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Mail, MapPin } from 'lucide-react';
import { navigationLinks } from '../mock';

const Footer = () => {
  return (
    <footer className="footer-main">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-section">
            <div className="footer-logo">
              <Leaf className="footer-logo-icon" />
              <span className="footer-logo-text">Urban Garden</span>
            </div>
            <p className="footer-description">
              Empowering urban communities to grow sustainable, healthy food in any space.
            </p>
            <div className="footer-contact">
              <div className="footer-contact-item">
                <Mail size={16} />
                <span>info@urbangarden.edu</span>
              </div>
              <div className="footer-contact-item">
                <MapPin size={16} />
                <span>College Campus, Education Dept.</span>
              </div>
            </div>
          </div>

          <div className="footer-section">
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-links">
              {navigationLinks.slice(0, 5).map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-heading">Resources</h3>
            <ul className="footer-links">
              {navigationLinks.slice(5).map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-heading">Join the Movement</h3>
            <p className="footer-text">
              Start your urban farming journey today and contribute to a sustainable future.
            </p>
            <Link to="/conclusion" className="footer-cta">
              Get Started
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © 2025 Urban Farming & Home Gardening. College Mini Project.
          </p>
          <p className="footer-credits">
            Designed for educational purposes.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
