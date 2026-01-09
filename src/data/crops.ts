export interface CropPhase {
  name: string;
  startMonth: number;
  endMonth: number;
  color: string;
  icon: string;
}

export interface Crop {
  id: string;
  name: string;
  nameInTamil: string;
  icon: string;
  waterRequirement: 'low' | 'medium' | 'high';
  optimalTemp: { min: number; max: number };
  phases: {
    planting: CropPhase;
    growing: CropPhase;
    harvesting: CropPhase;
  };
  tips: string[];
}

export const crops: Crop[] = [
  {
    id: 'rice',
    name: 'Rice (Paddy)',
    nameInTamil: 'நெல்',
    icon: '🌾',
    waterRequirement: 'high',
    optimalTemp: { min: 20, max: 35 },
    phases: {
      planting: { name: 'Sowing', startMonth: 6, endMonth: 7, color: 'hsl(142, 76%, 36%)', icon: '🌱' },
      growing: { name: 'Growing', startMonth: 7, endMonth: 10, color: 'hsl(82, 85%, 45%)', icon: '🌿' },
      harvesting: { name: 'Harvesting', startMonth: 10, endMonth: 11, color: 'hsl(45, 93%, 47%)', icon: '🌾' },
    },
    tips: [
      'Maintain 5-7cm water level during tillering',
      'Apply nitrogen fertilizer in 3 split doses',
      'Drain field 2 weeks before harvest'
    ]
  },
  {
    id: 'wheat',
    name: 'Wheat',
    nameInTamil: 'கோதுமை',
    icon: '🌾',
    waterRequirement: 'medium',
    optimalTemp: { min: 10, max: 25 },
    phases: {
      planting: { name: 'Sowing', startMonth: 10, endMonth: 11, color: 'hsl(142, 76%, 36%)', icon: '🌱' },
      growing: { name: 'Growing', startMonth: 11, endMonth: 2, color: 'hsl(82, 85%, 45%)', icon: '🌿' },
      harvesting: { name: 'Harvesting', startMonth: 3, endMonth: 4, color: 'hsl(45, 93%, 47%)', icon: '🌾' },
    },
    tips: [
      'First irrigation 21 days after sowing',
      'Avoid waterlogging during grain filling',
      'Harvest when grain moisture is 12-14%'
    ]
  },
  {
    id: 'sugarcane',
    name: 'Sugarcane',
    nameInTamil: 'கரும்பு',
    icon: '🎋',
    waterRequirement: 'high',
    optimalTemp: { min: 20, max: 35 },
    phases: {
      planting: { name: 'Planting', startMonth: 1, endMonth: 3, color: 'hsl(142, 76%, 36%)', icon: '🌱' },
      growing: { name: 'Growing', startMonth: 3, endMonth: 10, color: 'hsl(82, 85%, 45%)', icon: '🌿' },
      harvesting: { name: 'Harvesting', startMonth: 11, endMonth: 3, color: 'hsl(45, 93%, 47%)', icon: '🎋' },
    },
    tips: [
      'Irrigate every 7-10 days during summer',
      'Earthing up improves lodging resistance',
      'Harvest at 10-12 months for maximum sugar'
    ]
  },
  {
    id: 'cotton',
    name: 'Cotton',
    nameInTamil: 'பருத்தி',
    icon: '☁️',
    waterRequirement: 'medium',
    optimalTemp: { min: 21, max: 35 },
    phases: {
      planting: { name: 'Sowing', startMonth: 5, endMonth: 6, color: 'hsl(142, 76%, 36%)', icon: '🌱' },
      growing: { name: 'Growing', startMonth: 6, endMonth: 10, color: 'hsl(82, 85%, 45%)', icon: '🌿' },
      harvesting: { name: 'Picking', startMonth: 10, endMonth: 1, color: 'hsl(45, 93%, 47%)', icon: '☁️' },
    },
    tips: [
      'Avoid irrigation during boll opening',
      'Pick cotton when bolls are fully open',
      'Control pink bollworm with pheromone traps'
    ]
  },
  {
    id: 'groundnut',
    name: 'Groundnut',
    nameInTamil: 'நிலக்கடலை',
    icon: '🥜',
    waterRequirement: 'medium',
    optimalTemp: { min: 25, max: 30 },
    phases: {
      planting: { name: 'Sowing', startMonth: 6, endMonth: 7, color: 'hsl(142, 76%, 36%)', icon: '🌱' },
      growing: { name: 'Growing', startMonth: 7, endMonth: 9, color: 'hsl(82, 85%, 45%)', icon: '🌿' },
      harvesting: { name: 'Harvesting', startMonth: 9, endMonth: 10, color: 'hsl(45, 93%, 47%)', icon: '🥜' },
    },
    tips: [
      'Apply gypsum at flowering for pod development',
      'Maintain soil moisture during pegging',
      'Harvest when 75% leaves turn yellow'
    ]
  },
  {
    id: 'tomato',
    name: 'Tomato',
    nameInTamil: 'தக்காளி',
    icon: '🍅',
    waterRequirement: 'medium',
    optimalTemp: { min: 18, max: 27 },
    phases: {
      planting: { name: 'Transplanting', startMonth: 9, endMonth: 10, color: 'hsl(142, 76%, 36%)', icon: '🌱' },
      growing: { name: 'Growing', startMonth: 10, endMonth: 12, color: 'hsl(82, 85%, 45%)', icon: '🌿' },
      harvesting: { name: 'Harvesting', startMonth: 12, endMonth: 2, color: 'hsl(45, 93%, 47%)', icon: '🍅' },
    },
    tips: [
      'Stake plants for better fruit quality',
      'Mulching reduces soil-borne diseases',
      'Harvest at breaker stage for longer shelf life'
    ]
  },
  {
    id: 'banana',
    name: 'Banana',
    nameInTamil: 'வாழை',
    icon: '🍌',
    waterRequirement: 'high',
    optimalTemp: { min: 20, max: 35 },
    phases: {
      planting: { name: 'Planting', startMonth: 2, endMonth: 3, color: 'hsl(142, 76%, 36%)', icon: '🌱' },
      growing: { name: 'Growing', startMonth: 3, endMonth: 11, color: 'hsl(82, 85%, 45%)', icon: '🌿' },
      harvesting: { name: 'Harvesting', startMonth: 11, endMonth: 2, color: 'hsl(45, 93%, 47%)', icon: '🍌' },
    },
    tips: [
      'Irrigate every 3-4 days in summer',
      'Prop bunches to prevent lodging',
      'Harvest when fingers are 3/4 round'
    ]
  },
  {
    id: 'maize',
    name: 'Maize (Corn)',
    nameInTamil: 'மக்காச்சோளம்',
    icon: '🌽',
    waterRequirement: 'medium',
    optimalTemp: { min: 18, max: 32 },
    phases: {
      planting: { name: 'Sowing', startMonth: 6, endMonth: 7, color: 'hsl(142, 76%, 36%)', icon: '🌱' },
      growing: { name: 'Growing', startMonth: 7, endMonth: 9, color: 'hsl(82, 85%, 45%)', icon: '🌿' },
      harvesting: { name: 'Harvesting', startMonth: 9, endMonth: 10, color: 'hsl(45, 93%, 47%)', icon: '🌽' },
    },
    tips: [
      'Critical irrigation at tasseling stage',
      'Avoid water stress during grain filling',
      'Harvest when kernels dent'
    ]
  },
  // Millets
  {
    id: 'pearl-millet',
    name: 'Pearl Millet (Bajra)',
    nameInTamil: 'கம்பு',
    icon: '🌿',
    waterRequirement: 'low',
    optimalTemp: { min: 25, max: 35 },
    phases: {
      planting: { name: 'Sowing', startMonth: 6, endMonth: 7, color: 'hsl(142, 76%, 36%)', icon: '🌱' },
      growing: { name: 'Growing', startMonth: 7, endMonth: 9, color: 'hsl(82, 85%, 45%)', icon: '🌿' },
      harvesting: { name: 'Harvesting', startMonth: 9, endMonth: 10, color: 'hsl(45, 93%, 47%)', icon: '🌾' },
    },
    tips: [
      'Drought tolerant - minimal irrigation needed',
      'Best for sandy and light soils',
      'Harvest when grains are hard and gray'
    ]
  },
  {
    id: 'finger-millet',
    name: 'Finger Millet (Ragi)',
    nameInTamil: 'கேழ்வரகு',
    icon: '🌾',
    waterRequirement: 'low',
    optimalTemp: { min: 20, max: 30 },
    phases: {
      planting: { name: 'Sowing', startMonth: 5, endMonth: 6, color: 'hsl(142, 76%, 36%)', icon: '🌱' },
      growing: { name: 'Growing', startMonth: 6, endMonth: 9, color: 'hsl(82, 85%, 45%)', icon: '🌿' },
      harvesting: { name: 'Harvesting', startMonth: 9, endMonth: 10, color: 'hsl(45, 93%, 47%)', icon: '🌾' },
    },
    tips: [
      'Excellent for rainfed conditions',
      'Rich in calcium and iron',
      'Harvest when earheads turn brown'
    ]
  },
  {
    id: 'sorghum',
    name: 'Sorghum (Jowar)',
    nameInTamil: 'சோளம்',
    icon: '🌿',
    waterRequirement: 'low',
    optimalTemp: { min: 25, max: 35 },
    phases: {
      planting: { name: 'Sowing', startMonth: 6, endMonth: 7, color: 'hsl(142, 76%, 36%)', icon: '🌱' },
      growing: { name: 'Growing', startMonth: 7, endMonth: 9, color: 'hsl(82, 85%, 45%)', icon: '🌿' },
      harvesting: { name: 'Harvesting', startMonth: 10, endMonth: 11, color: 'hsl(45, 93%, 47%)', icon: '🌾' },
    },
    tips: [
      'Highly drought resistant crop',
      'Can grow in poor soils',
      'Used for food, fodder, and biofuel'
    ]
  },
  {
    id: 'foxtail-millet',
    name: 'Foxtail Millet',
    nameInTamil: 'தினை',
    icon: '🌾',
    waterRequirement: 'low',
    optimalTemp: { min: 20, max: 30 },
    phases: {
      planting: { name: 'Sowing', startMonth: 6, endMonth: 7, color: 'hsl(142, 76%, 36%)', icon: '🌱' },
      growing: { name: 'Growing', startMonth: 7, endMonth: 8, color: 'hsl(82, 85%, 45%)', icon: '🌿' },
      harvesting: { name: 'Harvesting', startMonth: 9, endMonth: 10, color: 'hsl(45, 93%, 47%)', icon: '🌾' },
    },
    tips: [
      'Short duration crop (60-70 days)',
      'Good for intercropping',
      'High nutritional value'
    ]
  },
  // Pulses
  {
    id: 'chickpea',
    name: 'Chickpea (Chana)',
    nameInTamil: 'கொண்டைக்கடலை',
    icon: '🫘',
    waterRequirement: 'low',
    optimalTemp: { min: 15, max: 25 },
    phases: {
      planting: { name: 'Sowing', startMonth: 10, endMonth: 11, color: 'hsl(142, 76%, 36%)', icon: '🌱' },
      growing: { name: 'Growing', startMonth: 11, endMonth: 2, color: 'hsl(82, 85%, 45%)', icon: '🌿' },
      harvesting: { name: 'Harvesting', startMonth: 2, endMonth: 3, color: 'hsl(45, 93%, 47%)', icon: '🫘' },
    },
    tips: [
      'Rabi season crop - cool weather preferred',
      'Avoid waterlogging at all stages',
      'Harvest when leaves turn yellow and drop'
    ]
  },
  {
    id: 'pigeon-pea',
    name: 'Pigeon Pea (Toor Dal)',
    nameInTamil: 'துவரை',
    icon: '🫛',
    waterRequirement: 'low',
    optimalTemp: { min: 18, max: 30 },
    phases: {
      planting: { name: 'Sowing', startMonth: 6, endMonth: 7, color: 'hsl(142, 76%, 36%)', icon: '🌱' },
      growing: { name: 'Growing', startMonth: 7, endMonth: 11, color: 'hsl(82, 85%, 45%)', icon: '🌿' },
      harvesting: { name: 'Harvesting', startMonth: 12, endMonth: 2, color: 'hsl(45, 93%, 47%)', icon: '🫛' },
    },
    tips: [
      'Deep rooted - drought tolerant',
      'Good for soil nitrogen fixation',
      'Harvest when 80% pods turn brown'
    ]
  },
  {
    id: 'black-gram',
    name: 'Black Gram (Urad)',
    nameInTamil: 'உளுந்து',
    icon: '🫘',
    waterRequirement: 'medium',
    optimalTemp: { min: 25, max: 35 },
    phases: {
      planting: { name: 'Sowing', startMonth: 7, endMonth: 8, color: 'hsl(142, 76%, 36%)', icon: '🌱' },
      growing: { name: 'Growing', startMonth: 8, endMonth: 10, color: 'hsl(82, 85%, 45%)', icon: '🌿' },
      harvesting: { name: 'Harvesting', startMonth: 10, endMonth: 11, color: 'hsl(45, 93%, 47%)', icon: '🫘' },
    },
    tips: [
      'Short duration crop (70-90 days)',
      'Sensitive to waterlogging',
      'Harvest when pods turn black'
    ]
  },
  {
    id: 'green-gram',
    name: 'Green Gram (Moong)',
    nameInTamil: 'பச்சைப் பயறு',
    icon: '🫛',
    waterRequirement: 'low',
    optimalTemp: { min: 25, max: 35 },
    phases: {
      planting: { name: 'Sowing', startMonth: 3, endMonth: 4, color: 'hsl(142, 76%, 36%)', icon: '🌱' },
      growing: { name: 'Growing', startMonth: 4, endMonth: 5, color: 'hsl(82, 85%, 45%)', icon: '🌿' },
      harvesting: { name: 'Harvesting', startMonth: 6, endMonth: 7, color: 'hsl(45, 93%, 47%)', icon: '🫛' },
    },
    tips: [
      'Fast growing - 60-75 days duration',
      'Good as catch crop or intercrop',
      'Pick pods in 2-3 harvests'
    ]
  },
  {
    id: 'lentil',
    name: 'Lentil (Masoor)',
    nameInTamil: 'மசூர் பருப்பு',
    icon: '🫘',
    waterRequirement: 'low',
    optimalTemp: { min: 15, max: 25 },
    phases: {
      planting: { name: 'Sowing', startMonth: 10, endMonth: 11, color: 'hsl(142, 76%, 36%)', icon: '🌱' },
      growing: { name: 'Growing', startMonth: 11, endMonth: 2, color: 'hsl(82, 85%, 45%)', icon: '🌿' },
      harvesting: { name: 'Harvesting', startMonth: 2, endMonth: 3, color: 'hsl(45, 93%, 47%)', icon: '🫘' },
    },
    tips: [
      'Cool season crop - rabi season',
      'Light irrigation at flowering only',
      'Harvest when lower pods turn brown'
    ]
  },
  // Vegetables
  {
    id: 'onion',
    name: 'Onion',
    nameInTamil: 'வெங்காயம்',
    icon: '🧅',
    waterRequirement: 'medium',
    optimalTemp: { min: 13, max: 24 },
    phases: {
      planting: { name: 'Transplanting', startMonth: 10, endMonth: 12, color: 'hsl(142, 76%, 36%)', icon: '🌱' },
      growing: { name: 'Growing', startMonth: 12, endMonth: 2, color: 'hsl(82, 85%, 45%)', icon: '🌿' },
      harvesting: { name: 'Harvesting', startMonth: 3, endMonth: 4, color: 'hsl(45, 93%, 47%)', icon: '🧅' },
    },
    tips: [
      'Stop irrigation 10 days before harvest',
      'Cure bulbs in shade for 10-15 days',
      'Harvest when 50% tops fall over'
    ]
  },
  {
    id: 'potato',
    name: 'Potato',
    nameInTamil: 'உருளைக்கிழங்கு',
    icon: '🥔',
    waterRequirement: 'medium',
    optimalTemp: { min: 15, max: 25 },
    phases: {
      planting: { name: 'Planting', startMonth: 10, endMonth: 11, color: 'hsl(142, 76%, 36%)', icon: '🌱' },
      growing: { name: 'Growing', startMonth: 11, endMonth: 1, color: 'hsl(82, 85%, 45%)', icon: '🌿' },
      harvesting: { name: 'Harvesting', startMonth: 1, endMonth: 2, color: 'hsl(45, 93%, 47%)', icon: '🥔' },
    },
    tips: [
      'Earthing up improves tuber yield',
      'Avoid waterlogging - causes rotting',
      'Harvest when vines turn yellow and dry'
    ]
  },
  {
    id: 'chilli',
    name: 'Chilli',
    nameInTamil: 'மிளகாய்',
    icon: '🌶️',
    waterRequirement: 'medium',
    optimalTemp: { min: 20, max: 30 },
    phases: {
      planting: { name: 'Transplanting', startMonth: 7, endMonth: 8, color: 'hsl(142, 76%, 36%)', icon: '🌱' },
      growing: { name: 'Growing', startMonth: 8, endMonth: 11, color: 'hsl(82, 85%, 45%)', icon: '🌿' },
      harvesting: { name: 'Harvesting', startMonth: 11, endMonth: 2, color: 'hsl(45, 93%, 47%)', icon: '🌶️' },
    },
    tips: [
      'Multiple harvests possible',
      'Avoid overhead irrigation',
      'Dry red chillies in sun for 5-7 days'
    ]
  },
  {
    id: 'brinjal',
    name: 'Brinjal (Eggplant)',
    nameInTamil: 'கத்திரிக்காய்',
    icon: '🍆',
    waterRequirement: 'medium',
    optimalTemp: { min: 22, max: 30 },
    phases: {
      planting: { name: 'Transplanting', startMonth: 6, endMonth: 7, color: 'hsl(142, 76%, 36%)', icon: '🌱' },
      growing: { name: 'Growing', startMonth: 7, endMonth: 9, color: 'hsl(82, 85%, 45%)', icon: '🌿' },
      harvesting: { name: 'Harvesting', startMonth: 9, endMonth: 12, color: 'hsl(45, 93%, 47%)', icon: '🍆' },
    },
    tips: [
      'Harvest when fruits are glossy',
      'Regular picking increases yield',
      'Stake tall varieties for support'
    ]
  },
  {
    id: 'okra',
    name: 'Okra (Bhindi)',
    nameInTamil: 'வெண்டைக்காய்',
    icon: '🥒',
    waterRequirement: 'medium',
    optimalTemp: { min: 24, max: 35 },
    phases: {
      planting: { name: 'Sowing', startMonth: 2, endMonth: 3, color: 'hsl(142, 76%, 36%)', icon: '🌱' },
      growing: { name: 'Growing', startMonth: 3, endMonth: 5, color: 'hsl(82, 85%, 45%)', icon: '🌿' },
      harvesting: { name: 'Harvesting', startMonth: 5, endMonth: 8, color: 'hsl(45, 93%, 47%)', icon: '🥒' },
    },
    tips: [
      'Harvest every 2-3 days when tender',
      'Delay makes pods fibrous',
      'Summer and rainy season crop'
    ]
  },
  // Oilseeds & Cash Crops
  {
    id: 'mustard',
    name: 'Mustard',
    nameInTamil: 'கடுகு',
    icon: '🌻',
    waterRequirement: 'low',
    optimalTemp: { min: 10, max: 25 },
    phases: {
      planting: { name: 'Sowing', startMonth: 10, endMonth: 11, color: 'hsl(142, 76%, 36%)', icon: '🌱' },
      growing: { name: 'Growing', startMonth: 11, endMonth: 1, color: 'hsl(82, 85%, 45%)', icon: '🌿' },
      harvesting: { name: 'Harvesting', startMonth: 2, endMonth: 3, color: 'hsl(45, 93%, 47%)', icon: '🌻' },
    },
    tips: [
      'Rabi oilseed crop - cool weather',
      'One irrigation at flowering stage',
      'Harvest when pods turn yellow-brown'
    ]
  },
  {
    id: 'sunflower',
    name: 'Sunflower',
    nameInTamil: 'சூரியகாந்தி',
    icon: '🌻',
    waterRequirement: 'medium',
    optimalTemp: { min: 20, max: 30 },
    phases: {
      planting: { name: 'Sowing', startMonth: 1, endMonth: 2, color: 'hsl(142, 76%, 36%)', icon: '🌱' },
      growing: { name: 'Growing', startMonth: 2, endMonth: 4, color: 'hsl(82, 85%, 45%)', icon: '🌿' },
      harvesting: { name: 'Harvesting', startMonth: 4, endMonth: 5, color: 'hsl(45, 93%, 47%)', icon: '🌻' },
    },
    tips: [
      'Deep taproots - drought tolerant',
      'Head faces east when mature',
      'Harvest when back of head turns brown'
    ]
  },
  {
    id: 'soybean',
    name: 'Soybean',
    nameInTamil: 'சோயாபீன்',
    icon: '🫘',
    waterRequirement: 'medium',
    optimalTemp: { min: 20, max: 30 },
    phases: {
      planting: { name: 'Sowing', startMonth: 6, endMonth: 7, color: 'hsl(142, 76%, 36%)', icon: '🌱' },
      growing: { name: 'Growing', startMonth: 7, endMonth: 9, color: 'hsl(82, 85%, 45%)', icon: '🌿' },
      harvesting: { name: 'Harvesting', startMonth: 10, endMonth: 11, color: 'hsl(45, 93%, 47%)', icon: '🫘' },
    },
    tips: [
      'Kharif oilseed crop',
      'Fixes nitrogen in soil',
      'Harvest when leaves drop and pods rattle'
    ]
  },
  {
    id: 'turmeric',
    name: 'Turmeric',
    nameInTamil: 'மஞ்சள்',
    icon: '🧡',
    waterRequirement: 'high',
    optimalTemp: { min: 20, max: 30 },
    phases: {
      planting: { name: 'Planting', startMonth: 5, endMonth: 6, color: 'hsl(142, 76%, 36%)', icon: '🌱' },
      growing: { name: 'Growing', startMonth: 6, endMonth: 12, color: 'hsl(82, 85%, 45%)', icon: '🌿' },
      harvesting: { name: 'Harvesting', startMonth: 1, endMonth: 2, color: 'hsl(45, 93%, 47%)', icon: '🧡' },
    },
    tips: [
      '8-9 months duration crop',
      'Mulching helps retain moisture',
      'Harvest when leaves turn yellow and dry'
    ]
  },
  {
    id: 'ginger',
    name: 'Ginger',
    nameInTamil: 'இஞ்சி',
    icon: '🫚',
    waterRequirement: 'high',
    optimalTemp: { min: 20, max: 30 },
    phases: {
      planting: { name: 'Planting', startMonth: 4, endMonth: 5, color: 'hsl(142, 76%, 36%)', icon: '🌱' },
      growing: { name: 'Growing', startMonth: 5, endMonth: 11, color: 'hsl(82, 85%, 45%)', icon: '🌿' },
      harvesting: { name: 'Harvesting', startMonth: 12, endMonth: 1, color: 'hsl(45, 93%, 47%)', icon: '🫚' },
    },
    tips: [
      'Shade tolerant - good for intercropping',
      'Mulch heavily to retain moisture',
      'Harvest when leaves turn yellow'
    ]
  },
  // Fruits
  {
    id: 'mango',
    name: 'Mango',
    nameInTamil: 'மாம்பழம்',
    icon: '🥭',
    waterRequirement: 'low',
    optimalTemp: { min: 24, max: 40 },
    phases: {
      planting: { name: 'Flowering', startMonth: 1, endMonth: 2, color: 'hsl(142, 76%, 36%)', icon: '🌸' },
      growing: { name: 'Fruit Dev.', startMonth: 2, endMonth: 4, color: 'hsl(82, 85%, 45%)', icon: '🌿' },
      harvesting: { name: 'Harvesting', startMonth: 4, endMonth: 6, color: 'hsl(45, 93%, 47%)', icon: '🥭' },
    },
    tips: [
      'Withhold irrigation during flowering',
      'Bagging protects from fruit fly',
      'Harvest when shoulder develops'
    ]
  },
  {
    id: 'coconut',
    name: 'Coconut',
    nameInTamil: 'தேங்காய்',
    icon: '🥥',
    waterRequirement: 'high',
    optimalTemp: { min: 20, max: 35 },
    phases: {
      planting: { name: 'Year-round', startMonth: 6, endMonth: 8, color: 'hsl(142, 76%, 36%)', icon: '🌴' },
      growing: { name: 'Growing', startMonth: 1, endMonth: 12, color: 'hsl(82, 85%, 45%)', icon: '🌿' },
      harvesting: { name: 'Harvesting', startMonth: 1, endMonth: 12, color: 'hsl(45, 93%, 47%)', icon: '🥥' },
    },
    tips: [
      'Year-round harvesting every 45 days',
      'Basin irrigation is most effective',
      'Apply husk burial for moisture retention'
    ]
  },
  {
    id: 'papaya',
    name: 'Papaya',
    nameInTamil: 'பப்பாளி',
    icon: '🍈',
    waterRequirement: 'medium',
    optimalTemp: { min: 22, max: 35 },
    phases: {
      planting: { name: 'Planting', startMonth: 6, endMonth: 7, color: 'hsl(142, 76%, 36%)', icon: '🌱' },
      growing: { name: 'Growing', startMonth: 7, endMonth: 12, color: 'hsl(82, 85%, 45%)', icon: '🌿' },
      harvesting: { name: 'Harvesting', startMonth: 1, endMonth: 12, color: 'hsl(45, 93%, 47%)', icon: '🍈' },
    },
    tips: [
      'Fruits in 9-12 months from planting',
      'Avoid waterlogging - causes root rot',
      'Harvest when yellow streaks appear'
    ]
  }
];

export const months = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
];

export const getMonthName = (monthIndex: number): string => {
  return months[monthIndex % 12];
};

export const isInPhase = (currentMonth: number, startMonth: number, endMonth: number): boolean => {
  if (startMonth <= endMonth) {
    return currentMonth >= startMonth && currentMonth <= endMonth;
  }
  // Handle wrap-around (e.g., Nov to Feb)
  return currentMonth >= startMonth || currentMonth <= endMonth;
};
