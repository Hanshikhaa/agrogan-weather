import { motion } from 'framer-motion';
import { Bug, AlertTriangle, Shield, Droplets, Thermometer, Wind, Leaf, Info } from 'lucide-react';
import GlassCard from './GlassCard';
import { WeatherData } from '@/data/locations';

interface PestDiseaseAlertsProps {
  weather: WeatherData;
  locationName: string;
}

interface Alert {
  id: string;
  name: string;
  type: 'pest' | 'disease';
  risk: 'low' | 'medium' | 'high';
  icon: React.ReactNode;
  description: string;
  prevention: string[];
  conditions: string;
  affectedCrops: string[];
}

// Pest/Disease prediction logic based on weather conditions
const predictAlerts = (weather: WeatherData): Alert[] => {
  const alerts: Alert[] = [];
  const { temperature, humidity, rainfall, windSpeed } = weather;

  // Fungal diseases - High humidity (>70%) + moderate temp (20-30°C)
  if (humidity > 70 && temperature >= 20 && temperature <= 30) {
    alerts.push({
      id: 'fungal',
      name: 'Fungal Disease Risk',
      type: 'disease',
      risk: humidity > 85 ? 'high' : 'medium',
      icon: <Droplets className="w-5 h-5" />,
      description: 'High humidity and warm temperatures create ideal conditions for fungal infections like powdery mildew, rust, and blight.',
      prevention: [
        'Apply fungicide preventatively',
        'Ensure proper plant spacing for air circulation',
        'Avoid overhead irrigation',
        'Remove infected plant parts immediately'
      ],
      conditions: `Humidity: ${humidity}%, Temp: ${temperature}°C`,
      affectedCrops: ['Rice', 'Wheat', 'Tomato', 'Potato', 'Grapes']
    });
  }

  // Bacterial blight - Heavy rainfall + high humidity
  if (rainfall > 50 && humidity > 75) {
    alerts.push({
      id: 'bacterial',
      name: 'Bacterial Blight Alert',
      type: 'disease',
      risk: rainfall > 100 ? 'high' : 'medium',
      icon: <AlertTriangle className="w-5 h-5" />,
      description: 'Heavy rainfall and high humidity favor bacterial infections. Water-soaked lesions may appear on leaves.',
      prevention: [
        'Use disease-resistant varieties',
        'Improve drainage in fields',
        'Apply copper-based bactericides',
        'Avoid working in wet fields'
      ],
      conditions: `Rainfall: ${rainfall}mm, Humidity: ${humidity}%`,
      affectedCrops: ['Rice', 'Cotton', 'Beans', 'Pepper']
    });
  }

  // Aphid infestation - Warm, dry conditions (25-30°C, low humidity)
  if (temperature >= 25 && temperature <= 32 && humidity < 60) {
    alerts.push({
      id: 'aphids',
      name: 'Aphid Infestation Risk',
      type: 'pest',
      risk: humidity < 45 ? 'high' : 'medium',
      icon: <Bug className="w-5 h-5" />,
      description: 'Warm and dry conditions favor rapid aphid population growth. They can transmit viral diseases.',
      prevention: [
        'Introduce natural predators (ladybugs, lacewings)',
        'Use neem oil spray',
        'Apply insecticidal soap',
        'Monitor plants regularly'
      ],
      conditions: `Temp: ${temperature}°C, Humidity: ${humidity}%`,
      affectedCrops: ['Mustard', 'Cotton', 'Vegetables', 'Pulses']
    });
  }

  // Whitefly - Hot conditions (>30°C)
  if (temperature > 30 && humidity < 70) {
    alerts.push({
      id: 'whitefly',
      name: 'Whitefly Alert',
      type: 'pest',
      risk: temperature > 35 ? 'high' : 'medium',
      icon: <Bug className="w-5 h-5" />,
      description: 'Hot weather promotes whitefly populations. They can cause leaf curl virus in tomatoes and cotton.',
      prevention: [
        'Use yellow sticky traps',
        'Apply neem-based pesticides',
        'Maintain field hygiene',
        'Use reflective mulches'
      ],
      conditions: `Temp: ${temperature}°C`,
      affectedCrops: ['Tomato', 'Cotton', 'Brinjal', 'Okra']
    });
  }

  // Stem borer - High humidity + moderate rainfall
  if (humidity > 65 && rainfall > 20 && rainfall < 80) {
    alerts.push({
      id: 'stemborer',
      name: 'Stem Borer Risk',
      type: 'pest',
      risk: humidity > 80 ? 'high' : 'low',
      icon: <Bug className="w-5 h-5" />,
      description: 'Current conditions favor stem borer moths laying eggs. Early detection is crucial.',
      prevention: [
        'Install pheromone traps',
        'Remove and destroy affected stems',
        'Encourage natural parasitoids',
        'Apply biological control agents'
      ],
      conditions: `Humidity: ${humidity}%, Rainfall: ${rainfall}mm`,
      affectedCrops: ['Rice', 'Sugarcane', 'Maize']
    });
  }

  // Frost damage risk - Low temperature
  if (temperature < 10) {
    alerts.push({
      id: 'frost',
      name: 'Frost Damage Risk',
      type: 'disease',
      risk: temperature < 5 ? 'high' : 'medium',
      icon: <Thermometer className="w-5 h-5" />,
      description: 'Low temperatures may cause frost damage to sensitive crops. Protect young seedlings.',
      prevention: [
        'Cover plants with mulch or cloth',
        'Use anti-frost sprays',
        'Irrigate before frost nights',
        'Avoid planting sensitive crops'
      ],
      conditions: `Temp: ${temperature}°C`,
      affectedCrops: ['Vegetables', 'Banana', 'Papaya', 'Citrus']
    });
  }

  // Locust swarm - Hot + dry + windy
  if (temperature > 32 && humidity < 50 && windSpeed > 20) {
    alerts.push({
      id: 'locust',
      name: 'Locust Swarm Warning',
      type: 'pest',
      risk: 'high',
      icon: <Wind className="w-5 h-5" />,
      description: 'Hot, dry, and windy conditions may bring locust swarms. Monitor and report sightings immediately.',
      prevention: [
        'Report sightings to agriculture department',
        'Use barrier sprays on crop borders',
        'Coordinate community response',
        'Protect young crops with nets'
      ],
      conditions: `Temp: ${temperature}°C, Wind: ${windSpeed} km/h`,
      affectedCrops: ['All crops at risk']
    });
  }

  // If no specific alerts, add general preventive advice
  if (alerts.length === 0) {
    alerts.push({
      id: 'healthy',
      name: 'Favorable Conditions',
      type: 'disease',
      risk: 'low',
      icon: <Shield className="w-5 h-5" />,
      description: 'Current weather conditions are favorable. Continue regular monitoring and preventive measures.',
      prevention: [
        'Maintain regular crop inspection',
        'Practice crop rotation',
        'Keep fields clean of debris',
        'Ensure balanced nutrition'
      ],
      conditions: `Temp: ${temperature}°C, Humidity: ${humidity}%`,
      affectedCrops: ['General advisory']
    });
  }

  return alerts;
};

