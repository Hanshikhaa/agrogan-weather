import Layout from '@/components/Layout';
import PestDiseaseAlerts from '@/components/PestDiseaseAlerts';
import { useLocation } from '@/context/LocationContext';
import { getMockWeatherData } from '@/data/locations';

const PestAlertsPage = () => {
  const { selectedLocation } = useLocation();
  const weather = getMockWeatherData(selectedLocation.id);
  return (
    <Layout>
      <div className="pt-24">
        <PestDiseaseAlerts weather={weather} locationName={selectedLocation.name} />
      </div>
    </Layout>
  );
};

export default PestAlertsPage;
