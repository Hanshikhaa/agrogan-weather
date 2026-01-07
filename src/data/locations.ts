export interface Location {
  id: string;
  name: string;
  state: string;
  country: string;
  lat: number;
  lon: number;
  region: 'north' | 'south' | 'east' | 'west' | 'central';
}

export interface FarmingAdvisory {
  crops: string[];
  advisory: string;
  bestPractices: string;
}

// Region-based farming data
export const regionFarmingData: Record<Location['region'], FarmingAdvisory> = {
  north: {
    crops: ['Wheat', 'Rice', 'Mustard', 'Sugarcane', 'Barley'],
    advisory: 'North India plains are ideal for rabi crops. Focus on wheat cultivation during winter months.',
    bestPractices: 'Use drip irrigation during dry spells. Consider crop rotation with legumes for soil health.',
  },
  south: {
    crops: ['Rice', 'Coconut', 'Coffee', 'Spices', 'Banana'],
    advisory: 'Tropical climate supports year-round cultivation. Monitor monsoon patterns for paddy.',
    bestPractices: 'Implement terracing in hilly areas. Use organic mulching to retain soil moisture.',
  },
  east: {
    crops: ['Rice', 'Jute', 'Tea', 'Maize', 'Vegetables'],
    advisory: 'High rainfall region. Focus on flood-resistant rice varieties during monsoon.',
    bestPractices: 'Ensure proper drainage systems. Practice integrated pest management for tea gardens.',
  },
  west: {
    crops: ['Cotton', 'Groundnut', 'Soybean', 'Onion', 'Grapes'],
    advisory: 'Semi-arid conditions suit cotton and oilseeds. Water conservation is critical.',
    bestPractices: 'Use mulching and drip irrigation. Consider drought-resistant crop varieties.',
  },
  central: {
    crops: ['Soybean', 'Wheat', 'Pulses', 'Cotton', 'Maize'],
    advisory: 'Black soil region ideal for soybean and cotton. Plan irrigation carefully.',
    bestPractices: 'Practice deep plowing for water retention. Use organic fertilizers for soil enrichment.',
  },
};

export const getFarmingAdvisory = (location: Location): FarmingAdvisory => {
  return regionFarmingData[location.region];
};

export interface WeatherData {
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  rainfall: number;
  forecast: string;
  icon: 'sunny' | 'cloudy' | 'rainy' | 'stormy' | 'foggy';
}

