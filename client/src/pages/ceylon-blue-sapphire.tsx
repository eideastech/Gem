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

// Featured Sapphire Gallery Images
import royalBlueTileImage from "@assets/1_1756258759695.jpg";
import cornflowerBlueTileImage from "@assets/2_1756258759696.jpg";
import peacockSapphireTileImage from "@assets/7_1756258808062.jpg";
import tealSapphireTileImage from "@assets/15_1756258808062.jpg";
import deepBlueTileImage from "@assets/25_1756258808062.jpg";

// Sample Ceylon Blue Sapphire variants
const ceylonSapphires = [
  { id: 1, name: "Ceylon Blue Sapphire - 2.05 ct", carat: "2.05", image: ceylonSapphireImage, price: "Ask for Price" },
  { id: 2, name: "Ceylon Blue Sapphire - 3.12 ct", carat: "3.12", image: ceylonSapphireImage, price: "Ask for Price" },
  { id: 3, name: "Ceylon Blue Sapphire - 1.87 ct", carat: "1.87", image: ceylonSapphireImage, price: "Ask for Price" },
  { id: 4, name: "Ceylon Blue Sapphire - 4.23 ct", carat: "4.23", image: ceylonSapphireImage, price: "Ask for Price" },
  { id: 5, name: "Ceylon Blue Sapphire - 2.98 ct", carat: "2.98", image: ceylonSapphireImage, price: "Ask for Price" },
  { id: 6, name: "Ceylon Blue Sapphire - 5.67 ct", carat: "5.67", image: ceylonSapphireImage, price: "Ask for Price" },
  { id: 7, name: "Ceylon Blue Sapphire - 1.55 ct", carat: "1.55", image: ceylonSapphireImage, price: "Ask for Price" },
  { id: 8, name: "Ceylon Blue Sapphire - 3.45 ct", carat: "3.45", image: ceylonSapphireImage, price: "Ask for Price" },
];

