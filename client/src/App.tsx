import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Preloader from "@/components/preloader";
import Home from "@/pages/home";
import MicroAnimations from "@/pages/micro-animations";
import Demo from "@/pages/demo";
import DemoLight from "@/pages/demo-light";
import ParkingServices from "@/pages/parking-services";
import NotFound from "@/pages/not-found";
import { LoadingProvider } from "@/contexts/LoadingContext";

function Router() {
  return (
    <Switch>
      <Route path="/" component={MicroAnimations} />
      <Route path="/home" component={Home} />
      <Route path="/micro-animations" component={MicroAnimations} />
      <Route path="/demo" component={Demo} />
      <Route path="/demo-light" component={DemoLight} />
      <Route path="/parking-services" component={ParkingServices} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handlePreloaderComplete = () => {
    setIsLoading(false);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <LoadingProvider>
        <TooltipProvider>
          <Toaster />
          {isLoading && <Preloader onComplete={handlePreloaderComplete} />}
          {!isLoading && <Router />}
        </TooltipProvider>
      </LoadingProvider>
    </QueryClientProvider>
  );
}

export default App;
