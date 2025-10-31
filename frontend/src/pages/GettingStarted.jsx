import React from 'react';
import { Map, Sprout, Wrench, Footprints, CheckSquare } from 'lucide-react';

const GettingStarted = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Getting Started Guide</h1>
        <p className="page-subtitle">
          Your step-by-step journey to creating your first urban garden
        </p>
      </div>

      <section className="content-section">
        <div className="guide-card">
          <div className="guide-icon">
            <Map size={40} />
          </div>
          <h2 className="guide-heading">Plan Your Garden Based on Available Space</h2>
          <div className="guide-content">
            <h3 className="guide-subtitle">Assess Your Space:</h3>
            <ul className="guide-list">
              <li><strong>Measure available area:</strong> Note dimensions of balconies, patios, or windowsills</li>
              <li><strong>Evaluate sunlight:</strong> Observe sun patterns throughout the day (most vegetables need 6-8 hours)</li>
              <li><strong>Check weight capacity:</strong> Important for rooftop and balcony gardens</li>
              <li><strong>Consider access to water:</strong> Proximity to water source affects maintenance ease</li>
              <li><strong>Assess wind exposure:</strong> Strong winds may require windbreaks or sturdier containers</li>
            </ul>
            <h3 className="guide-subtitle">Space-Specific Planning:</h3>
            <div className="planning-grid">
              <div className="planning-item">
                <h4 className="planning-title">Small Spaces (Windowsill, Small Balcony)</h4>
                <p className="planning-text">Focus on herbs and microgreens in small containers</p>
              </div>
              <div className="planning-item">
                <h4 className="planning-title">Medium Spaces (Balcony, Patio)</h4>
                <p className="planning-text">Combine containers and vertical systems for variety</p>
              </div>
              <div className="planning-item">
                <h4 className="planning-title">Large Spaces (Rooftop, Backyard)</h4>
                <p className="planning-text">Mix raised beds, containers, and vertical structures</p>
              </div>
            </div>
          </div>
        </div>

        <div className="guide-card">
          <div className="guide-icon">
            <Sprout size={40} />
          </div>
          <h2 className="guide-heading">Choosing Suitable Plants</h2>
          <div className="guide-content">
            <h3 className="guide-subtitle">Factors to Consider:</h3>
            <ul className="guide-list">
              <li><strong>Climate and season:</strong> Choose plants appropriate for your local climate</li>
              <li><strong>Available sunlight:</strong> Match plants to light conditions (full sun, partial shade, shade)</li>
              <li><strong>Space requirements:</strong> Consider mature plant size</li>
              <li><strong>Growing time:</strong> Start with fast-growing plants for early success</li>
              <li><strong>Your preferences:</strong> Grow what you and your family will actually eat</li>
            </ul>
            <h3 className="guide-subtitle">Beginner-Friendly Plants:</h3>
            <div className="plant-categories">
              <div className="plant-category">
                <h4 className="category-title">Easy Herbs:</h4>
                <p className="category-text">Basil, mint, parsley, chives, cilantro</p>
              </div>
              <div className="plant-category">
                <h4 className="category-title">Quick Vegetables:</h4>
                <p className="category-text">Lettuce, radishes, spinach, green onions</p>
              </div>
              <div className="plant-category">
                <h4 className="category-title">Productive Plants:</h4>
                <p className="category-text">Cherry tomatoes, peppers, zucchini</p>
              </div>
              <div className="plant-category">
                <h4 className="category-title">Low-Light Options:</h4>
                <p className="category-text">Lettuce, spinach, herbs, microgreens</p>
              </div>
            </div>
          </div>
        </div>

        <div className="guide-card">
          <div className="guide-icon">
            <Wrench size={40} />
          </div>
          <h2 className="guide-heading">Tools and Materials Needed</h2>
          <div className="guide-content">
            <h3 className="guide-subtitle">Essential Tools:</h3>
            <div className="tools-grid">
              <div className="tool-item">
                <CheckSquare className="tool-icon" size={20} />
                <span><strong>Hand trowel:</strong> For digging and planting</span>
              </div>
              <div className="tool-item">
                <CheckSquare className="tool-icon" size={20} />
                <span><strong>Watering can or hose:</strong> With gentle spray nozzle</span>
              </div>
              <div className="tool-item">
                <CheckSquare className="tool-icon" size={20} />
                <span><strong>Pruning shears:</strong> For trimming and harvesting</span>
              </div>
              <div className="tool-item">
                <CheckSquare className="tool-icon" size={20} />
                <span><strong>Gardening gloves:</strong> Protect hands during work</span>
              </div>
              <div className="tool-item">
                <CheckSquare className="tool-icon" size={20} />
                <span><strong>Small rake or cultivator:</strong> Loosen soil surface</span>
              </div>
              <div className="tool-item">
                <CheckSquare className="tool-icon" size={20} />
                <span><strong>Spray bottle:</strong> For misting and foliar feeding</span>
              </div>
            </div>
            <h3 className="guide-subtitle">Materials Needed:</h3>
            <ul className="guide-list">
              <li><strong>Containers:</strong> With drainage holes, various sizes</li>
              <li><strong>Potting soil:</strong> High-quality, well-draining mix</li>
              <li><strong>Seeds or seedlings:</strong> From reputable sources</li>
              <li><strong>Compost:</strong> For soil enrichment</li>
              <li><strong>Fertilizer:</strong> Organic or slow-release options</li>
              <li><strong>Mulch:</strong> To retain moisture and suppress weeds</li>
              <li><strong>Plant labels:</strong> Track what you've planted</li>
            </ul>
          </div>
        </div>

        <div className="guide-card">
          <div className="guide-icon">
            <Footprints size={40} />
          </div>
          <h2 className="guide-heading">Basic Steps for Planting and Care</h2>
          <div className="steps-container">
            <div className="step-item">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3 className="step-title">Prepare Containers</h3>
                <p className="step-text">Ensure drainage holes exist. Clean containers with soap and water. Add drainage layer (rocks or broken pottery) if needed.</p>
              </div>
            </div>
            <div className="step-item">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3 className="step-title">Fill with Soil</h3>
                <p className="step-text">Use quality potting mix (not garden soil). Fill to 1-2 inches below rim. Mix in compost for nutrients.</p>
              </div>
            </div>
            <div className="step-item">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3 className="step-title">Plant Seeds or Seedlings</h3>
                <p className="step-text">Follow spacing guidelines on seed packets. Plant seeds at proper depth (usually 2-3 times seed width). For seedlings, plant at same depth as original container.</p>
              </div>
            </div>
            <div className="step-item">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3 className="step-title">Water Thoroughly</h3>
                <p className="step-text">Water gently until it drains from bottom. Keep soil consistently moist but not waterlogged. Water more frequently in hot weather.</p>
              </div>
            </div>
            <div className="step-item">
              <div className="step-number">5</div>
              <div className="step-content">
                <h3 className="step-title">Place in Appropriate Light</h3>
                <p className="step-text">Position according to plant needs. Rotate containers periodically for even growth. Protect from extreme weather.</p>
              </div>
            </div>
            <div className="step-item">
              <div className="step-number">6</div>
              <div className="step-content">
                <h3 className="step-title">Monitor and Maintain</h3>
                <p className="step-text">Check daily for water needs. Fertilize every 2-4 weeks. Remove dead leaves and harvest regularly to encourage production.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GettingStarted;
