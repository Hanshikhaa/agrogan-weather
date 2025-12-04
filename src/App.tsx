import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import GANDocumentation from "./pages/GANDocumentation";
import DatasetInfo from "./pages/DatasetInfo";
import APIReference from "./pages/APIReference";
import PythonBackend from "./pages/PythonBackend";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/gan-documentation" element={<GANDocumentation />} />
          <Route path="/dataset-info" element={<DatasetInfo />} />
          <Route path="/api-reference" element={<APIReference />} />
          <Route path="/python-backend" element={<PythonBackend />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
