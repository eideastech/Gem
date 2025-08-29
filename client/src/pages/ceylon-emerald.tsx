import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import ceylonSapphireImage from "@assets/Obrazek_04.12.2022_v_21.04_1755801061035.webp";
import padparadschaSapphireImage from "@assets/pad-sap_1756208350600.webp";
import pinkSapphireImage from "@assets/pink-saper_1756208607238.webp";
import newPadparadschaSapphireImage from "@assets/pad sppier_1756208632079.webp";
import yellowSapphireImage from "@assets/ChatGPT Image Aug 26, 2025, 05_17_31 PM_1756208975034.webp";
import greenSapphireImage from "@assets/ChatGPT Image Aug 26, 2025, 05_21_37 PM_1756209136604.webp";
import colorMixSapphireImage from "@assets/ILA5476_171_1756209297628.webp";
import royalBlueSapphireImage from "@assets/royal-blue-1_1756209370562.webp";

// Featured Emerald Gallery Images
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
import newCeylonEmeraldImage from "@assets/4.00-teal-sapphire_sku_4392-4_1756372175462.webp";
import trapicheEmeraldImage from "@assets/Trapiche-Emerald_1756441851766.webp";
import catsEyeEmeraldImage from "@assets/v4gxqvz4jls5voqwcojm_1756446971679.webp";

// Sample Ceylon Emerald variants
const ceylonEmeralds = [
  { id: 1, name: "Ceylon Emerald - 1.85 cts", carat: "1.85", image: newCeylonSapphire, price: "$12,450.25" },
  { id: 2, name: "Ceylon Emerald - 2.95 cts", carat: "2.95", image: ceylonSapphire312, price: "$19,750.80" },
  { id: 3, name: "Ceylon Emerald - 1.67 cts", carat: "1.67", image: ceylonSapphire187, price: "$16,230.90" },
  { id: 4, name: "Ceylon Emerald - 3.78 cts", carat: "3.78", image: ceylonSapphire423, price: "$28,950.50" },
  { id: 5, name: "Ceylon Emerald - 2.43 cts", carat: "2.43", image: ceylonPinkSapphire, price: "Ask for Price" },
  { id: 6, name: "Ceylon Emerald - 4.12 cts", carat: "4.12", image: royalBlueTileImage, price: "Ask for Price" },
];

