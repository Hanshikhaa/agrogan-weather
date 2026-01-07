import { useState } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import WeatherSection from '@/components/WeatherSection';
import GANPrediction from '@/components/GANPrediction';
import Footer from '@/components/Footer';
import { locations, Location } from '@/data/locations';

const Index = () => {
  const [selectedLocation, setSelectedLocation] = useState<Location>(locations[0]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <WeatherSection 
          selectedLocation={selectedLocation}
          onLocationChange={setSelectedLocation}
        />
        <GANPrediction location={selectedLocation} />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
