import React from 'react';
import { Award, MapPin, TrendingUp } from 'lucide-react';
import { successStories } from '../mock';

const SuccessStories = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Success Stories & Examples</h1>
        <p className="page-subtitle">
          Be inspired by thriving urban farms and gardens around the world
        </p>
      </div>

      <section className="content-section">
        <div className="intro-card">
          <p className="intro-text">
            Urban farming is transforming cities worldwide, from small balcony gardens to large-scale rooftop farms. These success stories demonstrate that with creativity, dedication, and the right techniques, anyone can contribute to a more sustainable and food-secure future. Each example offers valuable lessons and inspiration for your own urban farming journey.
          </p>
        </div>

        <div className="stories-grid">
          {successStories.map((story) => (
            <div key={story.id} className="story-card">
              <div className="story-header">
                <Award className="story-award-icon" size={32} />
                <h2 className="story-title">{story.title}</h2>
              </div>
              <p className="story-description">{story.description}</p>
              <div className="story-meta">
                <div className="story-meta-item">
                  <MapPin size={18} />
                  <span>{story.location}</span>
                </div>
                <div className="story-meta-item">
                  <TrendingUp size={18} />
                  <span>{story.impact}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="detailed-stories">
          <div className="detailed-story-card">
            <div className="story-image">
              <img
                src="https://images.unsplash.com/photo-1536260454352-a931acd0c989"
                alt="Organized vertical garden layout"
                className="story-img"
              />
            </div>
            <div className="story-content">
              <h2 className="story-heading">Brooklyn Grange Rooftop Farm</h2>
              <p className="story-text">
                Located atop buildings in Brooklyn and Queens, Brooklyn Grange operates the world's largest rooftop soil farms spanning 5.6 acres across three locations. Founded in 2010, they've produced over one million pounds of organic produce while providing environmental benefits like stormwater management and urban heat mitigation.
              </p>
              <h3 className="story-subheading">Key Success Factors:</h3>
              <ul className="story-list">
                <li><strong>Intensive production methods:</strong> Maximizing yield per square foot through succession planting and intercropping</li>
                <li><strong>Multiple revenue streams:</strong> Farm sales, CSA programs, events venue, and educational workshops</li>
                <li><strong>Community focus:</strong> Providing local, fresh produce while creating green community spaces</li>
                <li><strong>Environmental services:</strong> Managing over 2 million gallons of stormwater runoff annually</li>
                <li><strong>Education outreach:</strong> Teaching thousands of people about sustainable urban agriculture</li>
              </ul>
              <p className="story-text">
                <strong>Lesson for home gardeners:</strong> Even small rooftop or balcony spaces can be highly productive with intensive methods. Focus on high-value crops and succession planting to maximize your space.
              </p>
            </div>
          </div>

          <div className="detailed-story-card">
            <div className="story-content">
              <h2 className="story-heading">Pasona Urban Farm - Tokyo</h2>
              <p className="story-text">
                This innovative office building integrates agriculture throughout its nine floors, with over 43,000 square feet dedicated to growing more than 200 species of plants. Employees tend the gardens, harvest produce for the company cafeteria, and work alongside greenery that improves air quality and well-being.
              </p>
              <h3 className="story-subheading">Key Success Factors:</h3>
              <ul className="story-list">
                <li><strong>Integrated design:</strong> Agriculture incorporated into building architecture from the start</li>
                <li><strong>Multiple growing methods:</strong> Soil-based, hydroponic, and aquaponic systems in different areas</li>
                <li><strong>Employee engagement:</strong> Workers participate in planting, care, and harvest activities</li>
                <li><strong>Technology integration:</strong> Automated climate control and lighting systems optimize growth</li>
                <li><strong>Biophilic design:</strong> Plants visible from workspaces improve employee productivity and happiness</li>
              </ul>
              <p className="story-text">
                <strong>Lesson for home gardeners:</strong> Integrate food production into living spaces. Herbs on kitchen counters, vertical gardens in living rooms, and edible landscaping blur boundaries between growing and living spaces.
              </p>
            </div>
            <div className="story-image">
              <img
                src="https://images.unsplash.com/photo-1659103874401-279c2c316afc"
                alt="Modern vertical forest building"
                className="story-img"
              />
            </div>
          </div>

          <div className="detailed-story-card">
            <div className="story-image">
              <img
                src="https://images.unsplash.com/photo-1529313780224-1a12b68bed16"
                alt="Organized urban farming rows"
                className="story-img"
              />
            </div>
            <div className="story-content">
              <h2 className="story-heading">Incredible Edible Todmorden</h2>
              <p className="story-text">
                This grassroots community movement in a small English town transformed unused public spaces into productive food gardens. Starting with a few planters outside the health center in 2008, the initiative spread to over 70 community gardens, with food growing everywhere from the police station to canal paths.
              </p>
              <h3 className="story-subheading">Key Success Factors:</h3>
              <ul className="story-list">
                <li><strong>Community ownership:</strong> Volunteers manage gardens with no top-down control</li>
                <li><strong>Generous sharing:</strong> "Help yourself" approach builds trust and breaks down barriers</li>
                <li><strong>Education integration:</strong> Schools incorporate growing food into curriculum</li>
                <li><strong>Economic impact:</strong> Increased tourism and local food business growth</li>
                <li><strong>Inclusive participation:</strong> Open to everyone regardless of experience or background</li>
              </ul>
              <p className="story-text">
                <strong>Lesson for home gardeners:</strong> Share your harvest and knowledge with neighbors. Small acts of generosity create ripple effects, potentially inspiring community-wide gardening movements. Connect with others for support and shared learning.
              </p>
            </div>
          </div>

          <div className="detailed-story-card">
            <div className="story-content">
              <h2 className="story-heading">Singapore's Sky Greens</h2>
              <p className="story-text">
                Sky Greens pioneered the world's first commercial vertical farm using a patented hydraulic-driven rotating system powered by water and gravity. This low-carbon innovation produces one ton of fresh vegetables daily using minimal energy, addressing Singapore's food security needs in a land-scarce nation where only 1% of land is available for farming.
              </p>
              <h3 className="story-subheading">Key Success Factors:</h3>
              <ul className="story-list">
                <li><strong>Innovative technology:</strong> Low-energy hydraulic system rotates plants for even light exposure</li>
                <li><strong>Space efficiency:</strong> Vertical systems produce 10 times more than traditional farms per square foot</li>
                <li><strong>Water conservation:</strong> Closed-loop system uses 95% less water than conventional farming</li>
                <li><strong>Government support:</strong> Policies supporting urban agriculture and food security</li>
                <li><strong>Market focus:</strong> Supplying fresh produce to local supermarkets and consumers</li>
              </ul>
              <p className="story-text">
                <strong>Lesson for home gardeners:</strong> Vertical growing dramatically increases productivity in limited space. Even simple DIY vertical systems (stacked containers, tower gardens, wall planters) can multiply your growing area without expanding your footprint.
              </p>
            </div>
          </div>
        </div>

        <div className="takeaway-card">
          <h2 className="takeaway-heading">Common Threads in Success</h2>
          <p className="takeaway-text">
            These diverse examples share key characteristics that contribute to their success and offer valuable lessons for gardeners at any scale:
          </p>
          <div className="takeaway-grid">
            <div className="takeaway-item">
              <h3 className="takeaway-title">Start Small, Think Big</h3>
              <p className="takeaway-description">Most successful projects began modestly and expanded over time. Don't wait for perfect conditions - start with what you have.</p>
            </div>
            <div className="takeaway-item">
              <h3 className="takeaway-title">Community Matters</h3>
              <p className="takeaway-description">Whether formal organizations or informal sharing with neighbors, community support amplifies individual efforts and creates resilience.</p>
            </div>
            <div className="takeaway-item">
              <h3 className="takeaway-title">Innovation Solves Constraints</h3>
              <p className="takeaway-description">Limited space, water, or sunlight become opportunities for creative solutions rather than insurmountable obstacles.</p>
            </div>
            <div className="takeaway-item">
              <h3 className="takeaway-title">Multiple Benefits</h3>
              <p className="takeaway-description">Successful urban farms provide more than food - they offer environmental, social, economic, and health benefits to communities.</p>
            </div>
            <div className="takeaway-item">
              <h3 className="takeaway-title">Education and Sharing</h3>
              <p className="takeaway-description">Teaching others and sharing knowledge creates lasting impact beyond immediate harvests, multiplying success throughout communities.</p>
            </div>
            <div className="takeaway-item">
              <h3 className="takeaway-title">Persistence Pays Off</h3>
              <p className="takeaway-description">Most successful projects faced initial challenges and setbacks but persisted, learning and adapting along the way.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SuccessStories;
