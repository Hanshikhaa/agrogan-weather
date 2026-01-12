import { useState } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import WeatherSection from '@/components/WeatherSection';
import GANPrediction from '@/components/GANPrediction';
import CropCalendar from '@/components/CropCalendar';
import PestDiseaseAlerts from '@/components/PestDiseaseAlerts';
import Footer from '@/components/Footer';
import { locations, Location, getMockWeatherData } from '@/data/locations';

const Index = () => {
  const [selectedLocation, setSelectedLocation] = useState<Location>(locations[0]);
  const weather = getMockWeatherData(selectedLocation.id);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <WeatherSection 
          selectedLocation={selectedLocation}
          onLocationChange={setSelectedLocation}
        />
        <PestDiseaseAlerts 
          key={selectedLocation.id}
          weather={weather}
          locationName={selectedLocation.name}
        />
        <CropCalendar 
          weather={weather}
          locationName={selectedLocation.name}
        />
        <GANPrediction location={selectedLocation} />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
