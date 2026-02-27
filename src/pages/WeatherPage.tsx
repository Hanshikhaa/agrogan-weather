import Layout from '@/components/Layout';
import WeatherSection from '@/components/WeatherSection';
import GANPrediction from '@/components/GANPrediction';
import { useLocation } from '@/context/LocationContext';

const WeatherPage = () => {
  const { selectedLocation, setSelectedLocation } = useLocation();
  return (
    <Layout>
      <div className="pt-24 space-y-12">
        <WeatherSection selectedLocation={selectedLocation} onLocationChange={setSelectedLocation} />
        <GANPrediction location={selectedLocation} />
      </div>
    </Layout>
  );
};

export default WeatherPage;
