import { motion } from 'framer-motion';
import { Sun, Cloud, CloudRain, CloudLightning, CloudFog, Droplets, Wind, Gauge } from 'lucide-react';
import { WeatherData } from '@/data/locations';

interface WeatherCardProps {
  weather: WeatherData;
  locationName: string;
}

const WeatherIcon = ({ icon, size = 'default' }: { icon: WeatherData['icon']; size?: 'default' | 'large' }) => {
  const iconClass = size === 'large' ? 'w-24 h-24' : 'w-12 h-12';
  
  const iconVariants = {
    sunny: {
      animate: { rotate: [0, 10, 0], scale: [1, 1.05, 1] },
      transition: { duration: 4, repeat: Infinity },
    },
    cloudy: {
      animate: { x: [-5, 5, -5] },
      transition: { duration: 3, repeat: Infinity },
    },
    rainy: {
      animate: { y: [-2, 2, -2] },
      transition: { duration: 2, repeat: Infinity },
    },
    stormy: {
      animate: { scale: [1, 1.1, 1], rotate: [-2, 2, -2] },
      transition: { duration: 0.5, repeat: Infinity },
    },
    foggy: {
      animate: { opacity: [0.7, 1, 0.7] },
      transition: { duration: 3, repeat: Infinity },
    },
  };
  
  const icons = {
    sunny: <Sun className={`${iconClass} text-secondary drop-shadow-lg`} />,
    cloudy: <Cloud className={`${iconClass} text-muted-foreground`} />,
    rainy: <CloudRain className={`${iconClass} text-accent`} />,
    stormy: <CloudLightning className={`${iconClass} text-sunset`} />,
    foggy: <CloudFog className={`${iconClass} text-muted-foreground`} />,
  };

  return (
    <motion.div
      animate={iconVariants[icon].animate}
      transition={iconVariants[icon].transition}
    >
      {icons[icon]}
    </motion.div>
  );
};

const WeatherCard = ({ weather, locationName }: WeatherCardProps) => {
  return (
    <motion.div 
      className="relative overflow-hidden rounded-3xl"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-card to-secondary/10" />
      
      {/* Glass effect card */}
      <div className="relative backdrop-blur-xl bg-card/80 border border-border/50 shadow-elevated">
        {/* Main weather display */}
        <div className="p-8 relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-2xl" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-secondary/10 rounded-full blur-2xl" />
          
          <div className="relative flex items-start justify-between">
            <div>
              <motion.p 
                className="text-sm text-muted-foreground font-medium mb-2 flex items-center gap-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Current Weather
              </motion.p>
              <motion.h3 
                className="font-display text-3xl font-bold text-foreground mb-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                {locationName}
              </motion.h3>
              <motion.p 
                className="text-lg text-primary font-medium"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                {weather.condition}
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
            >
              <WeatherIcon icon={weather.icon} size="large" />
            </motion.div>
          </div>

          {/* Temperature */}
          <motion.div 
            className="mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-end gap-2">
              <span className="font-display text-8xl font-bold text-foreground leading-none">
                {weather.temperature}
              </span>
              <span className="text-4xl text-muted-foreground mb-4 font-light">°C</span>
            </div>
            <p className="text-sm text-muted-foreground mt-3 bg-muted/50 inline-block px-3 py-1.5 rounded-full">
              {weather.forecast}
            </p>
          </motion.div>
        </div>

        {/* Weather details */}
        <div className="grid grid-cols-3 border-t border-border/50">
          {[
            { icon: Droplets, label: 'Humidity', value: `${weather.humidity}%`, color: 'text-accent' },
            { icon: Wind, label: 'Wind', value: `${weather.windSpeed} km/h`, color: 'text-primary' },
            { icon: Gauge, label: 'Rainfall', value: `${weather.rainfall} mm`, color: 'text-sky' },
          ].map((item, index) => (
            <motion.div
              key={item.label}
              className="p-5 text-center relative group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{ backgroundColor: 'rgba(0,0,0,0.02)' }}
            >
              {index < 2 && (
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-12 bg-border/50" />
              )}
              <div className="flex items-center justify-center gap-2 mb-2">
                <item.icon className={`w-5 h-5 ${item.color}`} />
                <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
                  {item.label}
                </span>
              </div>
              <p className="font-display text-2xl font-bold text-foreground">
                {item.value}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default WeatherCard;