export default function CeylonEmerald() {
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
            <span className="text-gray-900 font-medium">Ceylon Emerald</span>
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
                src={newCeylonEmeraldImage} 
                alt="Ceylon Emerald"
                style={{ width: '100%', maxWidth: '500px', borderRadius: '10px', marginBottom: '20px' }}
              />
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Emeralds from Sri Lanka represent a rare and exquisite variety of beryl, distinguished by their vibrant green hues and exceptional clarity. While Sri Lanka is world-renowned for its sapphires, the island's emerald deposits produce stones of remarkable quality that rival the finest specimens from Colombia and Zambia.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The distinctive green coloration of Ceylon Emeralds results from trace amounts of chromium and vanadium within the beryl crystal structure. This unique geological combination, formed over millions of years in Sri Lanka's metamorphic environments, creates emeralds with exceptional transparency and lustrous brilliance.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Emeralds are highly prized for their relative freedom from inclusions compared to emeralds from other origins. This clarity, combined with their vivid green color and excellent cut quality, makes them particularly sought after for fine jewelry applications and investment collections.
                </p>
              </div>
            </div>

            {/* Right Column: Title and Description */}
            <div className="lg:w-1/2">
              <h2 className="sosna-education-title text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
                Ceylon Emerald – Natural
              </h2>
              <h4 className="sosna-education-subtitle text-lg md:text-xl font-semibold text-gray-700 mb-6">
                Premium quality natural Ceylon Emerald from Sri Lanka
              </h4>
              <div className="sosna-education-content space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  The rarity of fine Ceylon Emeralds makes them exceptionally valuable in the international gemstone market. Unlike the more abundant sapphire deposits found throughout the island, emerald-bearing formations are localized to specific geological zones, resulting in limited production and enhanced collectibility.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Traditional mining techniques employed in Ceylon emerald extraction preserve the natural integrity of these precious stones. Local artisans utilize time-honored methods passed down through generations, carefully extracting emeralds from both primary and secondary deposits while maintaining sustainable environmental practices.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  European collectors increasingly recognize Ceylon Emeralds for their investment potential and distinctive characteristics. These gems offer an alternative to traditional emerald sources, providing collectors with stones of exceptional beauty that carry the prestigious Ceylon provenance synonymous with quality and authenticity.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Each Ceylon Emerald undergoes comprehensive evaluation by certified gemological laboratories, ensuring authenticity and providing detailed analysis of color saturation, clarity characteristics, cut precision, and carat weight. This rigorous certification process guarantees investment-grade quality for discerning collectors and jewelry enthusiasts.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Emerald Types Section */}
        <div className="py-0 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-0 pt-2">
              <h2 className="sosna-education-heading text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Emerald by Tone
              </h2>
            </div>
            
            {/* Single Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={ceylonSapphireImage}
                  alt="Deep Green Emerald"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Deep Green</h4>
              </div>

              <div className="text-center">
                <img 
                  src={pinkSapphireImage}
                  alt="Forest Green Emerald"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Forest Green</h4>
              </div>

              <div className="text-center">
                <img 
                  src={newPadparadschaSapphireImage}
                  alt="Mint Green Emerald"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Mint Green</h4>
              </div>

              <div className="text-center">
                <img 
                  src={yellowSapphireImage}
                  alt="Yellowish Green Emerald"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Yellowish Green</h4>
              </div>

              <div className="text-center">
                <img 
                  src={greenSapphireImage}
                  alt="Bluish Green Emerald"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Bluish Green</h4>
              </div>

              <div className="text-center">
                <img 
                  src={trapicheEmeraldImage}
                  alt="Trapiche Emerald"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Trapiche Emerald</h4>
              </div>

              <div className="text-center">
                <img 
                  src={catsEyeEmeraldImage}
                  alt="Cat's Eye Emerald"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Cat's Eye Emerald</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Featured Emerald Gallery Section */}
        <div className="py-12 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Featured Ceylon Emeralds
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Discover our exquisite collection of premium Ceylon Emeralds, each showcasing exceptional green coloration and remarkable transparency
              </p>
            </div>
            
            {/* Simple Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={royalBlueTileImage}
                  alt="Premium Emerald"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Premium Emerald</h4>
              </div>

              <div className="text-center">
                <img 
                  src={cornflowerBlueTileImage}
                  alt="Trapiche Emerald"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Trapiche Emerald</h4>
              </div>

              <div className="text-center">
                <img 
                  src={peacockSapphireTileImage}
                  alt="Cabochon Emerald"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Cabochon Emerald</h4>
              </div>

              <div className="text-center">
                <img 
                  src={tealSapphireTileImage}
                  alt="Oval Emerald"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Oval Emerald</h4>
              </div>

              <div className="text-center">
                <img 
                  src={deepBlueTileImage}
                  alt="Emerald Cut Emerald"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Emerald Cut</h4>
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

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700">Sort by</label>
              <div className="relative">
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-white border border-gray-300 rounded-md px-3 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price, low to high</option>
                  <option value="price-high">Price, high to low</option>
                  <option value="carat-low">Carat, low to high</option>
                  <option value="carat-high">Carat, high to low</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            <div className="flex items-center gap-1 border border-gray-300 rounded-md">
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 ${viewMode === "list" ? "bg-blue-500 text-white" : "text-gray-600 hover:text-gray-900"}`}
                data-testid="view-list"
              >
                <List className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 ${viewMode === "grid" ? "bg-blue-500 text-white" : "text-gray-600 hover:text-gray-900"}`}
                data-testid="view-grid"
              >
                <Grid className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Filter Panel (Collapsible) */}
        {showFilters && (
          <div className="py-6 bg-gray-50 rounded-lg my-4 p-4">
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Carat Weight</h4>
                <div className="space-y-1 text-sm">
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />1.0 - 2.0 ct</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />2.0 - 3.0 ct</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />3.0 - 5.0 ct</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />5.0+ ct</label>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Shape</h4>
                <div className="space-y-1 text-sm">
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Round</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Oval</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Emerald</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Pear</label>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Clarity</h4>
                <div className="space-y-1 text-sm">
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Loop Clean</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Eye Clean</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Minor Inclusions</label>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Treatment</h4>
                <div className="space-y-1 text-sm">
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />No Oil</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Minor Oil</label>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Product Grid - Modern Gem Tiles */}
        <div className="py-6">
          <div className={`grid ${viewMode === "grid" ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5" : "grid-cols-1"} gap-4`}>
            {ceylonEmeralds.map((emerald) => (
              <div 
                key={emerald.id} 
                className={`gem-tile ${viewMode === "list" ? "flex" : ""}`}
                data-testid={`gem-card-${emerald.id}`}
              >
                {viewMode === "grid" ? (
                  // Grid View - Large Image Display Layout
                  <>
                    {/* Large Image Section */}
                    <div className="gem-tile-image-container">
                      <img 
                        src={emerald.image} 
                        alt={emerald.name}
                        className="gem-tile-image"
                      />
                    </div>
                    
                    {/* Typography Below Image */}
                    <div className="p-2">
                      {/* Gem Title */}
                      <h3 className="font-semibold text-gray-900 text-sm mb-2 leading-tight">
                        Ceylon Emerald - {emerald.carat} cts
                      </h3>
                      
                      {/* Price */}
                      <div className="mb-2">
                        <span className="text-lg font-bold text-gray-900">
                          {emerald.price}
                        </span>
                      </div>
                      
                      {/* Size & Origin */}
                      <div className="space-y-1 mb-3 text-xs text-gray-600">
                        <div>9.20 x 7.15 x 4.80 mm</div>
                        <div>Natural Ceylon</div>
                      </div>
                      
                      {/* Button Bar */}
                      <div className="space-y-2">
                        <button 
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-3 rounded transition-all duration-200 hover:shadow-md text-xs"
                          data-testid={`buy-now-${emerald.id}`}
                        >
                          Buy Now
                        </button>
                        <button 
                          className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-3 rounded transition-all duration-200 hover:shadow-sm text-xs border border-gray-300"
                          data-testid={`add-cart-${emerald.id}`}
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  // List View - Horizontal Layout with Large Image
                  <>
                    <div className="gem-tile-image-container-list">
                      <img 
                        src={emerald.image} 
                        alt={emerald.name}
                        className="gem-tile-image-list"
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900 text-base mb-2">
                          Ceylon Emerald - {emerald.carat} cts
                        </h3>
                        <div className="mb-2">
                          <span className="text-xl font-bold text-gray-900">
                            {emerald.price}
                          </span>
                        </div>
                        <div className="space-y-1 mb-3 text-sm text-gray-600">
                          <div>9.20 x 7.15 x 4.80 mm</div>
                          <div>Natural Ceylon</div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition-all duration-200 hover:shadow-md text-sm"
                          data-testid={`buy-now-${emerald.id}`}
                        >
                          Buy Now
                        </button>
                        <button 
                          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded transition-all duration-200 hover:shadow-sm text-sm border border-gray-300"
                          data-testid={`add-cart-${emerald.id}`}
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Load More Button */}
        <div className="text-center py-8">
          <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium px-6 py-3 rounded-lg transition-colors">
            Load More
          </button>
        </div>

        {/* CTA Section */}
        <div className="py-8 text-center border-t border-gray-100">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Explore More Ceylon Emeralds
            </h3>
            <p className="text-gray-600 mb-6">
              Discover our complete collection of Ceylon Emeralds, from vibrant forest green to rare trapiche varieties.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-3 rounded-lg transition-colors">
                Shop Emeralds
              </button>
              <Link href="/ceylon-blue-sapphire">
                <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium px-6 py-3 rounded-lg transition-colors">
                  View Sapphires
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}