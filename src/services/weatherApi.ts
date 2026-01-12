import { WeatherData } from '@/data/locations';

// Use Supabase Edge Function as backend
const API_BASE_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/weather-api`;

export interface PredictionResponse {
  success: boolean;
  image: string;
  verified: boolean;
  confidence: number;
  weather_type: string;
  temperature?: number;
  humidity?: number;
  windSpeed?: number;
  rainfall?: number;
}

export interface WeatherApiResponse {
  success: boolean;
  weather: WeatherData;
  error?: string;
}

export const weatherApi = {
  /**
   * Get weather prediction from the Flask GAN backend
   */
  async getPrediction(locationId: string, weatherType?: number): Promise<PredictionResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/predict`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          location_id: locationId,
          weather_type: weatherType ?? Math.floor(Math.random() * 5),
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to fetch prediction:', error);
      throw error;
    }
  },

  /**
   * Get current weather data for a location
   */
  async getWeather(locationId: string): Promise<WeatherApiResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/weather/${locationId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to fetch weather:', error);
      throw error;
    }
  },

  /**
   * Check if the backend is available
   */
  async healthCheck(): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/health`, {
        method: 'GET',
        signal: AbortSignal.timeout(3000),
      });
      return response.ok;
    } catch {
      return false;
    }
  },
};

export default weatherApi;
