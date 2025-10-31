// Mock data for Urban Farming & Home Gardening website

export const navigationLinks = [
  { path: '/', label: 'Home' },
  { path: '/introduction', label: 'Introduction' },
  { path: '/types', label: 'Types' },
  { path: '/getting-started', label: 'Getting Started' },
  { path: '/plant-care', label: 'Plant Care' },
  { path: '/benefits', label: 'Benefits' },
  { path: '/challenges', label: 'Challenges' },
  { path: '/success-stories', label: 'Success Stories' },
  { path: '/resources', label: 'Resources' },
  { path: '/conclusion', label: 'Get Involved' }
];

export const searchableContent = [
  { id: 1, title: 'What is Urban Farming', page: '/introduction', category: 'Introduction' },
  { id: 2, title: 'Home Gardening Benefits', page: '/introduction', category: 'Introduction' },
  { id: 3, title: 'Vertical Farming', page: '/types', category: 'Types' },
  { id: 4, title: 'Container Gardening', page: '/types', category: 'Types' },
  { id: 5, title: 'Hydroponics', page: '/types', category: 'Types' },
  { id: 6, title: 'Rooftop Gardening', page: '/types', category: 'Types' },
  { id: 7, title: 'Balcony Gardening', page: '/types', category: 'Types' },
  { id: 8, title: 'Community Gardens', page: '/types', category: 'Types' },
  { id: 9, title: 'Planning Your Garden', page: '/getting-started', category: 'Getting Started' },
  { id: 10, title: 'Choosing Plants', page: '/getting-started', category: 'Getting Started' },
  { id: 11, title: 'Tools and Materials', page: '/getting-started', category: 'Getting Started' },
  { id: 12, title: 'Soil Preparation', page: '/plant-care', category: 'Plant Care' },
  { id: 13, title: 'Composting', page: '/plant-care', category: 'Plant Care' },
  { id: 14, title: 'Watering Techniques', page: '/plant-care', category: 'Plant Care' },
  { id: 15, title: 'Pest Management', page: '/plant-care', category: 'Plant Care' },
  { id: 16, title: 'Environmental Benefits', page: '/benefits', category: 'Benefits' },
  { id: 17, title: 'Economic Benefits', page: '/benefits', category: 'Benefits' },
  { id: 18, title: 'Social Benefits', page: '/benefits', category: 'Benefits' },
  { id: 19, title: 'Health Benefits', page: '/benefits', category: 'Benefits' },
  { id: 20, title: 'Space Constraints', page: '/challenges', category: 'Challenges' },
  { id: 21, title: 'Pollution Concerns', page: '/challenges', category: 'Challenges' },
  { id: 22, title: 'Limited Sunlight', page: '/challenges', category: 'Challenges' },
  { id: 23, title: 'Water Conservation', page: '/challenges', category: 'Challenges' }
];

export const successStories = [
  {
    id: 1,
    title: 'Brooklyn Grange - New York',
    description: 'World\'s largest rooftop soil farm producing over 50,000 lbs of organically cultivated produce annually.',
    location: 'New York, USA',
    impact: '50,000+ lbs produce/year'
  },
  {
    id: 2,
    title: 'Pasona Urban Farm - Tokyo',
    description: 'Office building with integrated indoor farming, growing over 200 species of fruits, vegetables and rice.',
    location: 'Tokyo, Japan',
    impact: '200+ plant species'
  },
  {
    id: 3,
    title: 'Incredible Edible Todmorden',
    description: 'Community-led initiative transforming unused public spaces into productive vegetable gardens.',
    location: 'Todmorden, UK',
    impact: 'Entire town involved'
  },
  {
    id: 4,
    title: 'Singapore Sky Greens',
    description: 'World\'s first low-carbon, hydraulic-driven vertical farm producing tons of fresh vegetables.',
    location: 'Singapore',
    impact: '1 ton vegetables/day'
  }
];

export const resources = [
  {
    category: 'Books',
    items: [
      'The Vegetable Gardener\'s Bible by Edward C. Smith',
      'Square Foot Gardening by Mel Bartholomew',
      'The Urban Farmer by Curtis Stone',
      'Hydroponics for Beginners by Nick Brooke'
    ]
  },
  {
    category: 'Websites',
    items: [
      'USDA Urban Agriculture - usda.gov',
      'Urban Farming Institute - urbanfarminginstitute.org',
      'Rodale Institute - rodaleinstitute.org',
      'FAO Urban Agriculture - fao.org'
    ]
  },
  {
    category: 'Apps',
    items: [
      'Planta - Plant care reminder',
      'GrowIt! - Community for gardeners',
      'Garden Plan Pro - Garden planner',
      'SmartPlant - Plant identification'
    ]
  },
  {
    category: 'Where to Buy',
    items: [
      'Local nurseries and garden centers',
      'Online seed banks (Baker Creek, Johnny\'s Seeds)',
      'Hardware stores for tools',
      'Farmers markets for seedlings'
    ]
  }
];
