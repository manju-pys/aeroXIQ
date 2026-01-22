import { Toaster } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route } from "react-router-dom";

import Index from "./pages/Index";
import AIAssistant from "./pages/AIAssistant";
import RFQInbox from "./pages/RFQInbox";
import Inventory from "./pages/Inventory";
import Quotes from "./pages/Quotes";
import Orders from "./pages/Orders";
import Vendors from "./pages/Vendors";
import Customers from "./pages/Customers";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />  
        <Routes>
          {/* /rfqs */}
          <Route index element={<Index />} />

          {/* /rfqs/inventory */}
          <Route path="inventory" element={<Inventory />} />

          <Route path="ai-assistant" element={<AIAssistant />} />
          <Route path="rfq" element={<RFQInbox />} />
          <Route path="quotes" element={<Quotes />} />
          <Route path="orders" element={<Orders />} />
          <Route path="vendors" element={<Vendors />} />
          <Route path="customers" element={<Customers />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="settings" element={<Settings />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
