import React from 'react';
import { BookOpen, Globe, Smartphone, ShoppingCart } from 'lucide-react';
import { resources } from '../mock';

const Resources = () => {
  const getIcon = (category) => {
    switch (category) {
      case 'Books':
        return <BookOpen size={32} />;
      case 'Websites':
        return <Globe size={32} />;
      case 'Apps':
        return <Smartphone size={32} />;
      case 'Where to Buy':
        return <ShoppingCart size={32} />;
      default:
        return <BookOpen size={32} />;
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Resources</h1>
        <p className="page-subtitle">
          Everything you need to start and maintain your urban garden
        </p>
      </div>

      <section className="content-section">
        <div className="intro-card">
          <p className="intro-text">
            Whether you're just starting out or looking to expand your urban farming knowledge, these curated resources will support your journey. From comprehensive books to helpful apps and reliable suppliers, find everything you need to grow successfully.
          </p>
        </div>

        <div className="resources-grid">
          {resources.map((resource, index) => (
            <div key={index} className="resource-card">
              <div className="resource-icon">
                {getIcon(resource.category)}
              </div>
              <h2 className="resource-heading">{resource.category}</h2>
              <ul className="resource-list">
                {resource.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="resource-item">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="detailed-resources">
          <div className="detailed-section">
            <h2 className="section-heading">Recommended Books</h2>
            <p className="section-intro">
              These comprehensive guides cover everything from basic techniques to advanced urban farming strategies:
            </p>
            <div className="books-list">
              <div className="book-item">
                <h3 className="book-title">The Vegetable Gardener's Bible</h3>
                <p className="book-author">by Edward C. Smith</p>
                <p className="book-description">
                  The ultimate guide to raised-bed gardening with detailed instructions for maximizing yields in small spaces. Perfect for urban gardeners focusing on intensive production methods.
                </p>
              </div>
              <div className="book-item">
                <h3 className="book-title">Square Foot Gardening</h3>
                <p className="book-author">by Mel Bartholomew</p>
                <p className="book-description">
                  Revolutionary approach to growing more food in less space. Ideal for beginners and those with very limited areas like balconies or small patios.
                </p>
              </div>
              <div className="book-item">
                <h3 className="book-title">The Urban Farmer</h3>
                <p className="book-author">by Curtis Stone</p>
                <p className="book-description">
                  Practical guide to farming on leased urban land with focus on profitability. Excellent for those considering commercial urban farming or intensive home production.
                </p>
              </div>
              <div className="book-item">
                <h3 className="book-title">Hydroponics for Beginners</h3>
                <p className="book-author">by Nick Brooke</p>
                <p className="book-description">
                  Comprehensive introduction to soil-less growing systems. Covers various hydroponic methods suitable for indoor and small-space gardening.
                </p>
              </div>
            </div>
          </div>

          <div className="detailed-section">
            <h2 className="section-heading">Essential Websites</h2>
            <p className="section-intro">
              These online resources provide up-to-date information, research, and community support:
            </p>
            <div className="websites-list">
              <div className="website-item">
                <h3 className="website-title">USDA Urban Agriculture</h3>
                <p className="website-url">usda.gov/urban-agriculture</p>
                <p className="website-description">
                  Official government resource with grants, research, and policy information. Includes comprehensive guides on starting urban farms and community gardens.
                </p>
              </div>
              <div className="website-item">
                <h3 className="website-title">Urban Farming Institute</h3>
                <p className="website-url">urbanfarminginstitute.org</p>
                <p className="website-description">
                  Non-profit organization offering education, training programs, and community support for urban farmers. Excellent resource for hands-on learning opportunities.
                </p>
              </div>
              <div className="website-item">
                <h3 className="website-title">Rodale Institute</h3>
                <p className="website-url">rodaleinstitute.org</p>
                <p className="website-description">
                  Leading organic farming research center with extensive resources on regenerative agriculture, composting, and sustainable practices applicable to urban settings.
                </p>
              </div>
              <div className="website-item">
                <h3 className="website-title">FAO Urban Agriculture</h3>
                <p className="website-url">fao.org/urban-agriculture</p>
                <p className="website-description">
                  United Nations resource with global perspective on urban farming, food security, and sustainable city planning. Includes international case studies and best practices.
                </p>
              </div>
            </div>
          </div>

          <div className="detailed-section">
            <h2 className="section-heading">Helpful Mobile Apps</h2>
            <p className="section-intro">
              Technology can make gardening easier with plant care reminders, identification tools, and community features:
            </p>
            <div className="apps-list">
              <div className="app-item">
                <h3 className="app-title">Planta</h3>
                <p className="app-description">
                  Smart plant care reminder app that creates customized watering schedules based on your specific plants, location, and conditions. Includes plant identification and troubleshooting guides. Available on iOS and Android.
                </p>
              </div>
              <div className="app-item">
                <h3 className="app-title">GrowIt!</h3>
                <p className="app-description">
                  Social network for gardeners to share photos, ask questions, and connect with local growing community. Includes plant database and growing tips. Great for learning from experienced gardeners.
                </p>
              </div>
              <div className="app-item">
                <h3 className="app-title">Garden Plan Pro</h3>
                <p className="app-description">
                  Comprehensive garden planning tool for designing layouts, tracking planting dates, and managing harvest schedules. Includes companion planting guides and crop rotation planning.
                </p>
              </div>
              <div className="app-item">
                <h3 className="app-title">SmartPlant</h3>
                <p className="app-description">
                  AI-powered plant identification and care app. Take photos to identify plants, diagnose problems, and receive expert advice. Includes extensive plant database with detailed care instructions.
                </p>
              </div>
            </div>
          </div>

          <div className="detailed-section">
            <h2 className="section-heading">Where to Buy Supplies</h2>
            <p className="section-intro">
              Finding quality seeds, tools, and materials is essential for garden success:
            </p>
            <div className="buying-guide">
              <div className="buying-item">
                <h3 className="buying-title">Seeds and Seedlings</h3>
                <div className="buying-content">
                  <p className="buying-description">
                    <strong>Local Nurseries:</strong> Support local businesses and get advice from knowledgeable staff. Plants are acclimated to your climate.
                  </p>
                  <p className="buying-description">
                    <strong>Online Seed Banks:</strong>
                  </p>
                  <ul className="buying-list">
                    <li><strong>Baker Creek Heirloom Seeds:</strong> Extensive collection of rare and heirloom varieties</li>
                    <li><strong>Johnny's Selected Seeds:</strong> Reliable, high-quality seeds with excellent germination rates</li>
                    <li><strong>Seed Savers Exchange:</strong> Non-profit preserving heirloom varieties</li>
                    <li><strong>Territorial Seeds:</strong> Specializes in varieties for specific regions</li>
                  </ul>
                  <p className="buying-description">
                    <strong>Farmers Markets:</strong> Buy seedlings from local growers, often get growing advice included.
                  </p>
                </div>
              </div>

              <div className="buying-item">
                <h3 className="buying-title">Tools and Equipment</h3>
                <div className="buying-content">
                  <p className="buying-description">
                    <strong>Hardware Stores:</strong> Home Depot, Lowe's, and local hardware stores carry basic gardening tools, containers, and soil. Look for end-of-season sales for discounts.
                  </p>
                  <p className="buying-description">
                    <strong>Garden Centers:</strong> Specialized retailers with higher quality tools and expert advice. Worth the investment for frequently-used items.
                  </p>
                  <p className="buying-description">
                    <strong>Online Retailers:</strong> Amazon, Gardener's Supply Company, and specialty sites offer convenience and often better prices on specific items like grow lights and irrigation systems.
                  </p>
                </div>
              </div>

              <div className="buying-item">
                <h3 className="buying-title">Containers and Pots</h3>
                <div className="buying-content">
                  <p className="buying-description">
                    <strong>New Options:</strong> Garden centers, big-box stores, and online retailers. Look for containers with drainage holes and UV-resistant materials.
                  </p>
                  <p className="buying-description">
                    <strong>Budget-Friendly Alternatives:</strong>
                  </p>
                  <ul className="buying-list">
                    <li>Food-grade 5-gallon buckets from restaurants or bakeries (free/cheap)</li>
                    <li>Thrift stores and garage sales for ceramic and terracotta pots</li>
                    <li>Repurposed items: wooden crates, plastic storage bins, old wheelbarrows</li>
                    <li>Fabric grow bags (lightweight, affordable, excellent drainage)</li>
                  </ul>
                </div>
              </div>

              <div className="buying-item">
                <h3 className="buying-title">Soil and Amendments</h3>
                <div className="buying-content">
                  <p className="buying-description">
                    <strong>Quality Potting Mix:</strong> Don't skimp on soil - it's your garden's foundation. Look for brands like Fox Farm, Pro-Mix, or Miracle-Gro Organic (avoid regular Miracle-Gro if growing organically).
                  </p>
                  <p className="buying-description">
                    <strong>Compost:</strong> Municipal compost programs often offer free or low-cost compost to residents. Otherwise, garden centers sell bagged compost.
                  </p>
                  <p className="buying-description">
                    <strong>Fertilizers:</strong> Organic options like fish emulsion, worm castings, and compost tea are available at garden centers. Slow-release granular fertilizers provide season-long nutrition.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="detailed-section">
            <h2 className="section-heading">Community Resources</h2>
            <p className="section-intro">
              Connect with local gardeners and organizations for hands-on learning and support:
            </p>
            <div className="community-list">
              <div className="community-item">
                <h3 className="community-title">Local Community Gardens</h3>
                <p className="community-description">
                  Search online for community gardens in your area. Many offer plot rentals, workshops, and mentorship programs. Great way to learn from experienced gardeners while growing food.
                </p>
              </div>
              <div className="community-item">
                <h3 className="community-title">Cooperative Extension Offices</h3>
                <p className="community-description">
                  Government-funded programs providing research-based gardening information specific to your region. Often offer free soil testing, plant disease diagnosis, and gardening classes.
                </p>
              </div>
              <div className="community-item">
                <h3 className="community-title">Garden Clubs and Societies</h3>
                <p className="community-description">
                  Join local horticultural societies or garden clubs for networking, plant swaps, garden tours, and educational programs. Membership usually includes newsletters and access to exclusive events.
                </p>
              </div>
              <div className="community-item">
                <h3 className="community-title">Online Forums and Facebook Groups</h3>
                <p className="community-description">
                  Find gardening groups specific to your city or region. Members share advice, organize plant swaps, and offer local recommendations. Reddit's r/gardening and r/UrbanGardening are active communities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Resources;