export const locations: Location[] = [
  // Major Cities
  { id: 'delhi', name: 'New Delhi', state: 'Delhi', country: 'India', lat: 28.6139, lon: 77.209, region: 'north' },
  { id: 'mumbai', name: 'Mumbai', state: 'Maharashtra', country: 'India', lat: 19.076, lon: 72.8777, region: 'west' },
  { id: 'bangalore', name: 'Bangalore', state: 'Karnataka', country: 'India', lat: 12.9716, lon: 77.5946, region: 'south' },
  { id: 'chennai', name: 'Chennai', state: 'Tamil Nadu', country: 'India', lat: 13.0827, lon: 80.2707, region: 'south' },
  { id: 'hyderabad', name: 'Hyderabad', state: 'Telangana', country: 'India', lat: 17.385, lon: 78.4867, region: 'south' },
  { id: 'kolkata', name: 'Kolkata', state: 'West Bengal', country: 'India', lat: 22.5726, lon: 88.3639, region: 'east' },
  { id: 'pune', name: 'Pune', state: 'Maharashtra', country: 'India', lat: 18.5204, lon: 73.8567, region: 'west' },
  { id: 'jaipur', name: 'Jaipur', state: 'Rajasthan', country: 'India', lat: 26.9124, lon: 75.7873, region: 'west' },
  { id: 'lucknow', name: 'Lucknow', state: 'Uttar Pradesh', country: 'India', lat: 26.8467, lon: 80.9462, region: 'north' },
  { id: 'ahmedabad', name: 'Ahmedabad', state: 'Gujarat', country: 'India', lat: 23.0225, lon: 72.5714, region: 'west' },
  
  // North India
  { id: 'chandigarh', name: 'Chandigarh', state: 'Chandigarh', country: 'India', lat: 30.7333, lon: 76.7794, region: 'north' },
  { id: 'amritsar', name: 'Amritsar', state: 'Punjab', country: 'India', lat: 31.6340, lon: 74.8723, region: 'north' },
  { id: 'ludhiana', name: 'Ludhiana', state: 'Punjab', country: 'India', lat: 30.9010, lon: 75.8573, region: 'north' },
  { id: 'dehradun', name: 'Dehradun', state: 'Uttarakhand', country: 'India', lat: 30.3165, lon: 78.0322, region: 'north' },
  { id: 'shimla', name: 'Shimla', state: 'Himachal Pradesh', country: 'India', lat: 31.1048, lon: 77.1734, region: 'north' },
  { id: 'srinagar', name: 'Srinagar', state: 'Jammu & Kashmir', country: 'India', lat: 34.0837, lon: 74.7973, region: 'north' },
  { id: 'jammu', name: 'Jammu', state: 'Jammu & Kashmir', country: 'India', lat: 32.7266, lon: 74.8570, region: 'north' },
  
  // West India
  { id: 'surat', name: 'Surat', state: 'Gujarat', country: 'India', lat: 21.1702, lon: 72.8311, region: 'west' },
  { id: 'vadodara', name: 'Vadodara', state: 'Gujarat', country: 'India', lat: 22.3072, lon: 73.1812, region: 'west' },
  { id: 'rajkot', name: 'Rajkot', state: 'Gujarat', country: 'India', lat: 22.3039, lon: 70.8022, region: 'west' },
  { id: 'nagpur', name: 'Nagpur', state: 'Maharashtra', country: 'India', lat: 21.1458, lon: 79.0882, region: 'central' },
  { id: 'nashik', name: 'Nashik', state: 'Maharashtra', country: 'India', lat: 19.9975, lon: 73.7898, region: 'west' },
  { id: 'aurangabad', name: 'Aurangabad', state: 'Maharashtra', country: 'India', lat: 19.8762, lon: 75.3433, region: 'west' },
  { id: 'goa', name: 'Panaji (Goa)', state: 'Goa', country: 'India', lat: 15.4909, lon: 73.8278, region: 'west' },
  
  // South India
  { id: 'kochi', name: 'Kochi', state: 'Kerala', country: 'India', lat: 9.9312, lon: 76.2673, region: 'south' },
  { id: 'thiruvananthapuram', name: 'Thiruvananthapuram', state: 'Kerala', country: 'India', lat: 8.5241, lon: 76.9366, region: 'south' },
  { id: 'coimbatore', name: 'Coimbatore', state: 'Tamil Nadu', country: 'India', lat: 11.0168, lon: 76.9558, region: 'south' },
  { id: 'madurai', name: 'Madurai', state: 'Tamil Nadu', country: 'India', lat: 9.9252, lon: 78.1198, region: 'south' },
  { id: 'mysore', name: 'Mysore', state: 'Karnataka', country: 'India', lat: 12.2958, lon: 76.6394, region: 'south' },
  { id: 'mangalore', name: 'Mangalore', state: 'Karnataka', country: 'India', lat: 12.9141, lon: 74.8560, region: 'south' },
  { id: 'visakhapatnam', name: 'Visakhapatnam', state: 'Andhra Pradesh', country: 'India', lat: 17.6868, lon: 83.2185, region: 'south' },
  { id: 'vijayawada', name: 'Vijayawada', state: 'Andhra Pradesh', country: 'India', lat: 16.5062, lon: 80.6480, region: 'south' },
  
  // East India
  { id: 'bhubaneswar', name: 'Bhubaneswar', state: 'Odisha', country: 'India', lat: 20.2961, lon: 85.8245, region: 'east' },
  { id: 'patna', name: 'Patna', state: 'Bihar', country: 'India', lat: 25.5941, lon: 85.1376, region: 'east' },
  { id: 'ranchi', name: 'Ranchi', state: 'Jharkhand', country: 'India', lat: 23.3441, lon: 85.3096, region: 'east' },
  { id: 'guwahati', name: 'Guwahati', state: 'Assam', country: 'India', lat: 26.1445, lon: 91.7362, region: 'east' },
  { id: 'imphal', name: 'Imphal', state: 'Manipur', country: 'India', lat: 24.8170, lon: 93.9368, region: 'east' },
  { id: 'shillong', name: 'Shillong', state: 'Meghalaya', country: 'India', lat: 25.5788, lon: 91.8933, region: 'east' },
  
  // Central India
  { id: 'bhopal', name: 'Bhopal', state: 'Madhya Pradesh', country: 'India', lat: 23.2599, lon: 77.4126, region: 'central' },
  { id: 'indore', name: 'Indore', state: 'Madhya Pradesh', country: 'India', lat: 22.7196, lon: 75.8577, region: 'central' },
  { id: 'raipur', name: 'Raipur', state: 'Chhattisgarh', country: 'India', lat: 21.2514, lon: 81.6296, region: 'central' },
  { id: 'varanasi', name: 'Varanasi', state: 'Uttar Pradesh', country: 'India', lat: 25.3176, lon: 82.9739, region: 'central' },
  { id: 'kanpur', name: 'Kanpur', state: 'Uttar Pradesh', country: 'India', lat: 26.4499, lon: 80.3319, region: 'central' },
  { id: 'agra', name: 'Agra', state: 'Uttar Pradesh', country: 'India', lat: 27.1767, lon: 78.0081, region: 'north' },
  
  // Rajasthan
  { id: 'jodhpur', name: 'Jodhpur', state: 'Rajasthan', country: 'India', lat: 26.2389, lon: 73.0243, region: 'west' },
  { id: 'udaipur', name: 'Udaipur', state: 'Rajasthan', country: 'India', lat: 24.5854, lon: 73.7125, region: 'west' },
  { id: 'bikaner', name: 'Bikaner', state: 'Rajasthan', country: 'India', lat: 28.0229, lon: 73.3119, region: 'west' },
  { id: 'kota', name: 'Kota', state: 'Rajasthan', country: 'India', lat: 25.2138, lon: 75.8648, region: 'west' },
];

