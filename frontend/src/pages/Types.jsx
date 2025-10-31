import React from 'react';
import { Building, Package, Droplets, Home, Users, Sun } from 'lucide-react';

const Types = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Types of Urban Farming & Home Gardening</h1>
        <p className="page-subtitle">
          Explore different methods to grow food in urban spaces
        </p>
      </div>

      <section className="content-section">
        <div className="type-card">
          <div className="type-image">
            <img
              src="https://images.unsplash.com/photo-1566218246241-934ad8b38ea6"
              alt="Vertical greenhouse farming"
              className="card-img"
            />
          </div>
          <div className="type-content">
            <div className="type-icon">
              <Building size={40} />
            </div>
            <h2 className="type-heading">Vertical Farming</h2>
            <p className="type-text">
              Vertical farming is the practice of growing crops in vertically stacked layers, often incorporating controlled-environment agriculture which optimizes plant growth. This method maximizes space efficiency and is ideal for urban areas with limited horizontal space.
            </p>
            <div className="type-details">
              <h3 className="detail-title">Advantages:</h3>
              <ul className="detail-list">
                <li>Maximizes limited space by growing upwards</li>
                <li>Year-round production independent of weather</li>
                <li>Reduces water usage by up to 95%</li>
                <li>Eliminates need for pesticides in controlled environments</li>
                <li>Higher yields per square foot</li>
              </ul>
              <h3 className="detail-title">Typical Setups:</h3>
              <ul className="detail-list">
                <li>Tower gardens with multiple tiers</li>
                <li>Wall-mounted planters and pocket gardens</li>
                <li>Hydroponic or aeroponic vertical systems</li>
                <li>Stacked container systems</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="type-card">
          <div className="type-content">
            <div className="type-icon">
              <Package size={40} />
            </div>
            <h2 className="type-heading">Container Gardening</h2>
            <p className="type-text">
              Container gardening involves growing plants in pots, boxes, or other containers rather than in the ground. It's perfect for small spaces like balconies, patios, and windowsills, offering flexibility and mobility.
            </p>
            <div className="type-details">
              <h3 className="detail-title">Overview:</h3>
              <p className="type-text">
                Container gardens are versatile and accessible to everyone, regardless of space constraints. They allow you to control soil quality, move plants to optimal sunlight, and easily manage pest problems.
              </p>
              <h3 className="detail-title">Best Plants:</h3>
              <ul className="detail-list">
                <li>Herbs: Basil, mint, parsley, cilantro, thyme</li>
                <li>Vegetables: Tomatoes, peppers, lettuce, spinach, radishes</li>
                <li>Fruits: Strawberries, dwarf citrus trees</li>
                <li>Flowers: Marigolds, petunias, geraniums</li>
              </ul>
              <h3 className="detail-title">Container Types:</h3>
              <ul className="detail-list">
                <li>Terracotta and ceramic pots</li>
                <li>Plastic containers (lightweight and affordable)</li>
                <li>Wooden boxes and planters</li>
                <li>Fabric grow bags</li>
                <li>Recycled containers (buckets, crates)</li>
              </ul>
            </div>
          </div>
          <div className="type-image">
            <img
              src="https://images.unsplash.com/photo-1490187763999-9f273a5b7516"
              alt="Container gardening with hanging pots"
              className="card-img"
            />
          </div>
        </div>

        <div className="type-card">
          <div className="type-image">
            <img
              src="https://images.pexels.com/photos/348689/pexels-photo-348689.jpeg"
              alt="Hydroponic system"
              className="card-img"
            />
          </div>
          <div className="type-content">
            <div className="type-icon">
              <Droplets size={40} />
            </div>
            <h2 className="type-heading">Hydroponics</h2>
            <p className="type-text">
              Hydroponics is a soil-less growing method where plants receive nutrients from water solutions. This technique offers precise control over growing conditions and accelerated plant growth.
            </p>
            <div className="type-details">
              <h3 className="detail-title">Basics:</h3>
              <p className="type-text">
                Plants are supported by inert mediums like perlite, clay pellets, or coconut coir, while roots are exposed to nutrient-rich water. This allows plants to focus energy on growth rather than root development.
              </p>
              <h3 className="detail-title">Benefits:</h3>
              <ul className="detail-list">
                <li>Uses 90% less water than traditional gardening</li>
                <li>Faster plant growth (up to 25% faster)</li>
                <li>No soil-borne diseases or pests</li>
                <li>Higher yields in smaller spaces</li>
                <li>Can be done indoors year-round</li>
              </ul>
              <h3 className="detail-title">Simple Systems:</h3>
              <ul className="detail-list">
                <li>Deep Water Culture (DWC): Plants float on nutrient solution</li>
                <li>Wick Systems: Passive nutrient delivery via wicks</li>
                <li>Nutrient Film Technique (NFT): Thin film of nutrients flows over roots</li>
                <li>Drip Systems: Controlled nutrient delivery to each plant</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="other-methods">
          <h2 className="section-heading">Other Popular Methods</h2>
          <div className="methods-grid">
            <div className="method-card">
              <div className="method-icon">
                <Home size={32} />
              </div>
              <h3 className="method-title">Rooftop Gardening</h3>
              <p className="method-text">
                Transform unused rooftop spaces into productive gardens. Provides insulation, reduces urban heat, and creates green spaces. Ideal for vegetables, herbs, and even small fruit trees in raised beds or containers.
              </p>
            </div>
            <div className="method-card">
              <div className="method-icon">
                <Sun size={32} />
              </div>
              <h3 className="method-title">Balcony Gardening</h3>
              <p className="method-text">
                Make the most of apartment balconies with vertical planters, hanging baskets, and railing planters. Perfect for herbs, small vegetables, and ornamental plants. Consider weight limits and wind exposure.
              </p>
            </div>
            <div className="method-card">
              <div className="method-icon">
                <Users size={32} />
              </div>
              <h3 className="method-title">Community Gardens</h3>
              <p className="method-text">
                Shared gardening spaces where community members cultivate individual or collective plots. Promotes social interaction, education, and access to fresh produce. Great for learning from experienced gardeners.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Types;
