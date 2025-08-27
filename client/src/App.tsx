import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Suspense } from "react";
import "./i18n";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import CeylonBlueSapphire from "@/pages/ceylon-blue-sapphire";
import CeylonRuby from "@/pages/ceylon-ruby";
import CeylonEmerald from "@/pages/ceylon-emerald";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home}/>
      <Route path="/ceylon-blue-sapphire" component={CeylonBlueSapphire}/>
      <Route path="/ceylon-ruby" component={CeylonRuby}/>
      <Route path="/ceylon-emerald" component={CeylonEmerald}/>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Suspense fallback={<div className="min-h-screen bg-pearl flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sapphire mx-auto"></div>
            <p className="text-charcoal mt-2">Loading...</p>
          </div>
        </div>}>
          <Toaster />
          <Router />
        </Suspense>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
