import { Sun, Cloud, CloudRain, CloudLightning, CloudFog, Droplets, Wind, Thermometer } from 'lucide-react';
import { WeatherData } from '@/data/locations';

interface WeatherCardProps {
  weather: WeatherData;
  locationName: string;
}

const WeatherIcon = ({ icon, size = 'default' }: { icon: WeatherData['icon']; size?: 'default' | 'large' }) => {
  const iconClass = size === 'large' ? 'w-20 h-20' : 'w-12 h-12';
  
  const icons = {
    sunny: <Sun className={`${iconClass} text-secondary`} />,
    cloudy: <Cloud className={`${iconClass} text-muted-foreground`} />,
    rainy: <CloudRain className={`${iconClass} text-accent`} />,
    stormy: <CloudLightning className={`${iconClass} text-sunset`} />,
    foggy: <CloudFog className={`${iconClass} text-muted-foreground`} />,
  };

  return icons[icon];
};

const WeatherCard = ({ weather, locationName }: WeatherCardProps) => {
  return (
    <div className="bg-gradient-card rounded-2xl shadow-card border border-border/50 overflow-hidden">
      {/* Main weather display */}
      <div className="p-8 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground font-medium mb-1">Current Weather</p>
            <h3 className="font-display text-2xl font-bold text-foreground mb-2">{locationName}</h3>
            <p className="text-lg text-muted-foreground">{weather.condition}</p>
          </div>
          <div className="animate-float">
            <WeatherIcon icon={weather.icon} size="large" />
          </div>
        </div>

        {/* Temperature */}
        <div className="mt-6">
          <div className="flex items-end gap-2">
            <span className="font-display text-7xl font-bold text-foreground">{weather.temperature}</span>
            <span className="text-3xl text-muted-foreground mb-3">°C</span>
          </div>
          <p className="text-sm text-muted-foreground mt-2">{weather.forecast}</p>
        </div>
      </div>

      {/* Weather details */}
      <div className="grid grid-cols-3 divide-x divide-border/50 border-t border-border/50">
        <div className="p-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Droplets className="w-4 h-4 text-accent" />
            <span className="text-xs text-muted-foreground uppercase tracking-wider">Humidity</span>
          </div>
          <p className="font-display text-xl font-semibold text-foreground">{weather.humidity}%</p>
        </div>
        <div className="p-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Wind className="w-4 h-4 text-primary" />
            <span className="text-xs text-muted-foreground uppercase tracking-wider">Wind</span>
          </div>
          <p className="font-display text-xl font-semibold text-foreground">{weather.windSpeed} km/h</p>
        </div>
        <div className="p-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <CloudRain className="w-4 h-4 text-sky" />
            <span className="text-xs text-muted-foreground uppercase tracking-wider">Rainfall</span>
          </div>
          <p className="font-display text-xl font-semibold text-foreground">{weather.rainfall} mm</p>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
