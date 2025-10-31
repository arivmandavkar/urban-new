import React from 'react';
import { Link } from 'react-router-dom';
import { Sprout, Users, BookOpen, ArrowRight } from 'lucide-react';

const Conclusion = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Get Involved</h1>
        <p className="page-subtitle">
          Start your urban farming journey today and join the movement
        </p>
      </div>

      <section className="content-section">
        <div className="conclusion-intro">
          <p className="conclusion-text">
            Urban farming and home gardening represent more than just a hobby - they're powerful tools for creating sustainable, resilient, and connected communities. Whether you have a sprawling rooftop or just a sunny windowsill, you have the power to grow food, improve your environment, and inspire others.
          </p>
          <p className="conclusion-text">
            The journey from seed to harvest teaches patience, resilience, and the joy of nurturing life. Every tomato you grow, every herb you harvest, and every meal you create from your garden strengthens your connection to the natural world and the food that sustains you.
          </p>
        </div>

        <div className="action-cards">
          <div className="action-card">
            <div className="action-icon">
              <Sprout size={48} />
            </div>
            <h2 className="action-heading">Start Your Own Garden</h2>
            <p className="action-text">
              Don't wait for the perfect setup or ideal conditions. Start small with a few herbs on your windowsill or vegetables in containers on your balcony. Learn by doing, embrace mistakes as learning opportunities, and expand as you gain confidence.
            </p>
            <div className="action-steps">
              <h3 className="steps-title">Quick Start Steps:</h3>
              <ol className="steps-list">
                <li>Assess your available space and sunlight</li>
                <li>Choose 2-3 easy plants to start (herbs, lettuce, cherry tomatoes)</li>
                <li>Gather basic supplies (containers, soil, seeds)</li>
                <li>Plant and establish a simple care routine</li>
                <li>Document your progress and learn from experience</li>
              </ol>
            </div>
            <div className="action-buttons">
              <Link to="/getting-started" className="btn-primary">
                View Getting Started Guide
                <ArrowRight size={20} />
              </Link>
              <Link to="/types" className="btn-secondary">
                Explore Growing Methods
              </Link>
            </div>
          </div>

          <div className="action-card">
            <div className="action-icon">
              <Users size={48} />
            </div>
            <h2 className="action-heading">Join Community Gardening Projects</h2>
            <p className="action-text">
              Community gardens amplify individual efforts and create powerful social bonds. Whether you join an existing garden or help start a new one, collective gardening multiplies impact while dividing work. You'll learn from experienced gardeners, share resources, and contribute to neighborhood transformation.
            </p>
            <div className="action-benefits">
              <h3 className="benefits-title">Community Garden Benefits:</h3>
              <ul className="benefits-list">
                <li><strong>Shared Knowledge:</strong> Learn from experienced gardeners and share your discoveries</li>
                <li><strong>Resource Pooling:</strong> Access to tools, water, and supplies without individual investment</li>
                <li><strong>Social Connection:</strong> Build friendships with neighbors who share your interests</li>
                <li><strong>Larger Growing Space:</strong> Grow crops that need more room than home allows</li>
                <li><strong>Community Impact:</strong> Beautify neighborhoods and improve food access</li>
              </ul>
            </div>
            <div className="action-how-to">
              <h3 className="how-to-title">How to Get Involved:</h3>
              <ol className="how-to-list">
                <li>Search online for community gardens in your area</li>
                <li>Contact your local parks department or cooperative extension</li>
                <li>Visit nearby gardens during open hours to meet members</li>
                <li>Attend organizational meetings or volunteer days</li>
                <li>Consider starting a garden in your neighborhood if none exist</li>
              </ol>
            </div>
          </div>

          <div className="action-card">
            <div className="action-icon">
              <BookOpen size={48} />
            </div>
            <h2 className="action-heading">Share Knowledge and Inspire Others</h2>
            <p className="action-text">
              Your urban farming journey can inspire and empower others. Share your successes, failures, and lessons learned. Teach children about where food comes from. Give surplus produce to neighbors. Post photos of your garden on social media. Every action creates ripples that extend far beyond your own garden beds.
            </p>
            <div className="action-ways">
              <h3 className="ways-title">Ways to Share and Inspire:</h3>
              <ul className="ways-list">
                <li><strong>Document Your Journey:</strong> Share photos and updates on social media to inspire others</li>
                <li><strong>Give Surplus Produce:</strong> Share harvests with neighbors, food banks, or community centers</li>
                <li><strong>Teach Others:</strong> Offer to help friends and family start their own gardens</li>
                <li><strong>Host Garden Tours:</strong> Invite neighbors to see your space and learn from your experience</li>
                <li><strong>Start a Seed Library:</strong> Save and share seeds with your community</li>
                <li><strong>Organize Workshops:</strong> Teach specific skills like composting or container gardening</li>
                <li><strong>Volunteer:</strong> Help at community gardens or urban farming organizations</li>
                <li><strong>Advocate:</strong> Support policies that enable urban agriculture in your city</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="final-message">
          <h2 className="final-heading">Your Garden Awaits</h2>
          <p className="final-text">
            The best time to start your urban farming journey was yesterday. The second best time is today. You don't need to be an expert, have a large space, or wait for perfect conditions. Start where you are with what you have. Plant a seed. Water it. Watch it grow. In doing so, you'll grow too.
          </p>
          <p className="final-text">
            Urban farming is more than cultivating plants - it's cultivating hope, resilience, and connection. It's taking small actions that lead to big changes. It's proving that sustainability isn't just possible in cities, it's thriving.
          </p>
          <p className="final-text">
            Join thousands of urban farmers worldwide who are transforming concrete jungles into abundant gardens. Your journey starts with a single seed. What will you grow?
          </p>
          <div className="final-cta">
            <Link to="/getting-started" className="btn-primary btn-large">
              Start Your Garden Today
              <ArrowRight size={24} />
            </Link>
          </div>
        </div>

        <div className="quote-section">
          <blockquote className="quote">
            "The glory of gardening: hands in the dirt, head in the sun, heart with nature. To nurture a garden is to feed not just the body, but the soul."
          </blockquote>
          <p className="quote-author">- Alfred Austin</p>
        </div>
      </section>
    </div>
  );
};

export default Conclusion;
