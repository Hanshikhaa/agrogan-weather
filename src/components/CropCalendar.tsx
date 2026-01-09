import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Droplets, Sun, Sprout, Leaf, Wheat, Carrot, Apple, Flower2 } from 'lucide-react';
import { crops, months, isInPhase, Crop } from '@/data/crops';
import GlassCard from './GlassCard';

interface WeatherData {
  temperature: number;
  humidity: number;
  rainfall: number;
}

interface CropCalendarProps {
  weather?: WeatherData;
  locationName?: string;
}

// Crop categories for organized navigation
const cropCategories = [
  { id: 'cereals', name: 'Cereals & Grains', icon: Wheat, cropIds: ['rice', 'wheat', 'maize'] },
  { id: 'millets', name: 'Millets', icon: Wheat, cropIds: ['pearl-millet', 'finger-millet', 'sorghum', 'foxtail-millet'] },
  { id: 'pulses', name: 'Pulses & Legumes', icon: Flower2, cropIds: ['chickpea', 'pigeon-pea', 'black-gram', 'green-gram', 'lentil', 'groundnut', 'soybean'] },
  { id: 'vegetables', name: 'Vegetables', icon: Carrot, cropIds: ['tomato', 'onion', 'potato', 'chilli', 'brinjal', 'okra'] },
  { id: 'fruits', name: 'Fruits', icon: Apple, cropIds: ['banana', 'mango', 'coconut', 'papaya'] },
  { id: 'cash', name: 'Cash Crops', icon: Leaf, cropIds: ['sugarcane', 'cotton', 'mustard', 'sunflower', 'turmeric', 'ginger'] },
];

