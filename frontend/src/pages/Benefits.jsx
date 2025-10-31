import React from 'react';
import { Leaf, DollarSign, Users, Heart } from 'lucide-react';

const Benefits = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Benefits of Urban Farming & Home Gardening</h1>
        <p className="page-subtitle">
          Discover the wide-ranging positive impacts of urban agriculture
        </p>
      </div>

      <section className="content-section">
        <div className="benefit-category-card">
          <div className="category-icon">
            <Leaf size={48} />
          </div>
          <h2 className="category-heading">Environmental Benefits</h2>
          <div className="category-content">
            <div className="benefit-detail">
              <h3 className="detail-heading">Reduced Carbon Footprint</h3>
              <p className="detail-text">
                Urban farming dramatically reduces food miles - the distance food travels from farm to plate. Traditional agriculture requires long-distance transportation, refrigeration, and packaging. By growing food locally, you eliminate these carbon-intensive processes. A typical urban garden can reduce carbon emissions equivalent to taking a car off the road for several months per year.
              </p>
            </div>
            <div className="benefit-detail">
              <h3 className="detail-heading">Improved Air Quality</h3>
              <p className="detail-text">
                Plants act as natural air filters, absorbing carbon dioxide and releasing oxygen through photosynthesis. They also capture particulate matter and pollutants from urban air. A single mature tree can absorb up to 48 pounds of CO2 per year. Rooftop and vertical gardens create green lungs in concrete jungles, improving air quality for entire neighborhoods.
              </p>
            </div>
            <div className="benefit-detail">
              <h3 className="detail-heading">Enhanced Biodiversity</h3>
              <p className="detail-text">
                Urban gardens create vital habitats for pollinators like bees, butterflies, and birds in otherwise barren cityscapes. These green spaces serve as stepping stones in urban ecological networks, allowing wildlife to move through cities. Diverse plantings support complex food webs and increase urban ecosystem resilience. Even small balcony gardens contribute to citywide biodiversity.
              </p>
            </div>
            <div className="benefit-detail">
              <h3 className="detail-heading">Stormwater Management</h3>
              <p className="detail-text">
                Urban gardens, especially rooftop installations, absorb rainwater that would otherwise overwhelm drainage systems. Soil and plants act as natural sponges, filtering water and reducing runoff. This helps prevent flooding, reduces strain on sewage systems, and decreases water pollution from street runoff carrying pollutants into waterways.
              </p>
            </div>
            <div className="benefit-detail">
              <h3 className="detail-heading">Urban Heat Island Mitigation</h3>
              <p className="detail-text">
                Concrete and asphalt absorb and radiate heat, making cities significantly warmer than surrounding areas. Green spaces cool urban environments through evapotranspiration and shade provision. Rooftop gardens can reduce building temperatures by 30-40°F, lowering cooling costs and improving comfort while reducing the urban heat island effect.
              </p>
            </div>
          </div>
        </div>

        <div className="benefit-category-card">
          <div className="category-icon">
            <DollarSign size={48} />
          </div>
          <h2 className="category-heading">Economic Benefits</h2>
          <div className="category-content">
            <div className="benefit-detail">
              <h3 className="detail-heading">Significant Cost Savings</h3>
              <p className="detail-text">
                Growing your own produce can reduce grocery bills by $500-$800 per year for a modest garden. High-value crops like tomatoes, herbs, and peppers offer the best return on investment. A $50 investment in seeds and supplies can yield $500+ worth of fresh produce. Container gardens require minimal upfront costs and provide ongoing savings throughout growing seasons.
              </p>
              <div className="savings-examples">
                <div className="savings-item">
                  <strong>Tomatoes:</strong> $2 plant produces $60+ worth of fruit
                </div>
                <div className="savings-item">
                  <strong>Herbs:</strong> $3 basil plant replaces $50+ of store-bought herbs
                </div>
                <div className="savings-item">
                  <strong>Lettuce:</strong> Continuous harvesting from $2 seeds saves $100+ annually
                </div>
              </div>
            </div>
            <div className="benefit-detail">
              <h3 className="detail-heading">Income Potential</h3>
              <p className="detail-text">
                Urban farming can evolve from hobby to income source. Options include selling produce at farmers markets, supplying local restaurants, offering garden consulting services, teaching workshops, or selling value-added products like preserves and herb bundles. Some urban farmers generate $20,000-$50,000 annually from intensive small-space production.
              </p>
            </div>
            <div className="benefit-detail">
              <h3 className="detail-heading">Property Value Enhancement</h3>
              <p className="detail-text">
                Well-maintained gardens increase property appeal and value. Green spaces, especially rooftop gardens and attractive edible landscaping, can boost property values by 5-15%. They demonstrate environmental stewardship and create desirable living spaces that command premium rents or sales prices.
              </p>
            </div>
            <div className="benefit-detail">
              <h3 className="detail-heading">Reduced Healthcare Costs</h3>
              <p className="detail-text">
                Access to fresh produce and regular physical activity through gardening reduce healthcare expenses. Improved diet quality prevents chronic diseases like diabetes and heart disease. The physical activity of gardening burns 200-400 calories per hour and improves cardiovascular health, potentially saving thousands in medical costs over time.
              </p>
            </div>
          </div>
        </div>

        <div className="benefit-category-card">
          <div className="category-icon">
            <Users size={48} />
          </div>
          <h2 className="category-heading">Social Benefits</h2>
          <div className="category-content">
            <div className="benefit-detail">
              <h3 className="detail-heading">Community Engagement</h3>
              <p className="detail-text">
                Community gardens transform neighbors into collaborators. Shared gardening spaces create natural gathering points where diverse community members interact, share knowledge, and build relationships. These spaces host workshops, celebrations, and cultural events, strengthening social fabric and creating sense of belonging.
              </p>
            </div>
            <div className="benefit-detail">
              <h3 className="detail-heading">Educational Opportunities</h3>
              <p className="detail-text">
                Gardens serve as living classrooms teaching valuable life skills. Children learn about plant biology, nutrition, responsibility, and environmental stewardship. Adults gain practical skills in food production, sustainability, and self-sufficiency. Intergenerational knowledge exchange occurs naturally as experienced gardeners mentor beginners.
              </p>
            </div>
            <div className="benefit-detail">
              <h3 className="detail-heading">Food Justice and Access</h3>
              <p className="detail-text">
                Urban farming addresses food deserts - areas lacking access to fresh, affordable produce. Community gardens and urban farms provide fresh food in underserved neighborhoods, improving nutrition equity. These initiatives empower communities to take control of their food systems and reduce dependency on distant supply chains.
              </p>
            </div>
            <div className="benefit-detail">
              <h3 className="detail-heading">Cultural Preservation</h3>
              <p className="detail-text">
                Urban gardens allow immigrant communities to grow traditional crops, maintaining cultural connections and food traditions. These spaces become cultural hubs where heritage varieties are preserved and culinary traditions are passed down. Gardens celebrate diversity and create bridges between cultures through shared harvests and recipes.
              </p>
            </div>
          </div>
        </div>

        <div className="benefit-category-card">
          <div className="category-icon">
            <Heart size={48} />
          </div>
          <h2 className="category-heading">Health Benefits</h2>
          <div className="category-content">
            <div className="benefit-detail">
              <h3 className="detail-heading">Fresh Food Access</h3>
              <p className="detail-text">
                Home-grown produce is harvested at peak ripeness, maximizing nutritional content and flavor. Store-bought produce often travels thousands of miles and sits in storage, losing nutrients daily. Garden-fresh vegetables contain up to 50% more vitamins and antioxidants than store-bought equivalents. You control growing practices, ensuring pesticide-free, organic food.
              </p>
            </div>
            <div className="benefit-detail">
              <h3 className="detail-heading">Physical Activity</h3>
              <p className="detail-text">
                Gardening provides moderate-intensity exercise engaging multiple muscle groups. Activities like digging, planting, weeding, and harvesting burn 200-400 calories per hour. Regular gardening improves strength, flexibility, and endurance. Unlike gym workouts, gardening offers purposeful physical activity with tangible rewards - fresh food.
              </p>
            </div>
            <div className="benefit-detail">
              <h3 className="detail-heading">Mental Well-being</h3>
              <p className="detail-text">
                Gardening reduces stress, anxiety, and depression through multiple mechanisms. Physical contact with soil microbes triggers serotonin release. Nurturing plants provides purpose and accomplishment. The meditative aspects of repetitive tasks calm racing minds. Studies show gardening reduces cortisol levels and improves mood as effectively as some medications.
              </p>
            </div>
            <div className="benefit-detail">
              <h3 className="detail-heading">Improved Nutrition</h3>
              <p className="detail-text">
                People who garden eat significantly more fruits and vegetables - often 40% more. The convenience and appeal of fresh produce increases consumption naturally. Children who participate in gardening are more likely to try new vegetables and develop lifelong healthy eating habits. Gardens encourage plant-based diets rich in fiber, vitamins, and antioxidants.
              </p>
            </div>
            <div className="benefit-detail">
              <h3 className="detail-heading">Therapeutic Effects</h3>
              <p className="detail-text">
                Horticultural therapy is used to treat various conditions including PTSD, dementia, and chronic pain. The sensory experience of gardening - textures, scents, colors - provides cognitive stimulation and emotional comfort. Connecting with natural growth cycles offers perspective during difficult times. Many hospitals and rehabilitation centers incorporate gardens into treatment programs.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Benefits;
