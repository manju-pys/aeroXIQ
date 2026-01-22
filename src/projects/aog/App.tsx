import { Toaster } from "./components/ui/toaster";
import { Toaster as Sonner } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route } from "react-router-dom";

import AOGDashboard from "./pages/AOGDashboard";
import PartsInventory from "./pages/PartsInventory";
import QuoteSubmission from "./pages/QuoteSubmission";
import OrderTracking from "./pages/OrderTracking";
import GlobalMap from "./pages/GlobalMap";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import HelpSupport from "./pages/HelpSupport";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />

        <div className="dark">
          {/* Nested under /aog */}
          <Routes>
            <Route index element={<AOGDashboard />} />        {/* /aog */}
            <Route path="inventory" element={<PartsInventory />} />
            <Route path="quotes" element={<QuoteSubmission />} />
            <Route path="orders" element={<OrderTracking />} />
            <Route path="map" element={<GlobalMap />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="settings" element={<Settings />} />
            <Route path="help" element={<HelpSupport />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
