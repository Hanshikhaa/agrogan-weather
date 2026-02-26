import Layout from '@/components/Layout';
import GANPrediction from '@/components/GANPrediction';
import { useLocation } from '@/context/LocationContext';

const GANPredictionPage = () => {
  const { selectedLocation } = useLocation();
  return (
    <Layout>
      <div className="pt-24">
        <GANPrediction location={selectedLocation} />
      </div>
    </Layout>
  );
};

export default GANPredictionPage;
