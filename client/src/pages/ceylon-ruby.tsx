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

// Featured Ruby Gallery Images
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
import newCeylonRubyImage from "@assets/ChatGPT Image Aug 28, 2025, 12_30_06 PM_1756364489658.webp";
import burmeseRubyImage from "@assets/ChatGPT Image Aug 28, 2025, 12_48_58 PM_1756365577435.webp";
import mozambiqueRubyImage from "@assets/Elegant Faceted Mozambican Ruby_1756365832194.webp";
import mozambiqueRubyImage2 from "@assets/ChatGPT Image Aug 28, 2025, 01_38_13 PM_1756368538684.webp";

// Sample Ceylon Ruby variants
const ceylonRubies = [
  { id: 1, name: "Ceylon Ruby - 2.15 cts", carat: "2.15", image: newCeylonSapphire, price: "$15,234.50" },
  { id: 2, name: "Ceylon Ruby - 3.42 cts", carat: "3.42", image: ceylonSapphire312, price: "$28,950.75" },
  { id: 3, name: "Ceylon Ruby - 1.97 cts", carat: "1.97", image: ceylonSapphire187, price: "$22,156.40" },
  { id: 4, name: "Ceylon Ruby - 4.83 cts", carat: "4.83", image: ceylonSapphire423, price: "$35,670.90" },
  { id: 5, name: "Ceylon Ruby - 2.78 cts", carat: "2.78", image: ceylonPinkSapphire, price: "Ask for Price" },
  { id: 6, name: "Ceylon Ruby - 5.12 cts", carat: "5.12", image: royalBlueTileImage, price: "Ask for Price" },
];

