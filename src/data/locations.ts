export interface Location {
  id: string;
  name: string;
  state: string;
  country: string;
  lat: number;
  lon: number;
}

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
  { id: 'delhi', name: 'New Delhi', state: 'Delhi', country: 'India', lat: 28.6139, lon: 77.209 },
  { id: 'mumbai', name: 'Mumbai', state: 'Maharashtra', country: 'India', lat: 19.076, lon: 72.8777 },
  { id: 'bangalore', name: 'Bangalore', state: 'Karnataka', country: 'India', lat: 12.9716, lon: 77.5946 },
  { id: 'chennai', name: 'Chennai', state: 'Tamil Nadu', country: 'India', lat: 13.0827, lon: 80.2707 },
  { id: 'hyderabad', name: 'Hyderabad', state: 'Telangana', country: 'India', lat: 17.385, lon: 78.4867 },
  { id: 'kolkata', name: 'Kolkata', state: 'West Bengal', country: 'India', lat: 22.5726, lon: 88.3639 },
  { id: 'pune', name: 'Pune', state: 'Maharashtra', country: 'India', lat: 18.5204, lon: 73.8567 },
  { id: 'jaipur', name: 'Jaipur', state: 'Rajasthan', country: 'India', lat: 26.9124, lon: 75.7873 },
  { id: 'lucknow', name: 'Lucknow', state: 'Uttar Pradesh', country: 'India', lat: 26.8467, lon: 80.9462 },
  { id: 'ahmedabad', name: 'Ahmedabad', state: 'Gujarat', country: 'India', lat: 23.0225, lon: 72.5714 },
];

// Mock weather data for demo - will be replaced with real API/GAN predictions
export const getMockWeatherData = (locationId: string): WeatherData => {
  const weatherOptions: Record<string, WeatherData> = {
    delhi: { temperature: 32, condition: 'Hot & Humid', humidity: 65, windSpeed: 12, rainfall: 0, forecast: 'Clear skies expected', icon: 'sunny' },
    mumbai: { temperature: 29, condition: 'Partly Cloudy', humidity: 78, windSpeed: 18, rainfall: 5, forecast: 'Light showers possible', icon: 'cloudy' },
    bangalore: { temperature: 25, condition: 'Pleasant', humidity: 55, windSpeed: 8, rainfall: 0, forecast: 'Comfortable weather', icon: 'sunny' },
    chennai: { temperature: 34, condition: 'Hot & Sunny', humidity: 70, windSpeed: 15, rainfall: 0, forecast: 'High UV index', icon: 'sunny' },
    hyderabad: { temperature: 30, condition: 'Warm', humidity: 60, windSpeed: 10, rainfall: 2, forecast: 'Mild conditions', icon: 'cloudy' },
    kolkata: { temperature: 33, condition: 'Hot & Humid', humidity: 80, windSpeed: 14, rainfall: 15, forecast: 'Monsoon showers likely', icon: 'rainy' },
    pune: { temperature: 27, condition: 'Moderate', humidity: 58, windSpeed: 9, rainfall: 3, forecast: 'Pleasant evening', icon: 'cloudy' },
    jaipur: { temperature: 38, condition: 'Very Hot', humidity: 35, windSpeed: 20, rainfall: 0, forecast: 'Dust expected', icon: 'sunny' },
    lucknow: { temperature: 35, condition: 'Hot', humidity: 55, windSpeed: 11, rainfall: 0, forecast: 'Clear weather', icon: 'sunny' },
    ahmedabad: { temperature: 36, condition: 'Hot & Dry', humidity: 40, windSpeed: 16, rainfall: 0, forecast: 'Intense heat', icon: 'sunny' },
  };

  return weatherOptions[locationId] || weatherOptions.delhi;
};