const CropCalendar = ({ weather, locationName }: CropCalendarProps) => {
  const [selectedCategory, setSelectedCategory] = useState(cropCategories[0]);
  const [selectedCrop, setSelectedCrop] = useState<Crop>(crops[0]);
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const getCropsInCategory = (categoryId: string) => {
    const category = cropCategories.find(c => c.id === categoryId);
    if (!category) return [];
    return crops.filter(crop => category.cropIds.includes(crop.id));
  };

  const getPhaseForMonth = (crop: Crop, month: number) => {
    if (isInPhase(month, crop.phases.planting.startMonth - 1, crop.phases.planting.endMonth - 1)) {
      return { phase: crop.phases.planting, type: 'planting' };
    }
    if (isInPhase(month, crop.phases.growing.startMonth - 1, crop.phases.growing.endMonth - 1)) {
      return { phase: crop.phases.growing, type: 'growing' };
    }
    if (isInPhase(month, crop.phases.harvesting.startMonth - 1, crop.phases.harvesting.endMonth - 1)) {
      return { phase: crop.phases.harvesting, type: 'harvesting' };
    }
    return null;
  };

  const getWeatherSuitability = (crop: Crop) => {
    if (!weather) return { suitable: true, message: 'Weather data not available' };
    
    const tempSuitable = weather.temperature >= crop.optimalTemp.min && weather.temperature <= crop.optimalTemp.max;
    const waterSuitable = crop.waterRequirement === 'high' 
      ? weather.rainfall >= 50 || weather.humidity >= 70
      : crop.waterRequirement === 'medium'
        ? weather.humidity >= 50
        : true;

    if (tempSuitable && waterSuitable) {
      return { suitable: true, message: 'Excellent conditions for this crop!' };
    } else if (tempSuitable || waterSuitable) {
      return { suitable: true, message: 'Moderate conditions - monitor closely' };
    }
    return { suitable: false, message: 'Conditions not ideal - consider irrigation/protection' };
  };

  const getCurrentActivity = (crop: Crop) => {
    const phaseInfo = getPhaseForMonth(crop, currentMonth);
    if (!phaseInfo) return 'Off-season rest period';
    
    switch (phaseInfo.type) {
      case 'planting':
        return `${phaseInfo.phase.name} season - Prepare fields and begin sowing`;
      case 'growing':
        return 'Active growth phase - Monitor irrigation and fertilization';
      case 'harvesting':
        return `${phaseInfo.phase.name} time - Check crop maturity indicators`;
      default:
        return 'Regular maintenance required';
    }
  };

  const getIrrigationAdvice = (crop: Crop) => {
    if (!weather) return 'Check local weather for irrigation schedule';
    
    if (weather.rainfall > 20) {
      return 'Sufficient rainfall - No irrigation needed today';
    } else if (crop.waterRequirement === 'high') {
      return 'Irrigate daily - High water requirement crop';
    } else if (crop.waterRequirement === 'medium') {
      return 'Irrigate every 2-3 days as needed';
    }
    return 'Light irrigation when soil appears dry';
  };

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

  const cropsInSelectedCategory = getCropsInCategory(selectedCategory.id);

  return (
    <section id="crop-calendar" className="py-20 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <motion.div 
        className="container mx-auto px-4 relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
            <Calendar className="w-4 h-4" />
            <span className="text-sm font-medium">Crop Calendar</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Smart Farming Calendar
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Plan your farming activities with weather-aware crop scheduling for 25+ crops. 
            {locationName && ` Optimized for ${locationName}.`}
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div variants={itemVariants} className="mb-6">
          <div className="flex flex-wrap justify-center gap-2">
            {cropCategories.map((category) => {
              const IconComponent = category.icon;
              return (
                <motion.button
                  key={category.id}
                  onClick={() => {
                    setSelectedCategory(category);
                    const firstCrop = crops.find(c => category.cropIds.includes(c.id));
                    if (firstCrop) setSelectedCrop(firstCrop);
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                    selectedCategory.id === category.id
                      ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25'
                      : 'bg-card/50 hover:bg-card text-foreground border border-border/50'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <IconComponent className="w-4 h-4" />
                  <span className="font-medium text-sm hidden sm:inline">{category.name}</span>
                  <span className="font-medium text-sm sm:hidden">{category.name.split(' ')[0]}</span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Crop Selector within Category */}
        <motion.div variants={itemVariants} className="mb-8">
          <div className="flex flex-wrap justify-center gap-2">
            <AnimatePresence mode="wait">
              {cropsInSelectedCategory.map((crop) => (
                <motion.button
                  key={crop.id}
                  onClick={() => setSelectedCrop(crop)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full transition-all duration-300 ${
                    selectedCrop.id === crop.id
                      ? 'bg-accent text-accent-foreground shadow-md'
                      : 'bg-muted/50 hover:bg-muted text-foreground'
                  }`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-lg">{crop.icon}</span>
                  <span className="font-medium text-xs">{crop.name.split(' ')[0]}</span>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Calendar Timeline */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-display font-semibold flex items-center gap-2">
                  <span className="text-2xl">{selectedCrop.icon}</span>
                  {selectedCrop.name}
                  <span className="text-sm text-muted-foreground">({selectedCrop.nameInTamil})</span>
                </h3>
                <div className="text-sm text-muted-foreground">
                  {currentYear}
                </div>
              </div>

              {/* Monthly Timeline */}
              <div className="relative">
                <div className="grid grid-cols-12 gap-1 mb-2">
                  {months.map((month, index) => (
                    <div 
                      key={month} 
                      className={`text-center text-xs font-medium ${
                        index === currentMonth ? 'text-primary' : 'text-muted-foreground'
                      }`}
                    >
                      {month}
                    </div>
                  ))}
                </div>

                {/* Phase bars */}
                <div className="relative h-16 bg-muted/30 rounded-lg overflow-hidden">
                  {months.map((_, index) => {
                    const phaseInfo = getPhaseForMonth(selectedCrop, index);
                    return (
                      <motion.div
                        key={index}
                        className={`absolute top-0 h-full flex items-center justify-center ${
                          index === currentMonth ? 'ring-2 ring-primary ring-offset-2' : ''
                        }`}
                        style={{
                          left: `${(index / 12) * 100}%`,
                          width: `${100 / 12}%`,
                          backgroundColor: phaseInfo?.phase.color || 'transparent',
                          opacity: phaseInfo ? 0.8 : 0.2,
                        }}
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        {phaseInfo && (
                          <span className="text-white text-xs font-medium hidden md:block">
                            {phaseInfo.phase.icon}
                          </span>
                        )}
                      </motion.div>
                    );
                  })}
                  
                  {/* Current month indicator */}
                  <motion.div
                    className="absolute top-0 h-full w-0.5 bg-primary z-10"
                    style={{ left: `${((currentMonth + 0.5) / 12) * 100}%` }}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ delay: 0.5 }}
                  />
                </div>

                {/* Legend */}
                <div className="flex flex-wrap justify-center gap-4 mt-4">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: selectedCrop.phases.planting.color }} />
                    <span className="text-sm text-muted-foreground">{selectedCrop.phases.planting.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: selectedCrop.phases.growing.color }} />
                    <span className="text-sm text-muted-foreground">{selectedCrop.phases.growing.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: selectedCrop.phases.harvesting.color }} />
                    <span className="text-sm text-muted-foreground">{selectedCrop.phases.harvesting.name}</span>
                  </div>
                </div>
              </div>

              {/* Current Activity */}
              <motion.div 
                className="mt-6 p-4 bg-primary/10 rounded-xl border border-primary/20"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={selectedCrop.id}
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-primary/20 rounded-lg">
                    <Sprout className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Current Activity</h4>
                    <p className="text-sm text-muted-foreground">{getCurrentActivity(selectedCrop)}</p>
                  </div>
                </div>
              </motion.div>
            </GlassCard>
          </motion.div>

          {/* Right Sidebar - Weather & Tips */}
          <motion.div variants={itemVariants} className="space-y-4">
            {/* Weather Suitability */}
            <GlassCard className="p-5">
              <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Sun className="w-5 h-5 text-amber-500" />
                Weather Suitability
              </h4>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Optimal Temp</span>
                  <span className="text-sm font-medium">
                    {selectedCrop.optimalTemp.min}°C - {selectedCrop.optimalTemp.max}°C
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Water Need</span>
                  <span className={`text-sm font-medium capitalize px-2 py-0.5 rounded-full ${
                    selectedCrop.waterRequirement === 'high' 
                      ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
                      : selectedCrop.waterRequirement === 'medium'
                        ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'
                        : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                  }`}>
                    {selectedCrop.waterRequirement}
                  </span>
                </div>

                {weather && (
                  <motion.div 
                    className={`mt-3 p-3 rounded-lg ${
                      getWeatherSuitability(selectedCrop).suitable 
                        ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                        : 'bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800'
                    }`}
                    initial={{ scale: 0.95 }}
                    animate={{ scale: 1 }}
                    key={selectedCrop.id}
                  >
                    <p className="text-sm font-medium">
                      {getWeatherSuitability(selectedCrop).message}
                    </p>
                  </motion.div>
                )}
              </div>
            </GlassCard>

            {/* Irrigation Advice */}
            <GlassCard className="p-5">
              <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <Droplets className="w-5 h-5 text-blue-500" />
                Irrigation Advice
              </h4>
              <p className="text-sm text-muted-foreground">
                {getIrrigationAdvice(selectedCrop)}
              </p>
            </GlassCard>

            {/* Farming Tips */}
            <GlassCard className="p-5">
              <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <Leaf className="w-5 h-5 text-green-500" />
                Pro Tips
              </h4>
              <ul className="space-y-2">
                {selectedCrop.tips.map((tip, index) => (
                  <motion.li 
                    key={index}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <span className="text-primary mt-1">•</span>
                    {tip}
                  </motion.li>
                ))}
              </ul>
            </GlassCard>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default CropCalendar;
