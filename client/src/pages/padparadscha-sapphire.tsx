import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import padparadschaSapphireImage from "@assets/pad-sap_1756208350600.webp";
import newPadparadschaSapphireImage from "@assets/pad sppier_1756208632079.webp";
import pinkSapphireImage from "@assets/pink-saper_1756208607238.webp";
import yellowSapphireImage from "@assets/ChatGPT Image Aug 26, 2025, 05_17_31 PM_1756208975034.webp";
import colorMixSapphireImage from "@assets/ILA5476_171_1756209297628.webp";
import lotusTonePadparadschaImage from "@assets/Gemini_Generated_Image_hvyp6dhvyp6dhvyp_1756564592599.webp";
import sunriseTonePadparadschaImage from "@assets/ChatGPT Image Aug 30, 2025, 08_16_53 PM_1756565258217.webp";
import sunsetTonePadparadschaImage from "@assets/ChatGPT Image Aug 30, 2025, 08_19_29 PM_1756565412263.webp";
import salmonBalancedTonePadparadschaImage from "@assets/ChatGPT Image Aug 30, 2025, 08_22_00 PM_1756565562106.webp";

// Featured Padparadscha Gallery Images
import royalBlueTileImage from "@assets/1_1756258759695.jpg";
import cornflowerBlueTileImage from "@assets/2_1756258759696.jpg";
import peacockSapphireTileImage from "@assets/7_1756258808062.jpg";
import tealSapphireTileImage from "@assets/15_1756258808062.jpg";
import deepBlueTileImage from "@assets/25_1756258808062.jpg";
import newCeylonSapphire from "@assets/2_1756262879295.jpg";
import ceylonSapphire312 from "@assets/1_1756264596817.jpg";
import ceylonSapphire187 from "@assets/17_1756264633843.jpg";
import ceylonSapphire423 from "@assets/25_1756264666907.jpg";
import ceylonPinkSapphire from "@assets/pink spapier_1756292656874.webp";

// Sample Padparadscha Sapphire variants
const padparadschaSapphires = [
  { id: 1, name: "Padparadscha Sapphire - 1.85 cts", carat: "1.85", image: newCeylonSapphire, price: "$18,450.50" },
  { id: 2, name: "Padparadscha Sapphire - 2.47 cts", carat: "2.47", image: ceylonSapphire312, price: "$32,890.25" },
  { id: 3, name: "Padparadscha Sapphire - 1.62 cts", carat: "1.62", image: ceylonSapphire187, price: "$26,750.80" },
  { id: 4, name: "Padparadscha Sapphire - 3.18 cts", carat: "3.18", image: ceylonSapphire423, price: "$45,290.40" },
  { id: 5, name: "Padparadscha Sapphire - 2.95 cts", carat: "2.95", image: ceylonPinkSapphire, price: "Ask for Price" },
  { id: 6, name: "Padparadscha Sapphire - 4.02 cts", carat: "4.02", image: royalBlueTileImage, price: "Ask for Price" },
];

