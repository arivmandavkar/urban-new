import React from 'react';
import { Mountain, Droplet, Bug, Calendar } from 'lucide-react';

const PlantCare = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Plant Care & Maintenance</h1>
        <p className="page-subtitle">
          Essential practices to keep your urban garden thriving
        </p>
      </div>

      <section className="content-section">
        <div className="care-card">
          <div className="care-icon">
            <Mountain size={40} />
          </div>
          <h2 className="care-heading">Soil Preparation and Composting Basics</h2>
          <div className="care-content">
            <h3 className="care-subtitle">Soil Preparation:</h3>
            <p className="care-text">
              Quality soil is the foundation of successful gardening. For container gardens, use a well-draining potting mix designed for vegetables and herbs. Avoid using garden soil alone, as it compacts in containers and impedes drainage.
            </p>
            <div className="soil-tips">
              <h4 className="tips-title">Ideal Soil Mix Recipe:</h4>
              <ul className="tips-list">
                <li>40% quality potting soil or compost</li>
                <li>30% coconut coir or peat moss (moisture retention)</li>
                <li>20% perlite or vermiculite (drainage)</li>
                <li>10% compost or worm castings (nutrients)</li>
              </ul>
            </div>
            <h3 className="care-subtitle">Composting Basics:</h3>
            <p className="care-text">
              Composting transforms kitchen scraps and yard waste into nutrient-rich soil amendment. Even in small urban spaces, you can compost using compact bins or worm composting (vermicomposting).
            </p>
            <div className="compost-sections">
              <div className="compost-section">
                <h4 className="section-title">What to Compost (Green Materials):</h4>
                <ul className="section-list">
                  <li>Fruit and vegetable scraps</li>
                  <li>Coffee grounds and filters</li>
                  <li>Tea bags</li>
                  <li>Grass clippings</li>
                  <li>Plant trimmings</li>
                </ul>
              </div>
              <div className="compost-section">
                <h4 className="section-title">What to Compost (Brown Materials):</h4>
                <ul className="section-list">
                  <li>Dry leaves</li>
                  <li>Shredded newspaper</li>
                  <li>Cardboard</li>
                  <li>Sawdust</li>
                  <li>Straw or hay</li>
                </ul>
              </div>
              <div className="compost-section">
                <h4 className="section-title">Avoid Composting:</h4>
                <ul className="section-list">
                  <li>Meat, fish, or bones</li>
                  <li>Dairy products</li>
                  <li>Oily foods</li>
                  <li>Pet waste</li>
                  <li>Diseased plants</li>
                </ul>
              </div>
            </div>
            <p className="care-text">
              <strong>Quick Tip:</strong> Maintain a 3:1 ratio of brown to green materials. Turn your compost weekly and keep it moist like a wrung-out sponge. Compost is ready when it's dark, crumbly, and smells earthy (typically 2-6 months).
            </p>
          </div>
        </div>

        <div className="care-card">
          <div className="care-icon">
            <Droplet size={40} />
          </div>
          <h2 className="care-heading">Watering Techniques and Irrigation Options</h2>
          <div className="care-content">
            <h3 className="care-subtitle">Watering Best Practices:</h3>
            <ul className="care-list">
              <li><strong>Water deeply but infrequently:</strong> Encourages deep root growth rather than shallow roots</li>
              <li><strong>Water in the morning:</strong> Reduces disease risk and water loss through evaporation</li>
              <li><strong>Water the soil, not the leaves:</strong> Prevents fungal diseases and sunburn</li>
              <li><strong>Check soil moisture:</strong> Stick finger 1-2 inches into soil; water if dry</li>
              <li><strong>Adjust for weather:</strong> Water more in hot, dry weather; less during cool, humid periods</li>
            </ul>
            <h3 className="care-subtitle">Signs of Watering Issues:</h3>
            <div className="watering-issues">
              <div className="issue-item">
                <h4 className="issue-title">Underwatering:</h4>
                <p className="issue-text">Wilting, dry/crispy leaves, slow growth, soil pulling away from container edges</p>
              </div>
              <div className="issue-item">
                <h4 className="issue-title">Overwatering:</h4>
                <p className="issue-text">Yellow leaves, root rot, mold on soil surface, perpetually wet soil</p>
              </div>
            </div>
            <h3 className="care-subtitle">Irrigation Options for Urban Gardens:</h3>
            <div className="irrigation-options">
              <div className="option-card">
                <h4 className="option-title">Drip Irrigation</h4>
                <p className="option-text">Slow, steady water delivery directly to roots. Highly efficient and water-conserving. Ideal for container gardens and can be automated with timers.</p>
              </div>
              <div className="option-card">
                <h4 className="option-title">Self-Watering Containers</h4>
                <p className="option-text">Built-in reservoir provides consistent moisture. Reduces watering frequency. Perfect for busy gardeners or those who travel.</p>
              </div>
              <div className="option-card">
                <h4 className="option-title">Soaker Hoses</h4>
                <p className="option-text">Porous hoses that seep water along their length. Good for raised beds and multiple containers. More affordable than drip systems.</p>
              </div>
              <div className="option-card">
                <h4 className="option-title">Bottle Irrigation</h4>
                <p className="option-text">DIY method using plastic bottles with holes. Provides slow water release. Budget-friendly option for small gardens.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="care-card">
          <div className="care-icon">
            <Bug size={40} />
          </div>
          <h2 className="care-heading">Natural Pest and Disease Management</h2>
          <div className="care-content">
            <h3 className="care-subtitle">Prevention Strategies:</h3>
            <ul className="care-list">
              <li><strong>Choose disease-resistant varieties:</strong> Look for this information on seed packets</li>
              <li><strong>Ensure good air circulation:</strong> Don't overcrowd plants</li>
              <li><strong>Practice crop rotation:</strong> Don't plant same family in same container consecutively</li>
              <li><strong>Remove affected plants promptly:</strong> Prevents spread to healthy plants</li>
              <li><strong>Keep garden clean:</strong> Remove dead leaves and debris regularly</li>
              <li><strong>Encourage beneficial insects:</strong> Ladybugs, lacewings, and predatory wasps</li>
            </ul>
            <h3 className="care-subtitle">Natural Pest Control Methods:</h3>
            <div className="pest-methods">
              <div className="method-item">
                <h4 className="method-title">Companion Planting</h4>
                <p className="method-text">Marigolds repel aphids; basil deters thrips and flies; nasturtiums act as trap crops for aphids.</p>
              </div>
              <div className="method-item">
                <h4 className="method-title">Physical Barriers</h4>
                <p className="method-text">Row covers protect from flying insects; copper tape deters slugs and snails; netting keeps birds away.</p>
              </div>
              <div className="method-item">
                <h4 className="method-title">Natural Sprays</h4>
                <p className="method-text">Neem oil for various pests; soap spray for soft-bodied insects; garlic spray as general repellent.</p>
              </div>
              <div className="method-item">
                <h4 className="method-title">Manual Removal</h4>
                <p className="method-text">Hand-pick larger pests like caterpillars and beetles; use strong water spray to dislodge aphids and mites.</p>
              </div>
            </div>
            <h3 className="care-subtitle">Common Diseases and Solutions:</h3>
            <div className="disease-solutions">
              <div className="disease-item">
                <h4 className="disease-title">Powdery Mildew:</h4>
                <p className="disease-text"><strong>Symptoms:</strong> White powdery coating on leaves<br/><strong>Solution:</strong> Improve air circulation, spray with baking soda solution (1 tbsp per gallon water)</p>
              </div>
              <div className="disease-item">
                <h4 className="disease-title">Blight:</h4>
                <p className="disease-text"><strong>Symptoms:</strong> Brown spots, wilting, decay<br/><strong>Solution:</strong> Remove affected parts, avoid overhead watering, ensure good drainage</p>
              </div>
              <div className="disease-item">
                <h4 className="disease-title">Root Rot:</h4>
                <p className="disease-text"><strong>Symptoms:</strong> Yellowing, wilting despite moist soil<br/><strong>Solution:</strong> Improve drainage, reduce watering, repot in fresh soil if caught early</p>
              </div>
            </div>
          </div>
        </div>

        <div className="care-card">
          <div className="care-icon">
            <Calendar size={40} />
          </div>
          <h2 className="care-heading">Seasonal Care Tips and Harvesting</h2>
          <div className="care-content">
            <h3 className="care-subtitle">Spring (March-May):</h3>
            <ul className="care-list">
              <li>Start seeds indoors 6-8 weeks before last frost</li>
              <li>Clean and prepare containers from winter storage</li>
              <li>Plant cool-season crops (lettuce, peas, spinach)</li>
              <li>Begin fertilizing as plants start active growth</li>
            </ul>
            <h3 className="care-subtitle">Summer (June-August):</h3>
            <ul className="care-list">
              <li>Water more frequently due to heat and evaporation</li>
              <li>Provide shade for heat-sensitive plants during peak afternoon</li>
              <li>Harvest regularly to encourage continued production</li>
              <li>Watch for pest activity and address promptly</li>
              <li>Mulch to retain moisture and regulate soil temperature</li>
            </ul>
            <h3 className="care-subtitle">Fall (September-November):</h3>
            <ul className="care-list">
              <li>Plant cool-season crops for fall harvest</li>
              <li>Reduce fertilizing as plant growth slows</li>
              <li>Collect seeds from mature plants for next season</li>
              <li>Prepare tender plants for indoor overwintering</li>
            </ul>
            <h3 className="care-subtitle">Winter (December-February):</h3>
            <ul className="care-list">
              <li>Protect containers from freezing (move indoors or insulate)</li>
              <li>Reduce watering significantly as plants are dormant</li>
              <li>Grow cold-hardy greens or indoor herbs</li>
              <li>Plan next season's garden and order seeds</li>
            </ul>
            <h3 className="care-subtitle">Harvesting Guidelines:</h3>
            <div className="harvest-tips">
              <div className="harvest-item">
                <h4 className="harvest-title">Herbs:</h4>
                <p className="harvest-text">Harvest in the morning after dew dries. Cut stems, not just leaves. Never remove more than 1/3 of the plant at once.</p>
              </div>
              <div className="harvest-item">
                <h4 className="harvest-title">Leafy Greens:</h4>
                <p className="harvest-text">Pick outer leaves first, allowing center to continue growing. Harvest in cool morning hours for best flavor.</p>
              </div>
              <div className="harvest-item">
                <h4 className="harvest-title">Tomatoes:</h4>
                <p className="harvest-text">Pick when fully colored but still firm. Twist gently or use scissors to avoid damaging plant.</p>
              </div>
              <div className="harvest-item">
                <h4 className="harvest-title">Peppers:</h4>
                <p className="harvest-text">Can be harvested green or wait for full color. Cut from plant with scissors to avoid breaking branches.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PlantCare;
