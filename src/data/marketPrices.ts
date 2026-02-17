export interface CropPrice {
  id: string;
  crop: string;
  variety: string;
  state: string;
  mandi: string;
  minPrice: number;
  maxPrice: number;
  modalPrice: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  changePercent: number;
  lastUpdated: string;
}

export interface PriceHistory {
  date: string;
  price: number;
}

const states = [
  'Maharashtra', 'Punjab', 'Uttar Pradesh', 'Madhya Pradesh', 'Karnataka',
  'Rajasthan', 'Tamil Nadu', 'Gujarat', 'Andhra Pradesh', 'West Bengal'
];

const crops: { name: string; variety: string; basePrice: number }[] = [
  { name: 'Rice', variety: 'Basmati', basePrice: 3800 },
  { name: 'Rice', variety: 'Sona Masuri', basePrice: 3200 },
  { name: 'Wheat', variety: 'Lokwan', basePrice: 2600 },
  { name: 'Cotton', variety: 'Medium Staple', basePrice: 6800 },
  { name: 'Soybean', variety: 'Yellow', basePrice: 4500 },
  { name: 'Tomato', variety: 'Local', basePrice: 2200 },
  { name: 'Onion', variety: 'Red', basePrice: 1800 },
  { name: 'Potato', variety: 'Jyoti', basePrice: 1200 },
  { name: 'Sugarcane', variety: 'Co-86032', basePrice: 350 },
  { name: 'Groundnut', variety: 'Bold', basePrice: 5800 },
  { name: 'Chilli', variety: 'Teja', basePrice: 14000 },
  { name: 'Turmeric', variety: 'Finger', basePrice: 9500 },
  { name: 'Maize', variety: 'Yellow', basePrice: 2100 },
  { name: 'Mustard', variety: 'Black', basePrice: 5200 },
  { name: 'Banana', variety: 'Robusta', basePrice: 1500 },
];

const mandis: Record<string, string[]> = {
  'Maharashtra': ['Pune', 'Nashik', 'Nagpur', 'Aurangabad'],
  'Punjab': ['Ludhiana', 'Amritsar', 'Jalandhar', 'Bathinda'],
  'Uttar Pradesh': ['Lucknow', 'Agra', 'Varanasi', 'Kanpur'],
  'Madhya Pradesh': ['Indore', 'Bhopal', 'Jabalpur', 'Ujjain'],
  'Karnataka': ['Bangalore', 'Hubli', 'Mysore', 'Belgaum'],
  'Rajasthan': ['Jaipur', 'Jodhpur', 'Kota', 'Udaipur'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Salem'],
  'Gujarat': ['Ahmedabad', 'Rajkot', 'Surat', 'Vadodara'],
  'Andhra Pradesh': ['Hyderabad', 'Vijayawada', 'Guntur', 'Tirupati'],
  'West Bengal': ['Kolkata', 'Siliguri', 'Burdwan', 'Asansol'],
};

function seededRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export function getMarketPrices(stateFilter?: string): CropPrice[] {
  const prices: CropPrice[] = [];
  const filteredStates = stateFilter ? [stateFilter] : states;

  filteredStates.forEach((state, si) => {
    const stateMandis = mandis[state] || ['Local Mandi'];
    crops.forEach((crop, ci) => {
      const seed = si * 100 + ci;
      const variation = (seededRandom(seed) - 0.5) * 0.3;
      const modalPrice = Math.round(crop.basePrice * (1 + variation));
      const minPrice = Math.round(modalPrice * (0.85 + seededRandom(seed + 1) * 0.1));
      const maxPrice = Math.round(modalPrice * (1.05 + seededRandom(seed + 2) * 0.1));
      const trendRand = seededRandom(seed + 3);
      const trend = trendRand > 0.6 ? 'up' : trendRand > 0.3 ? 'stable' : 'down';
      const changePercent = parseFloat((seededRandom(seed + 4) * 8 - 2).toFixed(1));
      const mandiName = stateMandis[Math.floor(seededRandom(seed + 5) * stateMandis.length)];

      prices.push({
        id: `${state}-${crop.name}-${ci}`,
        crop: crop.name,
        variety: crop.variety,
        state,
        mandi: mandiName,
        minPrice,
        maxPrice,
        modalPrice,
        unit: 'per Quintal (₹)',
        trend,
        changePercent: trend === 'down' ? -Math.abs(changePercent) : trend === 'up' ? Math.abs(changePercent) : 0,
        lastUpdated: 'Today',
      });
    });
  });

  return prices;
}

export function getPriceHistory(cropName: string): PriceHistory[] {
  const baseCrop = crops.find(c => c.name === cropName) || crops[0];
  const history: PriceHistory[] = [];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  for (let i = 0; i < 12; i++) {
    const seed = cropName.length * 100 + i;
    const variation = (seededRandom(seed) - 0.5) * 0.25;
    history.push({
      date: months[i],
      price: Math.round(baseCrop.basePrice * (1 + variation)),
    });
  }
  return history;
}

export function getStates() {
  return states;
}

export function getUniqueCrops() {
  return [...new Set(crops.map(c => c.name))];
}
