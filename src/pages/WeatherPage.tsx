import Layout from '@/components/Layout';
import WeatherSection from '@/components/WeatherSection';
import { useLocation } from '@/context/LocationContext';

const WeatherPage = () => {
  const { selectedLocation, setSelectedLocation } = useLocation();
  return (
    <Layout>
      <div className="pt-24">
        <WeatherSection selectedLocation={selectedLocation} onLocationChange={setSelectedLocation} />
      </div>
    </Layout>
  );
};

export default WeatherPage;