export default function PadparadschaSapphire() {
  const { t } = useTranslation();
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb Navigation */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
            <span className="text-gray-400">›</span>
            <span className="hover:text-blue-600 transition-colors cursor-pointer">Ceylon Gemstones</span>
            <span className="text-gray-400">›</span>
            <span className="text-gray-900 font-medium">Padparadscha Sapphire</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="py-4">
          {/* Top Section: Image Left, Description Right */}
          <div className="flex flex-col lg:flex-row gap-6 items-start">
            {/* Left Column: Image and Description */}
            <div className="lg:w-1/2">
              <img 
                src={padparadschaSapphireImage} 
                alt="Padparadscha Sapphire"
                style={{ width: '100%', maxWidth: '500px', borderRadius: '10px', marginBottom: '20px' }}
              />
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Padparadscha Sapphires represent the pinnacle of colored gemstone rarity, displaying an exquisite blend of pink and orange hues that evokes the delicate colors of a lotus blossom at sunset. These extraordinary gems derive their name from the Sinhalese word "padmaraga," meaning lotus flower, perfectly capturing their unique and captivating coloration.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Padparadscha Sapphires are among the most coveted gemstones in the world, prized for their exceptional beauty and extreme rarity. Unlike other sapphire varieties, true Padparadscha stones must exhibit a precise balance of pink and orange tones, making authentic specimens incredibly scarce and highly valued by collectors and connoisseurs.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The formation of Padparadscha Sapphires requires unique geological conditions found primarily in Sri Lanka's ancient metamorphic rocks. The distinctive coloration results from trace amounts of chromium and iron, creating the signature peachy-pink hues that distinguish these gems from all other sapphire varieties in the corundum family.
                </p>
              </div>
            </div>

            {/* Right Column: Title and Description */}
            <div className="lg:w-1/2">
              <h2 className="sosna-education-title text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
                Padparadscha Sapphire – Rare Elegance
              </h2>
              <h4 className="sosna-education-subtitle text-lg md:text-xl font-semibold text-gray-700 mb-6">
                Premium quality natural Padparadscha Sapphire from Sri Lanka
              </h4>
              <div className="sosna-education-content space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  The rarity of authentic Padparadscha Sapphires cannot be overstated – they are among the scarcest gemstones on Earth. Mining operations in Sri Lanka yield only a handful of genuine Padparadscha stones each year, making them exponentially more valuable than traditional blue sapphires and rivaling the world's finest rubies in terms of desirability and market value.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Traditional mining techniques in Sri Lanka's Ratnapura region employ centuries-old methods passed down through generations of skilled artisans. These time-honored practices ensure the ethical extraction of Padparadscha Sapphires while preserving the delicate balance of the gem-bearing alluvial deposits that have produced these treasures for millennia.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  European collectors and jewelry houses recognize Padparadscha Sapphires as the ultimate expression of refined taste and sophistication. These extraordinary gems have graced the most prestigious collections worldwide, representing not only exceptional beauty but also a sound investment in one of nature's rarest and most coveted creations.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Each certified Padparadscha Sapphire undergoes rigorous evaluation by internationally recognized gemological institutes, ensuring authenticity and providing comprehensive analysis of color saturation, clarity grade, cut precision, and carat weight. This meticulous certification process guarantees investment-grade quality for the most discerning collectors and connoisseurs.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Padparadscha Types Section */}
        <div className="py-0 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-0 pt-2">
              <h2 className="sosna-education-heading text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Padparadscha by Tone
              </h2>
            </div>
            
            {/* Single Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={padparadschaSapphireImage}
                  alt="Peach Pink Padparadscha"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Peach Pink</h4>
              </div>

              <div className="text-center">
                <img 
                  src={newPadparadschaSapphireImage}
                  alt="Orangish Pink Padparadscha"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Orangish Pink</h4>
              </div>

              <div className="text-center">
                <img 
                  src={pinkSapphireImage}
                  alt="Light Padparadscha"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Light Padparadscha</h4>
              </div>

              <div className="text-center">
                <img 
                  src={lotusTonePadparadschaImage}
                  alt="Lotus Tone"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Lotus Tone</h4>
              </div>

              <div className="text-center">
                <img 
                  src={sunriseTonePadparadschaImage}
                  alt="Sunrise Tone"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Sunrise Tone</h4>
              </div>

              <div className="text-center">
                <img 
                  src={sunsetTonePadparadschaImage}
                  alt="Sunset Tone"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Sunset Tone</h4>
              </div>

              <div className="text-center">
                <img 
                  src={salmonBalancedTonePadparadschaImage}
                  alt="Salmon / Balanced Tone"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Salmon / Balanced Tone</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Featured Padparadscha Gallery Section */}
        <div className="py-12 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Featured Padparadscha Sapphires
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Discover our exquisite collection of premium Padparadscha Sapphires, each showcasing the rare peach-pink coloration and exceptional clarity
              </p>
            </div>
            
            {/* Simple Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={royalBlueTileImage}
                  alt="Premium Padparadscha"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Premium Padparadscha</h4>
              </div>

              <div className="text-center">
                <img 
                  src={cornflowerBlueTileImage}
                  alt="Sunset Padparadscha"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Sunset Padparadscha</h4>
              </div>

              <div className="text-center">
                <img 
                  src={peacockSapphireTileImage}
                  alt="Lotus Padparadscha"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Lotus Padparadscha</h4>
              </div>

              <div className="text-center">
                <img 
                  src={tealSapphireTileImage}
                  alt="Peachy Padparadscha"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Peachy Padparadscha</h4>
              </div>

              <div className="text-center">
                <img 
                  src={deepBlueTileImage}
                  alt="Collector Padparadscha"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Collector Padparadscha</h4>
              </div>

            </div>
          </div>
        </div>

        <div className="border-b border-gray-100"></div>

        {/* Filter & Sort Section */}
        <div className="py-6 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 border-b border-gray-100">
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg transition-colors"
            data-testid="filter-toggle"
          >
            <Filter className="h-4 w-4" />
            <span className="font-medium">Filter & Sort</span>
          </button>

          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div className="flex items-center gap-4">
              <label className="text-sm font-medium text-gray-700">Sort by:</label>
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                data-testid="sort-select"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="carat-low">Carat: Low to High</option>
                <option value="carat-high">Carat: High to Low</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button 
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-md transition-colors ${viewMode === "grid" ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
                data-testid="grid-view"
              >
                <Grid className="h-4 w-4" />
              </button>
              <button 
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-md transition-colors ${viewMode === "list" ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
                data-testid="list-view"
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Filter Options */}
        {showFilters && (
          <div className="py-4 border-b border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>All Prices</option>
                  <option>Under $20,000</option>
                  <option>$20,000 - $40,000</option>
                  <option>$40,000 - $60,000</option>
                  <option>Over $60,000</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Carat Weight</label>
                <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>All Sizes</option>
                  <option>Under 2 cts</option>
                  <option>2-3 cts</option>
                  <option>3-4 cts</option>
                  <option>Over 4 cts</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Color Intensity</label>
                <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>All Intensities</option>
                  <option>Light</option>
                  <option>Medium</option>
                  <option>Vivid</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Product Grid */}
        <div className="py-8">
          <div className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-1"}`}>
            {padparadschaSapphires.map((sapphire) => (
              <div key={sapphire.id} className={`group cursor-pointer ${viewMode === "list" ? "flex gap-4 p-4 border border-gray-200 rounded-lg" : "text-center"}`}>
                <div className={viewMode === "list" ? "w-32 h-32 flex-shrink-0" : "w-full"}>
                  <img 
                    src={sapphire.image} 
                    alt={sapphire.name}
                    className={`object-cover rounded-lg transition-transform group-hover:scale-105 ${viewMode === "list" ? "w-full h-full" : "w-full h-48"}`}
                  />
                </div>
                <div className={`mt-3 ${viewMode === "list" ? "flex-1 mt-0" : ""}`}>
                  <h3 className={`font-medium text-gray-900 group-hover:text-blue-600 transition-colors ${viewMode === "list" ? "text-left text-lg" : "text-sm"}`}>
                    {sapphire.name}
                  </h3>
                  <p className={`text-gray-600 mt-1 ${viewMode === "list" ? "text-left" : "text-sm"}`}>
                    {sapphire.carat} carats
                  </p>
                  <p className={`font-semibold text-gray-900 mt-2 ${viewMode === "list" ? "text-left text-lg" : "text-sm"}`}>
                    {sapphire.price}
                  </p>
                  {viewMode === "list" && (
                    <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                      View Details
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* About Section */}
        <div className="py-12 bg-gray-50 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">About Padparadscha Sapphires</h2>
            <div className="grid md:grid-cols-2 gap-8 text-left">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Rarity & Value</h3>
                <p className="text-gray-700 leading-relaxed">
                  Padparadscha Sapphires are among the rarest gemstones on Earth, with authentic specimens commanding prices that often exceed those of fine rubies and emeralds. Their extreme scarcity, combined with their extraordinary beauty, makes them highly sought after by collectors and investors worldwide.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Ethical Sourcing</h3>
                <p className="text-gray-700 leading-relaxed">
                  Our Padparadscha Sapphires are ethically sourced from Sri Lanka's traditional mining regions, supporting local communities and sustainable practices. Each stone comes with complete provenance documentation, ensuring authenticity and responsible sourcing throughout the supply chain.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}