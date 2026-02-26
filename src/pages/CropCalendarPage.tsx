import Layout from '@/components/Layout';
import CropCalendar from '@/components/CropCalendar';
import { useLocation } from '@/context/LocationContext';
import { getMockWeatherData } from '@/data/locations';

const CropCalendarPage = () => {
  const { selectedLocation } = useLocation();
  const weather = getMockWeatherData(selectedLocation.id);
  return (
    <Layout>
      <div className="pt-24">
        <CropCalendar weather={weather} locationName={selectedLocation.name} />
      </div>
    </Layout>
  );
};

export default CropCalendarPage;