export default function CeylonRuby() {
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
            <span className="text-gray-900 font-medium">Ceylon Ruby</span>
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
                src={newCeylonRubyImage} 
                alt="Ceylon Ruby"
                style={{ width: '100%', maxWidth: '500px', borderRadius: '10px', marginBottom: '20px' }}
              />
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Rubies from Sri Lanka represent the pinnacle of red corundum excellence, renowned for their vibrant crimson hues and exceptional clarity. These precious gems have been treasured for millennia, emerging from the same legendary deposits that produce the world's finest sapphires.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The deep red coloration of Ceylon Rubies results from trace amounts of chromium within the corundum crystal structure. This natural process, occurring over millions of years deep within the Earth's crust, creates the distinctive fire and brilliance that sets Ceylon Rubies apart from stones found in other regions.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Rubies rank 9 on the Mohs scale of hardness, making them exceptionally durable and perfect for fine jewelry that can be treasured for generations. Their remarkable toughness, combined with their stunning beauty, has made them symbols of passion, protection, and prosperity throughout history.
                </p>
              </div>
            </div>

            {/* Right Column: Title and Description */}
            <div className="lg:w-1/2">
              <h2 className="sosna-education-title text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
                Ceylon Ruby – Natural
              </h2>
              <h4 className="sosna-education-subtitle text-lg md:text-xl font-semibold text-gray-700 mb-6">
                Premium quality natural Ceylon Ruby from Sri Lanka
              </h4>
              <div className="sosna-education-content space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  The rarity of high-quality Ceylon Rubies cannot be overstated. While sapphires of various colors are relatively abundant in Sri Lankan mines, true gem-quality rubies with intense red coloration and excellent clarity are exceedingly scarce, making them among the most valuable gemstones in the world.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Traditional mining methods in Sri Lanka preserve the natural integrity of these precious stones. Local artisans employ time-honored techniques passed down through generations, carefully extracting rubies from alluvial deposits while maintaining sustainable practices that protect the environment.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  European collectors particularly value Ceylon Rubies for their investment potential and historical significance. These gems have adorned royal crowns and ecclesiastical treasures across the continent, representing not only exceptional beauty but also a tangible connection to centuries of Sri Lankan craftsmanship and geological wonder.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Each Ceylon Ruby undergoes rigorous certification by internationally recognized gemological institutes, ensuring authenticity and providing detailed analysis of color saturation, clarity grade, cut precision, and carat weight. This comprehensive evaluation guarantees investment-grade quality for discerning collectors.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Ruby Types Section */}
        <div className="py-0 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-0 pt-2">
              <h2 className="sosna-education-heading text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Ruby by Intensity
              </h2>
            </div>
            
            {/* Single Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={ceylonSapphireImage}
                  alt="Pigeon Blood Ruby"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Pigeon Blood</h4>
              </div>

              <div className="text-center">
                <img 
                  src={pinkSapphireImage}
                  alt="Deep Red Ruby"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Deep Red</h4>
              </div>

              <div className="text-center">
                <img 
                  src={newPadparadschaSapphireImage}
                  alt="Crimson Ruby"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Crimson</h4>
              </div>

              <div className="text-center">
                <img 
                  src={yellowSapphireImage}
                  alt="Cherry Red Ruby"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Cherry Red</h4>
              </div>

              <div className="text-center">
                <img 
                  src={greenSapphireImage}
                  alt="Pinkish Red Ruby"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Pinkish Red</h4>
              </div>

              <div className="text-center">
                <img 
                  src={burmeseRubyImage}
                  alt="Burmese Ruby"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Burmese Ruby</h4>
              </div>

              <div className="text-center">
                <img 
                  src={mozambiqueRubyImage}
                  alt="Mozambique Ruby"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Mozambique Ruby</h4>
              </div>

              <div className="text-center">
                <img 
                  src={mozambiqueRubyImage2}
                  alt="Mozambique Ruby Pink"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Mozambique Ruby Pink</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Featured Ruby Gallery Section */}
        <div className="py-12 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Featured Ceylon Rubies
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Discover our exquisite collection of premium Ceylon Rubies, each showcasing exceptional red coloration and remarkable clarity
              </p>
            </div>
            
            {/* Simple Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={royalBlueTileImage}
                  alt="Premium Ruby"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Premium Ruby</h4>
              </div>

              <div className="text-center">
                <img 
                  src={cornflowerBlueTileImage}
                  alt="Star Ruby"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Star Ruby</h4>
              </div>

              <div className="text-center">
                <img 
                  src={peacockSapphireTileImage}
                  alt="Cabochon Ruby"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Cabochon Ruby</h4>
              </div>

              <div className="text-center">
                <img 
                  src={tealSapphireTileImage}
                  alt="Oval Ruby"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Oval Ruby</h4>
              </div>

              <div className="text-center">
                <img 
                  src={deepBlueTileImage}
                  alt="Emerald Cut Ruby"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Emerald Cut Ruby</h4>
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
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Cushion</label>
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
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Unheated</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Heated</label>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Product Grid - Modern Gem Tiles */}
        <div className="py-6">
          <div className={`grid ${viewMode === "grid" ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5" : "grid-cols-1"} gap-4`}>
            {ceylonRubies.map((ruby) => (
              <div 
                key={ruby.id} 
                className={`gem-tile ${viewMode === "list" ? "flex" : ""}`}
                data-testid={`gem-card-${ruby.id}`}
              >
                {viewMode === "grid" ? (
                  // Grid View - Large Image Display Layout
                  <>
                    {/* Large Image Section */}
                    <div className="gem-tile-image-container">
                      <img 
                        src={ruby.image} 
                        alt={ruby.name}
                        className="gem-tile-image"
                      />
                    </div>
                    
                    {/* Typography Below Image */}
                    <div className="p-2">
                      {/* Gem Title */}
                      <h3 className="font-semibold text-gray-900 text-sm mb-2 leading-tight">
                        Ceylon Ruby - {ruby.carat} cts
                      </h3>
                      
                      {/* Price */}
                      <div className="mb-2">
                        <span className="text-lg font-bold text-gray-900">
                          {ruby.price}
                        </span>
                      </div>
                      
                      {/* Size & Origin */}
                      <div className="space-y-1 mb-3 text-xs text-gray-600">
                        <div>11.90 x 9.70 x 5.00 mm</div>
                        <div>Unheated Ceylon</div>
                      </div>
                      
                      {/* Button Bar */}
                      <div className="space-y-2">
                        <button 
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-3 rounded transition-all duration-200 hover:shadow-md text-xs"
                          data-testid={`buy-now-${ruby.id}`}
                        >
                          Buy Now
                        </button>
                        <button 
                          className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-3 rounded transition-all duration-200 hover:shadow-sm text-xs border border-gray-300"
                          data-testid={`add-cart-${ruby.id}`}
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
                        src={ruby.image} 
                        alt={ruby.name}
                        className="gem-tile-image-list"
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900 text-base mb-2">
                          Ceylon Ruby - {ruby.carat} cts
                        </h3>
                        <div className="mb-2">
                          <span className="text-xl font-bold text-gray-900">
                            {ruby.price}
                          </span>
                        </div>
                        <div className="space-y-1 mb-3 text-sm text-gray-600">
                          <div>11.90 x 9.70 x 5.00 mm</div>
                          <div>Unheated Ceylon</div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition-all duration-200 hover:shadow-md text-sm"
                          data-testid={`buy-now-${ruby.id}`}
                        >
                          Buy Now
                        </button>
                        <button 
                          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded transition-all duration-200 hover:shadow-sm text-sm border border-gray-300"
                          data-testid={`add-cart-${ruby.id}`}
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
              Explore More Ceylon Rubies
            </h3>
            <p className="text-gray-600 mb-6">
              Discover our complete collection of Ceylon Rubies, from rare pigeon blood varieties to investment-grade specimens.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-red-600 hover:bg-red-700 text-white font-medium px-6 py-3 rounded-lg transition-colors">
                View All Rubies
              </button>
              <Link href="/ceylon-blue-sapphire">
                <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium px-6 py-3 rounded-lg transition-colors">
                  Shop Sapphires
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}