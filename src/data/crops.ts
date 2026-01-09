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