export default function CeylonBlueSapphire() {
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
            <span className="text-gray-900 font-medium">Ceylon Blue Sapphire</span>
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
                src={royalBlueSapphireImage} 
                alt="Ceylon Blue Sapphire"
                style={{ width: '100%', maxWidth: '500px', borderRadius: '10px', marginBottom: '20px' }}
              />
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  The island nation of Sri Lanka, historically known as Ceylon, has been the world's premier source of fine sapphires for over 2,500 years. Located in the Indian Ocean, this tropical paradise sits atop some of the richest gemstone deposits on Earth, yielding sapphires of unparalleled beauty and exceptional quality.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Blue Sapphires possess a unique crystalline structure that creates their distinctive brilliance and fire. Unlike sapphires from other regions, Ceylon stones exhibit exceptional transparency and a remarkable ability to reflect light, making them highly sought after by collectors and jewelry connoisseurs worldwide.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The mining process in Sri Lanka follows ancient techniques passed down through generations, combined with modern sustainable practices. Local miners carefully extract these precious gems from alluvial deposits, ensuring minimal environmental impact while preserving the natural ecosystem of the gem-bearing regions.
                </p>
              </div>
            </div>

            {/* Right Column: Title and Description */}
            <div className="lg:w-1/2">
              <h2 className="sosna-education-title text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
                Ceylon Blue Sapphire – Natural
              </h2>
              <h4 className="sosna-education-subtitle text-lg md:text-xl font-semibold text-gray-700 mb-6">
                Premium quality natural Ceylon Blue Sapphire from Sri Lanka
              </h4>
              <div className="sosna-education-content space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Each Ceylon Blue Sapphire undergoes meticulous evaluation by certified gemologists who assess color saturation, clarity, cut precision, and carat weight. Only stones meeting the highest standards receive certification, ensuring authenticity and investment-grade quality for discerning collectors.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The cutting and polishing of Ceylon sapphires requires exceptional skill and precision. Master craftsmen in Sri Lanka employ traditional techniques refined over centuries, carefully orienting each stone to maximize its natural beauty and optical properties, creating gems that exhibit superior brilliance and scintillation.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  European markets particularly value Ceylon Blue Sapphires for their rarity and provenance. These gems have adorned royal collections and prestigious jewelry houses across the continent, representing not only exceptional beauty but also a sound investment opportunity with strong historical appreciation in value.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The natural formation process of Ceylon sapphires occurs deep within the Earth's crust over millions of years, creating their distinctive blue coloration through trace elements of titanium and iron. This geological heritage makes each stone truly unique, with no two sapphires sharing identical characteristics.
                </p>
              </div>
            </div>
          </div>

        </div>


        {/* Sapphire Types Section */}
        <div className="py-0 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-0 pt-2">
              <h2 className="sosna-education-heading text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Sapphire by Color
              </h2>
            </div>
            
            {/* Single Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={ceylonSapphireImage}
                  alt="Blue Sapphire"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Blue Sapphire</h4>
              </div>

              <div className="text-center">
                <img 
                  src={pinkSapphireImage}
                  alt="Pink Sapphire"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Pink Sapphire</h4>
              </div>

              <div className="text-center">
                <img 
                  src={newPadparadschaSapphireImage}
                  alt="Padparadscha Sapphire"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Padparadscha Sapphire</h4>
              </div>

              <div className="text-center">
                <img 
                  src={yellowSapphireImage}
                  alt="Yellow Sapphire"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Yellow Sapphire</h4>
              </div>

              <div className="text-center">
                <img 
                  src={greenSapphireImage}
                  alt="Green Sapphire"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Green Sapphire</h4>
              </div>

              <div className="text-center">
                <img 
                  src={colorMixSapphireImage}
                  alt="Color Mix Sapphire"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Color Mix Sapphire</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Featured Sapphire Gallery Section */}
        <div className="py-12 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Featured Ceylon Blue Sapphires
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Discover our exquisite collection of premium Ceylon Blue Sapphires, each showcasing unique characteristics and exceptional beauty
              </p>
            </div>
            
            {/* Simple Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={royalBlueTileImage}
                  alt="Royal Blue Sapphire"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Royal Blue Sapphire</h4>
              </div>

              <div className="text-center">
                <img 
                  src={cornflowerBlueTileImage}
                  alt="Cornflower Blue"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Cornflower Blue</h4>
              </div>

              <div className="text-center">
                <img 
                  src={peacockSapphireTileImage}
                  alt="Peacock Sapphire"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Peacock Sapphire</h4>
              </div>

              <div className="text-center">
                <img 
                  src={tealSapphireTileImage}
                  alt="Teal Blue Sapphire"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Teal Blue Sapphire</h4>
              </div>

              <div className="text-center">
                <img 
                  src={deepBlueTileImage}
                  alt="Deep Blue Sapphire"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Deep Blue Sapphire</h4>
              </div>

            </div>
          </div>
        </div>

        <div className="border-b border-gray-100"></div>

        {/* Filter & Sort Section */}
        <div className="py-6 border-b border-gray-100">
          {/* Filter & Sort Header */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-4">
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

          {/* Quick Filter Tiles */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-lg p-4 shadow-lg">
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
              <button className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white text-xs font-medium py-2 px-3 rounded-md transition-all duration-200 hover:shadow-md hover:scale-105 backdrop-blur-sm border border-white border-opacity-20">
                All Gems
              </button>
              <button className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white text-xs font-medium py-2 px-3 rounded-md transition-all duration-200 hover:shadow-md hover:scale-105 backdrop-blur-sm border border-white border-opacity-20">
                Under 2ct
              </button>
              <button className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white text-xs font-medium py-2 px-3 rounded-md transition-all duration-200 hover:shadow-md hover:scale-105 backdrop-blur-sm border border-white border-opacity-20">
                2-3ct
              </button>
              <button className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white text-xs font-medium py-2 px-3 rounded-md transition-all duration-200 hover:shadow-md hover:scale-105 backdrop-blur-sm border border-white border-opacity-20">
                3-5ct
              </button>
              <button className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white text-xs font-medium py-2 px-3 rounded-md transition-all duration-200 hover:shadow-md hover:scale-105 backdrop-blur-sm border border-white border-opacity-20">
                5ct+
              </button>
              <button className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white text-xs font-medium py-2 px-3 rounded-md transition-all duration-200 hover:shadow-md hover:scale-105 backdrop-blur-sm border border-white border-opacity-20">
                Premium
              </button>
              <button className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white text-xs font-medium py-2 px-3 rounded-md transition-all duration-200 hover:shadow-md hover:scale-105 backdrop-blur-sm border border-white border-opacity-20 hidden sm:block">
                Unheated
              </button>
              <button className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white text-xs font-medium py-2 px-3 rounded-md transition-all duration-200 hover:shadow-md hover:scale-105 backdrop-blur-sm border border-white border-opacity-20 hidden sm:block">
                Royal Blue
              </button>
              <button className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white text-xs font-medium py-2 px-3 rounded-md transition-all duration-200 hover:shadow-md hover:scale-105 backdrop-blur-sm border border-white border-opacity-20 hidden md:block">
                Cornflower
              </button>
              <button className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white text-xs font-medium py-2 px-3 rounded-md transition-all duration-200 hover:shadow-md hover:scale-105 backdrop-blur-sm border border-white border-opacity-20 hidden md:block">
                Investment
              </button>
              <button className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white text-xs font-medium py-2 px-3 rounded-md transition-all duration-200 hover:shadow-md hover:scale-105 backdrop-blur-sm border border-white border-opacity-20 hidden md:block">
                Certified
              </button>
              <button className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white text-xs font-medium py-2 px-3 rounded-md transition-all duration-200 hover:shadow-md hover:scale-105 backdrop-blur-sm border border-white border-opacity-20 hidden md:block">
                New Arrival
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

        {/* Product Grid - Marketplace Tiles */}
        <div className="py-8">
          <div className={`grid ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-1"} gap-6`}>
            {ceylonSapphires.map((sapphire) => (
              <div 
                key={sapphire.id} 
                className={`bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-700 hover:border-blue-400 hover:-translate-y-1 cursor-pointer group ${viewMode === "list" ? "flex" : ""}`}
                data-testid={`gem-card-${sapphire.id}`}
              >
                {viewMode === "grid" ? (
                  // Grid View - Marketplace Tile Layout
                  <>
                    {/* Compact Image Section */}
                    <div className="relative aspect-square bg-gradient-to-br from-gray-900 to-black p-3">
                      <img 
                        src={sapphire.image} 
                        alt={sapphire.name}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                      {/* Hover overlay effect */}
                      <div className="absolute inset-0 bg-blue-500 bg-opacity-0 group-hover:bg-opacity-10 transition-opacity duration-300 rounded-t-xl"></div>
                    </div>
                    
                    {/* Compact Content Section */}
                    <div className="p-3">
                      {/* Price - Highlighted with background */}
                      <div className="mb-2">
                        <span className="inline-block bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-bold px-2 py-1 rounded text-sm">
                          {sapphire.price}
                        </span>
                      </div>
                      
                      {/* Gem Details */}
                      <div className="space-y-1 mb-3">
                        <h3 className="font-medium text-white text-xs leading-tight group-hover:text-blue-400 transition-colors">
                          Ceylon Blue Sapphire
                        </h3>
                        <div className="text-xs text-gray-300">
                          <div className="flex justify-between">
                            <span>{sapphire.carat} ct</span>
                            <span>Oval</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Action Button */}
                      <button 
                        className="w-full bg-gray-700 hover:bg-blue-600 text-gray-300 hover:text-white font-medium py-1.5 px-3 rounded text-xs transition-all duration-300 border border-gray-600 hover:border-blue-500"
                        data-testid={`inquire-${sapphire.id}`}
                      >
                        View Details
                      </button>
                    </div>
                  </>
                ) : (
                  // List View - Horizontal Layout
                  <>
                    <div className="w-48 flex-shrink-0 aspect-square bg-gradient-to-br from-gray-900 to-black p-4">
                      <img 
                        src={sapphire.image} 
                        alt={sapphire.name}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="mb-2">
                          <span className="inline-block bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-bold px-3 py-1 rounded-lg text-base">
                            {sapphire.price}
                          </span>
                        </div>
                        <h3 className="font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
                          Ceylon Blue Sapphire
                        </h3>
                        <div className="space-y-1 text-sm text-gray-300 mb-4">
                          <div className="flex justify-between">
                            <span className="font-medium">Weight:</span>
                            <span>{sapphire.carat} ct</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="font-medium">Cut:</span>
                            <span>Oval</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="font-medium">Origin:</span>
                            <span>Ceylon</span>
                          </div>
                        </div>
                      </div>
                      <button 
                        className="bg-gray-700 hover:bg-blue-600 text-gray-300 hover:text-white font-medium py-2 px-4 rounded-lg transition-all duration-300 text-sm border border-gray-600 hover:border-blue-500"
                        data-testid={`inquire-${sapphire.id}`}
                      >
                        View Details
                      </button>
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
      </div>
    </div>
  );
}