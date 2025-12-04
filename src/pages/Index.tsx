import { useState } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import WeatherSection from '@/components/WeatherSection';
import GANPrediction from '@/components/GANPrediction';
import Footer from '@/components/Footer';
import { locations } from '@/data/locations';

const Index = () => {
  const [selectedLocation] = useState(locations[0]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <WeatherSection />
        <GANPrediction location={selectedLocation} />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