// Weather images for GAN visualization
export const weatherImages: Record<string, string> = {
  sunny: 'https://images.unsplash.com/photo-1601297183305-6df142704ea2?w=400&h=300&fit=crop',
  cloudy: 'https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=400&h=300&fit=crop',
  rainy: 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?w=400&h=300&fit=crop',
  stormy: 'https://images.unsplash.com/photo-1605727216801-e27ce1d0cc28?w=400&h=300&fit=crop',
  foggy: 'https://images.unsplash.com/photo-1487621167305-5d248087c724?w=400&h=300&fit=crop',
};

// Mock weather data for demo - will be replaced with real API/GAN predictions
export const getMockWeatherData = (locationId: string): WeatherData => {
  const weatherTypes: WeatherData['icon'][] = ['sunny', 'cloudy', 'rainy', 'stormy', 'foggy'];
  const conditions = {
    sunny: ['Hot & Sunny', 'Clear Skies', 'Warm & Pleasant', 'High UV Index'],
    cloudy: ['Partly Cloudy', 'Overcast', 'Light Clouds', 'Mild Conditions'],
    rainy: ['Light Rain', 'Monsoon Showers', 'Heavy Rainfall', 'Thunderstorms'],
    stormy: ['Severe Storm', 'Heavy Thunderstorm', 'Cyclone Warning', 'Strong Winds'],
    foggy: ['Dense Fog', 'Morning Mist', 'Low Visibility', 'Hazy Conditions'],
  };

  // Generate consistent weather for each location based on ID hash
  const hash = locationId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const weatherType = weatherTypes[hash % weatherTypes.length];
  const condition = conditions[weatherType][hash % conditions[weatherType].length];
  
  const baseTemp = {
    sunny: 32,
    cloudy: 27,
    rainy: 24,
    stormy: 22,
    foggy: 18,
  };

  return {
    temperature: baseTemp[weatherType] + (hash % 10) - 5,
    condition,
    humidity: 40 + (hash % 50),
    windSpeed: 5 + (hash % 25),
    rainfall: weatherType === 'rainy' || weatherType === 'stormy' ? 10 + (hash % 40) : 0,
    forecast: `${condition} expected to continue`,
    icon: weatherType,
  };
};
