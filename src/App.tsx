import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LocationProvider } from "./context/LocationContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import GANDocumentation from "./pages/GANDocumentation";
import DatasetInfo from "./pages/DatasetInfo";
import APIReference from "./pages/APIReference";
import PythonBackend from "./pages/PythonBackend";
import WeatherPage from "./pages/WeatherPage";
import PestAlertsPage from "./pages/PestAlertsPage";
import CropCalendarPage from "./pages/CropCalendarPage";
import GANPredictionPage from "./pages/GANPredictionPage";
import CropDoctorPage from "./pages/CropDoctorPage";
import MarketPricePage from "./pages/MarketPricePage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <LocationProvider>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/weather" element={<WeatherPage />} />
            <Route path="/pest-alerts" element={<PestAlertsPage />} />
            <Route path="/crop-calendar" element={<CropCalendarPage />} />
            <Route path="/gan-prediction" element={<GANPredictionPage />} />
            <Route path="/crop-doctor" element={<CropDoctorPage />} />
            <Route path="/market-prices" element={<MarketPricePage />} />
            <Route path="/gan-documentation" element={<GANDocumentation />} />
            <Route path="/dataset-info" element={<DatasetInfo />} />
            <Route path="/api-reference" element={<APIReference />} />
            <Route path="/python-backend" element={<PythonBackend />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </LocationProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
