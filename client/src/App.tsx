import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import MapPage from "@/pages/MapPage";
import Comparison from "@/pages/Comparison";
import Trends from "@/pages/Trends";
import CropSuitability from "@/pages/CropSuitability";
import Management from "@/pages/Management";
import Methodology from "@/pages/Methodology";
import About from "@/pages/About";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/map" component={MapPage} />
        <Route path="/comparison" component={Comparison} />
        <Route path="/trends" component={Trends} />
        <Route path="/crops" component={CropSuitability} />
        <Route path="/management" component={Management} />
        <Route path="/methodology" component={Methodology} />
        <Route path="/about" component={About} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
