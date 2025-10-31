import React from 'react';
import { Maximize2, CloudRain, Sun, Droplets, AlertCircle, CheckCircle } from 'lucide-react';

const Challenges = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Challenges & Solutions</h1>
        <p className="page-subtitle">
          Overcome common obstacles in urban farming with practical solutions
        </p>
      </div>

      <section className="content-section">
        <div className="challenge-card">
          <div className="challenge-header">
            <div className="challenge-icon">
              <Maximize2 size={40} />
            </div>
            <h2 className="challenge-heading">Space Constraints</h2>
          </div>
          <div className="challenge-content">
            <div className="challenge-description">
              <div className="challenge-icon-small">
                <AlertCircle size={24} />
              </div>
              <div>
                <h3 className="challenge-subtitle">The Challenge:</h3>
                <p className="challenge-text">
                  Urban living often means limited outdoor space. Apartments, condos, and small homes may have only balconies, windowsills, or small patios. Traditional gardening methods require significant square footage that simply isn't available in dense urban environments. Many aspiring gardeners feel discouraged, believing they lack sufficient space to grow meaningful amounts of food.
                </p>
              </div>
            </div>
            <div className="solution-section">
              <div className="solution-icon-wrapper">
                <CheckCircle size={24} />
              </div>
              <div>
                <h3 className="solution-subtitle">Solutions:</h3>
                <div className="solution-list">
                  <div className="solution-item">
                    <h4 className="solution-title">Vertical Gardening</h4>
                    <p className="solution-text">
                      Utilize vertical space with wall-mounted planters, trellises, and tower gardens. Vertical systems can multiply growing area by 3-5 times. Vining plants like tomatoes, cucumbers, and beans thrive vertically. Even a 4x8 foot wall can produce significant yields when planted vertically.
                    </p>
                  </div>
                  <div className="solution-item">
                    <h4 className="solution-title">Container Optimization</h4>
                    <p className="solution-text">
                      Choose compact, high-yield varieties bred for containers. Use tiered stands and hanging baskets to maximize vertical space. Self-watering containers with built-in reservoirs reduce maintenance. Stackable containers can turn a small balcony into a productive garden.
                    </p>
                  </div>
                  <div className="solution-item">
                    <h4 className="solution-title">Succession Planting</h4>
                    <p className="solution-text">
                      Plant new crops immediately after harvesting. Quick-growing greens, radishes, and herbs can be harvested every 3-4 weeks, allowing multiple crops per season in the same container. This maximizes productivity from limited space.
                    </p>
                  </div>
                  <div className="solution-item">
                    <h4 className="solution-title">Indoor Growing</h4>
                    <p className="solution-text">
                      Extend your garden indoors with grow lights. Herbs, microgreens, and salad greens thrive on kitchen counters or shelves with supplemental lighting. LED grow lights are affordable and energy-efficient, making year-round indoor gardening practical.
                    </p>
                  </div>
                  <div className="solution-item">
                    <h4 className="solution-title">Community Garden Participation</h4>
                    <p className="solution-text">
                      Join local community gardens to access larger plots. Many cities offer affordable plot rentals with shared tools and water access. This supplements home container gardens and provides space for larger crops like squash and corn.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="challenge-card">
          <div className="challenge-header">
            <div className="challenge-icon">
              <CloudRain size={40} />
            </div>
            <h2 className="challenge-heading">Pollution and Soil Contamination</h2>
          </div>
          <div className="challenge-content">
            <div className="challenge-description">
              <div className="challenge-icon-small">
                <AlertCircle size={24} />
              </div>
              <div>
                <h3 className="challenge-subtitle">The Challenge:</h3>
                <p className="challenge-text">
                  Urban environments expose plants to various pollutants including vehicle exhaust, industrial emissions, and contaminated soil. Old buildings may have lead paint residue, and former industrial sites often contain heavy metals. Air pollution can deposit on leaves, while contaminated soil can transfer toxins to edible plants. These concerns are particularly important for ground-level and rooftop gardens near busy streets.
                </p>
              </div>
            </div>
            <div className="solution-section">
              <div className="solution-icon-wrapper">
                <CheckCircle size={24} />
              </div>
              <div>
                <h3 className="solution-subtitle">Solutions:</h3>
                <div className="solution-list">
                  <div className="solution-item">
                    <h4 className="solution-title">Use Clean Potting Mix</h4>
                    <p className="solution-text">
                      Container gardening with purchased potting soil eliminates soil contamination concerns. Quality commercial mixes are tested and safe. This is the simplest solution for balcony and rooftop gardens. Always use new, sterile potting mix rather than garden soil of unknown origin.
                    </p>
                  </div>
                  <div className="solution-item">
                    <h4 className="solution-title">Test Existing Soil</h4>
                    <p className="solution-text">
                      For ground gardens, test soil for heavy metals (lead, arsenic, cadmium) before planting. Cooperative extension offices offer affordable testing. If contamination is found, use raised beds with barriers, or stick to container gardening. Never use soil from unknown sources.
                    </p>
                  </div>
                  <div className="solution-item">
                    <h4 className="solution-title">Raised Beds with Barriers</h4>
                    <p className="solution-text">
                      Build raised beds at least 12 inches high with landscape fabric or cardboard barriers at the bottom. Fill with certified clean soil or compost. This isolates plants from contaminated ground soil while providing adequate rooting depth. Ideal for rooftop and community gardens.
                    </p>
                  </div>
                  <div className="solution-item">
                    <h4 className="solution-title">Strategic Placement</h4>
                    <p className="solution-text">
                      Position gardens away from busy streets when possible. Higher elevations (upper floor balconies, rooftops) have less exposure to ground-level exhaust. Create physical barriers like trellises or fencing to block direct pollution sources. Choose less exposed locations on your property.
                    </p>
                  </div>
                  <div className="solution-item">
                    <h4 className="solution-title">Wash Produce Thoroughly</h4>
                    <p className="solution-text">
                      Rinse all harvested produce under running water, especially leafy greens. Peeling root vegetables provides extra safety. This simple practice removes surface particles and significantly reduces any potential contamination from air pollution deposits.
                    </p>
                  </div>
                  <div className="solution-item">
                    <h4 className="solution-title">Choose Appropriate Crops</h4>
                    <p className="solution-text">
                      Fruiting plants (tomatoes, peppers, squash) accumulate fewer contaminants than leafy greens or root vegetables. The edible part is further from soil and protected by the fruit structure. In questionable locations, prioritize these safer crop types.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="challenge-card">
          <div className="challenge-header">
            <div className="challenge-icon">
              <Sun size={40} />
            </div>
            <h2 className="challenge-heading">Limited Sunlight</h2>
          </div>
          <div className="challenge-content">
            <div className="challenge-description">
              <div className="challenge-icon-small">
                <AlertCircle size={24} />
              </div>
              <div>
                <h3 className="challenge-subtitle">The Challenge:</h3>
                <p className="challenge-text">
                  Urban landscapes with tall buildings create shadows that limit sunlight exposure. North-facing balconies, lower-floor apartments, and narrow spaces between buildings may receive only 2-4 hours of sunlight daily. Most vegetables and fruiting plants need 6-8 hours of direct sun. Insufficient light leads to weak, leggy plants with poor yields and increased disease susceptibility.
                </p>
              </div>
            </div>
            <div className="solution-section">
              <div className="solution-icon-wrapper">
                <CheckCircle size={24} />
              </div>
              <div>
                <h3 className="solution-subtitle">Solutions:</h3>
                <div className="solution-list">
                  <div className="solution-item">
                    <h4 className="solution-title">Choose Shade-Tolerant Plants</h4>
                    <p className="solution-text">
                      Many crops thrive in partial shade (3-6 hours sun): lettuce, spinach, kale, arugula, herbs (mint, parsley, cilantro), and Asian greens. These often prefer cooler conditions and actually benefit from afternoon shade in hot climates. Focus your limited-light garden on these reliable performers.
                    </p>
                  </div>
                  <div className="solution-item">
                    <h4 className="solution-title">Maximize Available Light</h4>
                    <p className="solution-text">
                      Use reflective surfaces (white walls, mirrors, aluminum foil on boards) to bounce light onto plants. Paint nearby walls white or light colors. Position plants to capture morning sun, which is often less obstructed. Prune nearby vegetation that creates unnecessary shade.
                    </p>
                  </div>
                  <div className="solution-item">
                    <h4 className="solution-title">Supplemental Grow Lights</h4>
                    <p className="solution-text">
                      LED grow lights provide full-spectrum light for indoor or low-light spaces. Modern LEDs are affordable, cool-running, and energy-efficient. Position lights 6-12 inches above plants for 12-16 hours daily. Ideal for herbs, microgreens, and starting seedlings.
                    </p>
                  </div>
                  <div className="solution-item">
                    <h4 className="solution-title">Movable Containers</h4>
                    <p className="solution-text">
                      Use wheeled planters or lightweight containers to move plants throughout the day, following available sun. Move containers to sunniest spots during peak hours. This flexibility can add 2-3 hours of daily sun exposure.
                    </p>
                  </div>
                  <div className="solution-item">
                    <h4 className="solution-title">Vertical Space Utilization</h4>
                    <p className="solution-text">
                      Upper portions of balconies and walls often receive more light. Use hanging baskets and wall planters to position plants in brighter zones. Vertical systems can escape building shadows that affect ground-level containers.
                    </p>
                  </div>
                  <div className="solution-item">
                    <h4 className="solution-title">Microgreens and Sprouts</h4>
                    <p className="solution-text">
                      These nutrient-dense foods grow quickly indoors with minimal light requirements. Harvest in 1-2 weeks. Perfect for very shady locations or windowless spaces with artificial light. High yields from minimal space and effort.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="challenge-card">
          <div className="challenge-header">
            <div className="challenge-icon">
              <Droplets size={40} />
            </div>
            <h2 className="challenge-heading">Water Availability and Conservation</h2>
          </div>
          <div className="challenge-content">
            <div className="challenge-description">
              <div className="challenge-icon-small">
                <AlertCircle size={24} />
              </div>
              <div>
                <h3 className="challenge-subtitle">The Challenge:</h3>
                <p className="challenge-text">
                  Urban gardens face water access and conservation challenges. High-rise residents may lack convenient outdoor water sources. Container gardens dry out quickly, requiring daily watering in hot weather. Water bills can increase significantly. Balcony gardens without drainage create runoff issues. In drought-prone areas, water restrictions may limit gardening. Inconsistent watering stresses plants and reduces yields.
                </p>
              </div>
            </div>
            <div className="solution-section">
              <div className="solution-icon-wrapper">
                <CheckCircle size={24} />
              </div>
              <div>
                <h3 className="solution-subtitle">Solutions:</h3>
                <div className="solution-list">
                  <div className="solution-item">
                    <h4 className="solution-title">Self-Watering Containers</h4>
                    <p className="solution-text">
                      These containers have built-in water reservoirs that wick moisture to roots as needed. They reduce watering frequency to once per week or less. Perfect for busy schedules or inconsistent access to water. Can be purchased or DIY-constructed from standard containers.
                    </p>
                  </div>
                  <div className="solution-item">
                    <h4 className="solution-title">Drip Irrigation Systems</h4>
                    <p className="solution-text">
                      Install simple drip systems with timers for automated watering. Delivers water directly to roots with minimal waste. Battery-operated timers require no electrical outlet. Reduces labor and ensures consistent moisture. Kits are affordable and easy to install on balconies.
                    </p>
                  </div>
                  <div className="solution-item">
                    <h4 className="solution-title">Mulching</h4>
                    <p className="solution-text">
                      Apply 2-3 inches of organic mulch (straw, wood chips, shredded leaves) to container surfaces. Reduces evaporation by up to 70%, keeping soil moist longer. Also regulates soil temperature and suppresses weeds. Replenish mulch as it decomposes.
                    </p>
                  </div>
                  <div className="solution-item">
                    <h4 className="solution-title">Water Retention Additives</h4>
                    <p className="solution-text">
                      Mix water-retaining polymers or vermiculite into potting soil. These materials absorb and hold water, releasing it slowly to roots. Can reduce watering frequency by 30-50%. Particularly useful in hot, dry climates or for vacation periods.
                    </p>
                  </div>
                  <div className="solution-item">
                    <h4 className="solution-title">Rainwater Harvesting</h4>
                    <p className="solution-text">
                      Collect roof runoff in barrels or containers for free, chlorine-free irrigation water. Even small collections help. Balcony gardeners can use buckets to catch rain. In some cities, rainwater harvesting reduces water bills and provides better water for plants.
                    </p>
                  </div>
                  <div className="solution-item">
                    <h4 className="solution-title">Greywater Recycling</h4>
                    <p className="solution-text">
                      Reuse water from washing vegetables, pasta cooking water (cooled), or dehumidifier discharge. Avoid water containing soaps, detergents, or grease. This conserves water and reduces bills. Simple systems like buckets in the sink work well for small gardens.
                    </p>
                  </div>
                  <div className="solution-item">
                    <h4 className="solution-title">Strategic Plant Selection</h4>
                    <p className="solution-text">
                      Choose drought-tolerant varieties and Mediterranean herbs (rosemary, thyme, oregano) that need less water. Group plants with similar water needs together for efficient irrigation. Save water-hungry plants for areas with easy water access.
                    </p>
                  </div>
                  <div className="solution-item">
                    <h4 className="solution-title">Proper Container Size</h4>
                    <p className="solution-text">
                      Larger containers hold more soil and water, drying out more slowly. Use the biggest containers practical for your space. Smaller pots need more frequent watering. Balance container size with weight considerations, especially for balconies.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Challenges;
