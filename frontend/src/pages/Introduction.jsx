import React from 'react';
import { Sprout, Target, CheckCircle } from 'lucide-react';

const Introduction = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Introduction to Urban Farming</h1>
        <p className="page-subtitle">
          Discover the transformative power of growing food in urban environments
        </p>
      </div>

      <section className="content-section">
        <div className="content-card">
          <div className="content-icon">
            <Sprout size={40} />
          </div>
          <h2 className="content-heading">What is Urban Farming?</h2>
          <p className="content-text">
            Urban farming refers to the practice of cultivating, processing, and distributing food in or around urban areas. It includes various methods such as rooftop gardens, vertical farms, community gardens, and hydroponic systems. Urban farming transforms underutilized spaces into productive agricultural areas, bringing food production closer to consumers.
          </p>
          <p className="content-text">
            Home gardening is a subset of urban farming focused on growing plants in residential spaces like balconies, backyards, terraces, and even indoor areas. It empowers individuals to take control of their food sources while beautifying their living spaces.
          </p>
        </div>

        <div className="content-card">
          <div className="content-icon">
            <Target size={40} />
          </div>
          <h2 className="content-heading">Importance in Modern Urban Life</h2>
          <div className="importance-grid">
            <div className="importance-item">
              <h3 className="importance-title">Food Security</h3>
              <p className="importance-text">
                Provides reliable access to fresh, nutritious food in densely populated areas where traditional agriculture is limited.
              </p>
            </div>
            <div className="importance-item">
              <h3 className="importance-title">Environmental Impact</h3>
              <p className="importance-text">
                Reduces food miles, decreases carbon emissions from transportation, and helps combat urban heat islands.
              </p>
            </div>
            <div className="importance-item">
              <h3 className="importance-title">Urban Resilience</h3>
              <p className="importance-text">
                Strengthens cities' ability to withstand food supply disruptions and climate-related challenges.
              </p>
            </div>
            <div className="importance-item">
              <h3 className="importance-title">Education</h3>
              <p className="importance-text">
                Teaches valuable skills about food production, sustainability, and connection to nature.
              </p>
            </div>
          </div>
        </div>

        <div className="content-card">
          <div className="content-icon">
            <CheckCircle size={40} />
          </div>
          <h2 className="content-heading">Key Benefits</h2>
          <div className="benefits-list">
            <div className="benefit-item">
              <CheckCircle className="benefit-icon" size={24} />
              <div>
                <h3 className="benefit-title">Enhanced Food Security</h3>
                <p className="benefit-text">Direct access to fresh produce reduces dependency on external food supply chains.</p>
              </div>
            </div>
            <div className="benefit-item">
              <CheckCircle className="benefit-icon" size={24} />
              <div>
                <h3 className="benefit-title">Environmental Sustainability</h3>
                <p className="benefit-text">Reduces carbon footprint, improves air quality, and promotes biodiversity in urban areas.</p>
              </div>
            </div>
            <div className="benefit-item">
              <CheckCircle className="benefit-icon" size={24} />
              <div>
                <h3 className="benefit-title">Mental Well-being</h3>
                <p className="benefit-text">Gardening activities reduce stress, anxiety, and improve overall mental health.</p>
              </div>
            </div>
            <div className="benefit-item">
              <CheckCircle className="benefit-icon" size={24} />
              <div>
                <h3 className="benefit-title">Community Connection</h3>
                <p className="benefit-text">Shared gardens and farming projects foster social bonds and community engagement.</p>
              </div>
            </div>
            <div className="benefit-item">
              <CheckCircle className="benefit-icon" size={24} />
              <div>
                <h3 className="benefit-title">Economic Savings</h3>
                <p className="benefit-text">Growing your own food significantly reduces grocery expenses over time.</p>
              </div>
            </div>
            <div className="benefit-item">
              <CheckCircle className="benefit-icon" size={24} />
              <div>
                <h3 className="benefit-title">Physical Activity</h3>
                <p className="benefit-text">Gardening provides regular, moderate exercise that improves physical fitness.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Introduction;
