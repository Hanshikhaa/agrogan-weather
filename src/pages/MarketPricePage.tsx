import Layout from '@/components/Layout';
import MarketPriceTracker from '@/components/MarketPriceTracker';
import { useLocation } from '@/context/LocationContext';

const MarketPricePage = () => {
  const { selectedLocation } = useLocation();
  return (
    <Layout>
      <div className="pt-24">
        <MarketPriceTracker locationState={selectedLocation.state} />
      </div>
    </Layout>
  );
};

export default MarketPricePage;