const getRiskColor = (risk: 'low' | 'medium' | 'high') => {
  switch (risk) {
    case 'high': return 'text-destructive bg-destructive/10 border-destructive/30';
    case 'medium': return 'text-secondary-foreground bg-secondary/20 border-secondary/40';
    case 'low': return 'text-primary bg-primary/10 border-primary/30';
  }
};

const getRiskBadge = (risk: 'low' | 'medium' | 'high') => {
  switch (risk) {
    case 'high': return 'bg-destructive text-destructive-foreground';
    case 'medium': return 'bg-secondary text-secondary-foreground';
    case 'low': return 'bg-primary text-primary-foreground';
  }
};

const PestDiseaseAlerts = ({ weather, locationName }: PestDiseaseAlertsProps) => {
  const alerts = predictAlerts(weather);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="py-16 px-4 bg-gradient-earth relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-40 h-40 bg-destructive rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-60 h-60 bg-primary rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-destructive/10 rounded-full mb-4">
            <Bug className="w-4 h-4 text-destructive" />
            <span className="text-sm font-medium text-destructive">Pest & Disease Alerts</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Weather-Based Risk Predictions
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Smart predictions for {locationName} based on current weather conditions. 
            Stay ahead of potential pest and disease outbreaks.
          </p>
        </motion.div>

        {/* Current conditions summary */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <GlassCard className="p-4 border border-border/50">
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Thermometer className="w-4 h-4 text-secondary" />
                <span className="text-muted-foreground">Temperature:</span>
                <span className="font-semibold text-foreground">{weather.temperature}°C</span>
              </div>
              <div className="flex items-center gap-2">
                <Droplets className="w-4 h-4 text-accent" />
                <span className="text-muted-foreground">Humidity:</span>
                <span className="font-semibold text-foreground">{weather.humidity}%</span>
              </div>
              <div className="flex items-center gap-2">
                <Wind className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">Wind:</span>
                <span className="font-semibold text-foreground">{weather.windSpeed} km/h</span>
              </div>
              <div className="flex items-center gap-2">
                <Droplets className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground">Rainfall:</span>
                <span className="font-semibold text-foreground">{weather.rainfall} mm</span>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Alerts grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {alerts.map((alert) => (
            <motion.div key={alert.id} variants={itemVariants}>
              <GlassCard className={`p-6 border-2 ${getRiskColor(alert.risk)} h-full`}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${getRiskColor(alert.risk)}`}>
                      {alert.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{alert.name}</h3>
                      <span className="text-xs text-muted-foreground capitalize">
                        {alert.type === 'pest' ? '🐛 Pest' : '🦠 Disease'}
                      </span>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${getRiskBadge(alert.risk)}`}>
                    {alert.risk} risk
                  </span>
                </div>

                <p className="text-sm text-muted-foreground mb-4">
                  {alert.description}
                </p>

                <div className="mb-4">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
                    <Info className="w-3 h-3" />
                    <span>Trigger conditions: {alert.conditions}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Leaf className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-foreground">Affected Crops</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {alert.affectedCrops.map((crop, idx) => (
                      <span key={idx} className="px-2 py-1 bg-muted rounded-full text-xs text-muted-foreground">
                        {crop}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-foreground">Prevention Tips</span>
                  </div>
                  <ul className="space-y-1">
                    {alert.prevention.map((tip, idx) => (
                      <li key={idx} className="text-xs text-muted-foreground flex items-start gap-2">
                        <span className="text-primary mt-0.5">•</span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Disclaimer */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs text-muted-foreground mt-8"
        >
          ⚠️ These predictions are based on weather patterns and general pest/disease behavior. 
          Always consult local agricultural experts for specific advice.
        </motion.p>
      </div>
    </section>
  );
};

export default PestDiseaseAlerts;
