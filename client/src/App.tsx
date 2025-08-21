import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";
import Login from "@/pages/login";
import Investors from "@/pages/investors";
import HeroDemo from "@/pages/hero-demo";
import AppLanding from "@/pages/app";
import MicroAnimations from "@/pages/micro-animations";
import Demo from "@/pages/demo";
import DemoLight from "@/pages/demo-light";
import ParkingServices from "@/pages/parking-services";
import VariableParkingTariff from "@/pages/variable-parking-tariff";
import NewsRoom from "@/pages/news-room";
import Blog from "@/pages/blog";
import Article from "@/pages/article";
import Dashboard from "@/pages/dashboard";
import NotFound from "@/pages/not-found";
import { LoadingProvider } from "@/contexts/LoadingContext";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/home" component={Home} />
      <Route path="/login" component={Login} />
      <Route path="/investors" component={Investors} />
      <Route path="/hero-demo" component={HeroDemo} />
      <Route path="/app" component={AppLanding} />
      <Route path="/micro-animations" component={MicroAnimations} />
      <Route path="/demo" component={Demo} />
      <Route path="/demo-light" component={DemoLight} />
      <Route path="/parking-services" component={ParkingServices} />
      <Route path="/variable-parking-tariff" component={VariableParkingTariff} />
      <Route path="/news-room" component={NewsRoom} />
      <Route path="/blog" component={Blog} />
      <Route path="/article" component={Article} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/:rest*" component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LoadingProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </LoadingProvider>
    </QueryClientProvider>
  );
}

export default App;
