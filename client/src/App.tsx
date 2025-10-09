import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Suspense } from "react";
import Navigation from "@/components/navigation";
import "./i18n";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import CeylonBlueSapphire from "@/pages/ceylon-blue-sapphire";
import CeylonRuby from "@/pages/ceylon-ruby";
import CeylonEmerald from "@/pages/ceylon-emerald";
import PadparadschaSapphire from "@/pages/padparadscha-sapphire";
import CeylonAlexandrite from "@/pages/ceylon-alexandrite";
import CeylonCatsEye from "@/pages/ceylon-cats-eye";
import CeylonStarSapphire from "@/pages/ceylon-star-sapphire";
import CeylonStarRuby from "@/pages/ceylon-star-ruby";
import CeylonSpinel from "@/pages/ceylon-spinel";
import CeylonTourmaline from "@/pages/ceylon-tourmaline";
import CeylonAmethyst from "@/pages/ceylon-amethyst";
import CeylonAquamarine from "@/pages/ceylon-aquamarine";
import CeylonCitrine from "@/pages/ceylon-citrine";
import CeylonGarnet from "@/pages/ceylon-garnet";
import CeylonMoonstone from "@/pages/ceylon-moonstone";
import CeylonPeridot from "@/pages/ceylon-peridot";
import CeylonTopaz from "@/pages/ceylon-topaz";
import CeylonIolite from "@/pages/ceylon-iolite";
import CeylonChrysoberyl from "@/pages/ceylon-chrysoberyl";
import CeylonSapphirine from "@/pages/ceylon-sapphirine";
import CeylonScapolite from "@/pages/ceylon-scapolite";
import CeylonZircon from "@/pages/ceylon-zircon";
import CeylonKornerupine from "@/pages/ceylon-kornerupine";
import CeylonSinhalite from "@/pages/ceylon-sinhalite";
import CeylonDiopside from "@/pages/ceylon-diopside";
import CeylonKyanite from "@/pages/ceylon-kyanite";
import AdminInventory from "@/pages/admin-inventory";
import RingsPage from "@/pages/jewelry/rings";
import RingDetailPage from "@/pages/jewelry/ring-detail";
import EarringsPage from "@/pages/jewelry/earrings";
import EarringDetailPage from "@/pages/jewelry/earring-detail";
import PendantsPage from "@/pages/jewelry/pendants";
import PendantDetailPage from "@/pages/jewelry/pendant-detail";
import BraceletsPage from "@/pages/jewelry/bracelets";
import BraceletDetailPage from "@/pages/jewelry/bracelet-detail";
import GoldenRingsPage from "@/pages/jewelry/golden-rings";
import GoldenRingDetailPage from "@/pages/jewelry/golden-ring-detail";
import GoldenPendantsPage from "@/pages/jewelry/golden-pendants";
import GoldenPendantDetailPage from "@/pages/jewelry/golden-pendant-detail";
import GoldenEarringsPage from "@/pages/jewelry/golden-earrings";
import GoldenEarringDetailPage from "@/pages/jewelry/golden-earring-detail";
import SilverRingsPage from "@/pages/jewelry/silver-rings";
import SilverRingDetailPage from "@/pages/jewelry/silver-ring-detail";
import SilverEarringsPage from "@/pages/jewelry/silver-earrings";
import SilverEarringDetailPage from "@/pages/jewelry/silver-earring-detail";
import SilverPendantsPage from "@/pages/jewelry/silver-pendants";
import SilverPendantDetailPage from "@/pages/jewelry/silver-pendant-detail";
import SilverBraceletsPage from "@/pages/jewelry/silver-bracelets";
import SilverBraceletDetailPage from "@/pages/jewelry/silver-bracelet-detail";
import GoldenBraceletsPage from "@/pages/jewelry/golden-bracelets";
import GoldenBraceletDetailPage from "@/pages/jewelry/golden-bracelet-detail";
import RedGemstoneJewelryPage from "@/pages/red-gemstone-jewelry";
import RedGemstoneJewelryDetailPage from "@/pages/jewelry/red-gemstone-jewelry-detail";
import GreenGemstoneJewelryPage from "@/pages/green-gemstone-jewelry";
import GreenGemstoneJewelryDetailPage from "@/pages/jewelry/green-gemstone-jewelry-detail";
import BlueGemstoneJewelryPage from "@/pages/blue-gemstone-jewelry";
import BlueGemstoneJewelryDetailPage from "@/pages/jewelry/blue-gemstone-jewelry-detail";
import PinkGemstoneJewelryPage from "@/pages/pink-gemstone-jewelry";
import PinkGemstoneJewelryDetailPage from "@/pages/jewelry/pink-gemstone-jewelry-detail";
import PurpleGemstoneJewelryPage from "@/pages/purple-gemstone-jewelry";
import PurpleGemstoneJewelryDetailPage from "@/pages/jewelry/purple-gemstone-jewelry-detail";
import YellowGemstoneJewelryPage from "@/pages/yellow-gemstone-jewelry";
import YellowGemstoneJewelryDetailPage from "@/pages/jewelry/yellow-gemstone-jewelry-detail";
import BrownGemstoneJewelryPage from "@/pages/brown-gemstone-jewelry";
import BrownGemstoneJewelryDetailPage from "@/pages/jewelry/brown-gemstone-jewelry-detail";
import RubyJewelryPage from "@/pages/ruby-jewelry";
import RubyJewelryDetailPage from "@/pages/jewelry/ruby-jewelry-detail";
import SapphireJewelryPage from "@/pages/sapphire-jewelry";
import SapphireJewelryDetailPage from "@/pages/jewelry/sapphire-jewelry-detail";
import TanzaniteJewelryPage from "@/pages/tanzanite-jewelry";
import TanzaniteJewelryDetailPage from "@/pages/jewelry/tanzanite-jewelry-detail";
import GarnetJewelryPage from "@/pages/garnet-jewelry";
import GarnetJewelryDetailPage from "@/pages/jewelry/garnet-jewelry-detail";
import JewelryPage from "@/pages/jewelry/index";
import About from "@/pages/about";
import Contact from "@/pages/contact";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home}/>
      <Route path="/ceylon-blue-sapphire" component={CeylonBlueSapphire}/>
      <Route path="/ceylon-ruby" component={CeylonRuby}/>
      <Route path="/ceylon-emerald" component={CeylonEmerald}/>
      <Route path="/padparadscha-sapphire" component={PadparadschaSapphire}/>
      <Route path="/ceylon-alexandrite" component={CeylonAlexandrite}/>
      <Route path="/ceylon-cats-eye" component={CeylonCatsEye}/>
      <Route path="/ceylon-star-sapphire" component={CeylonStarSapphire}/>
      <Route path="/ceylon-star-ruby" component={CeylonStarRuby}/>
      <Route path="/ceylon-spinel" component={CeylonSpinel}/>
      <Route path="/ceylon-tourmaline" component={CeylonTourmaline}/>
      <Route path="/ceylon-amethyst" component={CeylonAmethyst}/>
      <Route path="/ceylon-aquamarine" component={CeylonAquamarine}/>
      <Route path="/ceylon-citrine" component={CeylonCitrine}/>
      <Route path="/ceylon-garnet" component={CeylonGarnet}/>
      <Route path="/ceylon-moonstone" component={CeylonMoonstone}/>
      <Route path="/ceylon-peridot" component={CeylonPeridot}/>
      <Route path="/ceylon-topaz" component={CeylonTopaz}/>
      <Route path="/ceylon-iolite" component={CeylonIolite}/>
      <Route path="/ceylon-chrysoberyl" component={CeylonChrysoberyl}/>
      <Route path="/ceylon-sapphirine" component={CeylonSapphirine}/>
      <Route path="/ceylon-scapolite" component={CeylonScapolite}/>
      <Route path="/ceylon-zircon" component={CeylonZircon}/>
      <Route path="/ceylon-kornerupine" component={CeylonKornerupine}/>
      <Route path="/ceylon-sinhalite" component={CeylonSinhalite}/>
      <Route path="/ceylon-diopside" component={CeylonDiopside}/>
      <Route path="/ceylon-kyanite" component={CeylonKyanite}/>
      <Route path="/admin/inventory" component={AdminInventory}/>
      <Route path="/jewelry" component={JewelryPage}/>
      <Route path="/jewelry/rings" component={RingsPage}/>
      <Route path="/jewelry/golden-pendants" component={GoldenPendantsPage}/>
      <Route path="/jewelry/golden-pendants/:slug" component={GoldenPendantDetailPage}/>
      <Route path="/jewelry/rings/:slug" component={RingDetailPage}/>
      <Route path="/jewelry/earrings" component={EarringsPage}/>
      <Route path="/jewelry/earrings/:slug" component={EarringDetailPage}/>
      <Route path="/jewelry/pendants" component={PendantsPage}/>
      <Route path="/jewelry/pendants/:slug" component={PendantDetailPage}/>
      <Route path="/jewelry/bracelets" component={BraceletsPage}/>
      <Route path="/jewelry/bracelets/:slug" component={BraceletDetailPage}/>
      <Route path="/jewelry/golden-rings" component={GoldenRingsPage}/>
      <Route path="/jewelry/golden-rings/:slug" component={GoldenRingDetailPage}/>
      <Route path="/jewelry/golden-earrings" component={GoldenEarringsPage}/>
      <Route path="/jewelry/golden-earrings/:slug" component={GoldenEarringDetailPage}/>
      <Route path="/jewelry/golden-bracelets" component={GoldenBraceletsPage}/>
      <Route path="/jewelry/golden-bracelets/:slug" component={GoldenBraceletDetailPage}/>
      <Route path="/jewelry/silver-rings" component={SilverRingsPage}/>
      <Route path="/jewelry/silver-rings/:slug" component={SilverRingDetailPage}/>
      <Route path="/jewelry/silver-earrings" component={SilverEarringsPage}/>
      <Route path="/jewelry/silver-earrings/:slug" component={SilverEarringDetailPage}/>
      <Route path="/jewelry/silver-pendants" component={SilverPendantsPage}/>
      <Route path="/jewelry/silver-pendants/:slug" component={SilverPendantDetailPage}/>
      <Route path="/silver-bracelet" component={SilverBraceletsPage}/>
      <Route path="/silver-bracelet/:slug" component={SilverBraceletDetailPage}/>
      <Route path="/jewelry/silver-bracelets" component={SilverBraceletsPage}/>
      <Route path="/jewelry/silver-bracelets/:slug" component={SilverBraceletDetailPage}/>
      <Route path="/red-gemstone-jewelry" component={RedGemstoneJewelryPage}/>
      <Route path="/jewelry/red-gemstone-jewelry/:slug" component={RedGemstoneJewelryDetailPage}/>
      <Route path="/green-gemstone-jewelry" component={GreenGemstoneJewelryPage}/>
      <Route path="/jewelry/green-gemstone-jewelry/:slug" component={GreenGemstoneJewelryDetailPage}/>
      <Route path="/blue-gemstone-jewelry" component={BlueGemstoneJewelryPage}/>
      <Route path="/jewelry/blue-gemstone-jewelry/:slug" component={BlueGemstoneJewelryDetailPage}/>
      <Route path="/pink-gemstone-jewelry" component={PinkGemstoneJewelryPage}/>
      <Route path="/jewelry/pink-gemstone-jewelry/:slug" component={PinkGemstoneJewelryDetailPage}/>
      <Route path="/purple-gemstone-jewelry" component={PurpleGemstoneJewelryPage}/>
      <Route path="/jewelry/purple-gemstone-jewelry/:slug" component={PurpleGemstoneJewelryDetailPage}/>
      <Route path="/yellow-gemstone-jewelry" component={YellowGemstoneJewelryPage}/>
      <Route path="/jewelry/yellow-gemstone-jewelry/:slug" component={YellowGemstoneJewelryDetailPage}/>
      <Route path="/brown-gemstone-jewelry" component={BrownGemstoneJewelryPage}/>
      <Route path="/jewelry/brown-gemstone-jewelry/:slug" component={BrownGemstoneJewelryDetailPage}/>
      <Route path="/ruby-jewelry" component={RubyJewelryPage}/>
      <Route path="/jewelry/ruby-jewelry/:slug" component={RubyJewelryDetailPage}/>
      <Route path="/sapphire-jewelry" component={SapphireJewelryPage}/>
      <Route path="/jewelry/sapphire-jewelry/:slug" component={SapphireJewelryDetailPage}/>
      <Route path="/tanzanite-jewelry" component={TanzaniteJewelryPage}/>
      <Route path="/jewelry/tanzanite-jewelry/:slug" component={TanzaniteJewelryDetailPage}/>
      <Route path="/garnet-jewelry" component={GarnetJewelryPage}/>
      <Route path="/jewelry/garnet-jewelry/:slug" component={GarnetJewelryDetailPage}/>
      <Route path="/about" component={About}/>
      <Route path="/contact" component={Contact}/>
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
          <Navigation />
          <main className="min-h-screen bg-pearl">
            <Toaster />
            <Router />
          </main>
        </Suspense>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
