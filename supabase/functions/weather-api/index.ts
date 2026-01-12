import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Mock weather data for different locations
const weatherData: Record<string, any> = {
  'coimbatore': { temp: 28, humidity: 65, windSpeed: 12, rainfall: 2.5, condition: 'Partly Cloudy' },
  'salem': { temp: 32, humidity: 55, windSpeed: 8, rainfall: 0, condition: 'Sunny' },
  'madurai': { temp: 34, humidity: 60, windSpeed: 10, rainfall: 0, condition: 'Hot' },
  'trichy': { temp: 31, humidity: 58, windSpeed: 9, rainfall: 1.2, condition: 'Cloudy' },
  'chennai': { temp: 30, humidity: 75, windSpeed: 15, rainfall: 5, condition: 'Humid' },
  'tirunelveli': { temp: 33, humidity: 62, windSpeed: 11, rainfall: 0.5, condition: 'Warm' },
  'erode': { temp: 29, humidity: 60, windSpeed: 7, rainfall: 1, condition: 'Pleasant' },
  'thanjavur': { temp: 32, humidity: 70, windSpeed: 8, rainfall: 3, condition: 'Monsoon' },
};

const weatherTypes = ['Sunny', 'Cloudy', 'Rainy', 'Stormy', 'Foggy'];

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  const url = new URL(req.url);
  const path = url.pathname.replace('/weather-api', '');

  try {
    // Health check
    if (path === '/health' || path === '/api/health') {
      return new Response(JSON.stringify({ status: 'ok', message: 'Backend is running' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Get weather for location
    if (path.startsWith('/api/weather/')) {
      const locationId = path.replace('/api/weather/', '').toLowerCase();
      const weather = weatherData[locationId] || weatherData['coimbatore'];
      
      return new Response(JSON.stringify({
        success: true,
        weather: {
          temperature: weather.temp,
          humidity: weather.humidity,
          windSpeed: weather.windSpeed,
          rainfall: weather.rainfall,
          condition: weather.condition,
        },
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Prediction endpoint
    if (path === '/api/predict' && req.method === 'POST') {
      const body = await req.json();
      const locationId = (body.location_id || 'coimbatore').toLowerCase();
      const weatherTypeIndex = body.weather_type ?? Math.floor(Math.random() * 5);
      const weather = weatherData[locationId] || weatherData['coimbatore'];

      // Generate a mock base64 image (gradient placeholder)
      const mockImage = generateMockWeatherImage(weatherTypeIndex);

      return new Response(JSON.stringify({
        success: true,
        image: mockImage,
        verified: Math.random() > 0.3,
        confidence: 0.75 + Math.random() * 0.2,
        weather_type: weatherTypes[weatherTypeIndex],
        temperature: weather.temp,
        humidity: weather.humidity,
        windSpeed: weather.windSpeed,
        rainfall: weather.rainfall,
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ error: 'Not found' }), {
      status: 404,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error:', error);
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});

function generateMockWeatherImage(weatherType: number): string {
  // Return a simple SVG as base64 for different weather types
  const colors = [
    ['#FFD700', '#FFA500'], // Sunny
    ['#708090', '#A9A9A9'], // Cloudy
    ['#4169E1', '#1E90FF'], // Rainy
    ['#2F4F4F', '#696969'], // Stormy
    ['#DCDCDC', '#F5F5F5'], // Foggy
  ];
  
  const labels = ['SUN', 'CLOUD', 'RAIN', 'STORM', 'FOG'];
  
  const [c1, c2] = colors[weatherType] || colors[0];
  const label = labels[weatherType] || labels[0];
  
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256">
    <defs>
      <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:${c1};stop-opacity:1" />
        <stop offset="100%" style="stop-color:${c2};stop-opacity:1" />
      </linearGradient>
    </defs>
    <rect width="256" height="256" fill="url(#grad)"/>
    <text x="128" y="128" text-anchor="middle" fill="white" font-size="24" font-weight="bold">${label}</text>
  </svg>`;
  
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}
