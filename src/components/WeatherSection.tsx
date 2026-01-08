import { motion } from 'framer-motion';
import { getMockWeatherData, getFarmingAdvisory, Location } from '@/data/locations';
import LocationSelector from './LocationSelector';
import WeatherCard from './WeatherCard';
import VoiceAssistant from './VoiceAssistant';
import { Sprout, Wheat, Leaf, Lightbulb, Wind } from 'lucide-react';
import GlassCard from './GlassCard';

interface WeatherSectionProps {
  selectedLocation: Location;
  onLocationChange: (location: Location) => void;
}

const WeatherSection = ({ selectedLocation, onLocationChange }: WeatherSectionProps) => {
  const weather = getMockWeatherData(selectedLocation.id);
  const farmingAdvisory = getFarmingAdvisory(selectedLocation);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="weather" className="py-24 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/30 to-background" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      
      {/* Floating icons */}
      <motion.div
        className="absolute top-20 right-[10%] text-leaf/20"
        animate={{ y: [-10, 10, -10], rotate: [-5, 5, -5] }}
        transition={{ duration: 6, repeat: Infinity }}
      >
        <Leaf className="w-24 h-24" />
      </motion.div>
      <motion.div
        className="absolute bottom-20 left-[5%] text-wheat/20"
        animate={{ y: [10, -10, 10], rotate: [5, -5, 5] }}
        transition={{ duration: 8, repeat: Infinity }}
      >
        <Wheat className="w-20 h-20" />
      </motion.div>
      <motion.div
        className="absolute top-1/2 right-[5%] text-sky/20"
        animate={{ x: [-10, 10, -10] }}
        transition={{ duration: 10, repeat: Infinity }}
      >
        <Wind className="w-16 h-16" />
      </motion.div>

      <motion.div 
        className="container mx-auto px-4 relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div variants={itemVariants} className="text-center mb-16">
          <motion.div 
            className="inline-flex items-center gap-2 bg-leaf/10 backdrop-blur-sm px-5 py-2.5 rounded-full mb-6 border border-leaf/20"
            whileHover={{ scale: 1.05 }}
          >
            <Sprout className="w-4 h-4 text-leaf" />
            <span className="text-sm font-semibold text-leaf">For Farmers</span>
          </motion.div>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-6">
            Weather at Your{' '}
            <span className="relative">
              <span className="relative z-10 text-primary">Location</span>
              <motion.span
                className="absolute bottom-2 left-0 right-0 h-3 bg-primary/20 -z-0 rounded"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              />
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Select your farming region to get accurate weather information and 
            <span className="text-primary font-medium"> AI-powered predictions</span> for better agricultural planning.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start max-w-6xl mx-auto">
          {/* Location Selector & Advisory */}
          <motion.div variants={itemVariants} className="space-y-6">
            <LocationSelector 
              selectedLocation={selectedLocation}
              onLocationChange={onLocationChange}
            />

            {/* Farming Advisory Card */}
            <GlassCard className="p-6">
              <h3 className="font-display text-xl font-semibold text-foreground mb-5 flex items-center gap-3">
                <div className="w-10 h-10 bg-wheat/20 rounded-xl flex items-center justify-center">
                  <Wheat className="w-5 h-5 text-wheat" />
                </div>
                Farming Advisory
              </h3>
              <div className="space-y-4">
                {weather.temperature > 35 ? (
                  <motion.div 
                    className="flex items-start gap-4 p-4 bg-sunset/10 rounded-2xl border border-sunset/20"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    key="high-temp"
                  >
                    <div className="w-10 h-10 bg-sunset/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Leaf className="w-5 h-5 text-sunset" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">High Temperature Alert</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Consider irrigating crops during early morning or late evening to prevent water loss.
                      </p>
                    </div>
                  </motion.div>
                ) : weather.rainfall > 10 ? (
                  <motion.div 
                    className="flex items-start gap-4 p-4 bg-accent/10 rounded-2xl border border-accent/20"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    key="rainfall"
                  >
                    <div className="w-10 h-10 bg-accent/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Leaf className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Rainfall Expected</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Hold off on irrigation. Check field drainage and protect harvested crops.
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    className="flex items-start gap-4 p-4 bg-primary/10 rounded-2xl border border-primary/20"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    key="favorable"
                  >
                    <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Leaf className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Favorable Conditions</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {farmingAdvisory.advisory}
                      </p>
                    </div>
                  </motion.div>
                )}

                <motion.div 
                  className="flex items-start gap-4 p-4 bg-muted/50 rounded-2xl border border-border/50"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <div className="w-10 h-10 bg-muted rounded-xl flex items-center justify-center flex-shrink-0">
                    <Wheat className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Crop Recommendation</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Best suited for {selectedLocation.state}: <span className="text-primary font-medium">{farmingAdvisory.crops.join(', ')}</span>
                    </p>
                  </div>
                </motion.div>

                <motion.div 
                  className="flex items-start gap-4 p-4 bg-leaf/10 rounded-2xl border border-leaf/20"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="w-10 h-10 bg-leaf/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Lightbulb className="w-5 h-5 text-leaf" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Best Practices</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {farmingAdvisory.bestPractices}
                    </p>
                  </div>
                </motion.div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Weather Display */}
          <motion.div 
            variants={itemVariants}
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <WeatherCard weather={weather} locationName={selectedLocation.name} />
            
            {/* Voice Assistant for farmers */}
            <VoiceAssistant weather={weather} locationName={selectedLocation.name} />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default WeatherSection;
