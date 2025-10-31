import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Heart, TrendingUp, Users } from 'lucide-react';

const Home = () => {
  return (
    <div className="page-home">
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Urban Farming &<br />Home Gardening
            </h1>
            <p className="hero-subtitle">
              Transform your urban space into a thriving green oasis. Learn sustainable farming techniques for modern city living.
            </p>
            <div className="hero-buttons">
              <Link to="/getting-started" className="btn-primary">
                Get Started
                <ArrowRight size={20} />
              </Link>
              <Link to="/introduction" className="btn-secondary">
                Learn More
              </Link>
            </div>
          </div>
          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1529313780224-1a12b68bed16"
              alt="Urban farming with organized leafy greens"
              className="hero-img"
            />
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="features-container">
          <h2 className="section-title">Why Urban Farming Matters</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <Leaf size={32} />
              </div>
              <h3 className="feature-title">Sustainability</h3>
              <p className="feature-description">
                Reduce your carbon footprint and contribute to environmental conservation through local food production.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <Heart size={32} />
              </div>
              <h3 className="feature-title">Health & Wellness</h3>
              <p className="feature-description">
                Grow fresh, organic produce and improve mental well-being through therapeutic gardening activities.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <TrendingUp size={32} />
              </div>
              <h3 className="feature-title">Economic Benefits</h3>
              <p className="feature-description">
                Save money on groceries and create potential income opportunities through urban agriculture.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <Users size={32} />
              </div>
              <h3 className="feature-title">Community Building</h3>
              <p className="feature-description">
                Connect with neighbors and strengthen community bonds through shared gardening spaces.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-container">
          <h2 className="cta-title">Ready to Start Your Garden?</h2>
          <p className="cta-text">
            Whether you have a balcony, rooftop, or just a windowsill, you can grow your own food. Explore our comprehensive guides and start your urban farming journey today.
          </p>
          <Link to="/types" className="btn-primary btn-large">
            Explore Growing Methods
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
