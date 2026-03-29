import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
import FIREPlanner from "./pages/FIREPlanner";
import MoneyHealthScore from "./pages/MoneyHealthScore";
import LifeEventAdvisor from "./pages/LifeEventAdvisor";
import TaxWizard from "./pages/TaxWizard";
import CouplePlanner from "./pages/CouplePlanner";
import PortfolioXray from "./pages/PortfolioXray";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/fire-planner" element={<FIREPlanner />} />
          <Route path="/money-health" element={<MoneyHealthScore />} />
          <Route path="/life-event" element={<LifeEventAdvisor />} />
          <Route path="/tax-wizard" element={<TaxWizard />} />
          <Route path="/couple-planner" element={<CouplePlanner />} />
          <Route path="/portfolio-xray" element={<PortfolioXray />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
