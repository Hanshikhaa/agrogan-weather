import { getMockWeatherData, getFarmingAdvisory, Location } from '@/data/locations';
import LocationSelector from './LocationSelector';
import WeatherCard from './WeatherCard';
import { Sprout, Wheat, Leaf, Lightbulb } from 'lucide-react';

interface WeatherSectionProps {
  selectedLocation: Location;
  onLocationChange: (location: Location) => void;
}

const WeatherSection = ({ selectedLocation, onLocationChange }: WeatherSectionProps) => {
  const weather = getMockWeatherData(selectedLocation.id);
  const farmingAdvisory = getFarmingAdvisory(selectedLocation);

  return (
    <section id="weather" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-leaf/10 px-4 py-2 rounded-full mb-4">
            <Sprout className="w-4 h-4 text-leaf" />
            <span className="text-sm font-medium text-leaf">For Farmers</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Weather at Your Location
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Select your farming region to get accurate weather information and 
            AI-powered predictions for better agricultural planning.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start max-w-5xl mx-auto">
          {/* Location Selector */}
          <div className="space-y-6">
            <LocationSelector 
              selectedLocation={selectedLocation}
              onLocationChange={onLocationChange}
            />

            {/* Farming tips based on weather */}
            <div className="bg-card rounded-2xl shadow-card border border-border/50 p-6">
              <h3 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Wheat className="w-5 h-5 text-wheat" />
                Farming Advisory
              </h3>
              <div className="space-y-3">
                {weather.temperature > 35 ? (
                  <div className="flex items-start gap-3 p-3 bg-sunset/10 rounded-lg">
                    <div className="w-8 h-8 bg-sunset/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <Leaf className="w-4 h-4 text-sunset" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">High Temperature Alert</p>
                      <p className="text-sm text-muted-foreground">
                        Consider irrigating crops during early morning or late evening to prevent water loss.
                      </p>
                    </div>
                  </div>
                ) : weather.rainfall > 10 ? (
                  <div className="flex items-start gap-3 p-3 bg-accent/10 rounded-lg">
                    <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <Leaf className="w-4 h-4 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Rainfall Expected</p>
                      <p className="text-sm text-muted-foreground">
                        Hold off on irrigation. Check field drainage and protect harvested crops.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start gap-3 p-3 bg-primary/10 rounded-lg">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <Leaf className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Favorable Conditions</p>
                      <p className="text-sm text-muted-foreground">
                        {farmingAdvisory.advisory}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                  <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                    <Wheat className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Crop Recommendation</p>
                    <p className="text-sm text-muted-foreground">
                      Best suited for {selectedLocation.state}: {farmingAdvisory.crops.join(', ')}.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-leaf/10 rounded-lg">
                  <div className="w-8 h-8 bg-leaf/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Lightbulb className="w-4 h-4 text-leaf" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Best Practices</p>
                    <p className="text-sm text-muted-foreground">
                      {farmingAdvisory.bestPractices}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Weather Display */}
          <div className="animate-slide-up">
            <WeatherCard weather={weather} locationName={selectedLocation.name} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WeatherSection;
