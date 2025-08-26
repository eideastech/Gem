import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import ceylonSapphireImage from "@assets/Obrazek_04.12.2022_v_21.04_1755801061035.webp";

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
        
        {/* Two-Column Layout - Image & Description */}
        <div className="py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12">
            
            {/* Left Column - Main Image (50% width) */}
            <div className="lg:col-span-1">
              <img 
                src={ceylonSapphireImage} 
                alt="Ceylon Blue Sapphire Natural Gemstone"
                className="w-full h-64 md:h-80 lg:h-96 object-cover rounded-lg shadow-lg"
              />
            </div>

            {/* Right Column - Description */}
            <div className="lg:col-span-1 flex flex-col justify-start">
              
              {/* Heading & Subheading */}
              <div className="mb-6">
                <h1 className="sosna-education-title text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
                  Ceylon Blue Sapphire – Natural
                </h1>
                <h2 className="sosna-education-subtitle text-lg md:text-xl font-semibold text-gray-700">
                  Premium quality natural Ceylon Blue Sapphire from Sri Lanka
                </h2>
              </div>

              {/* Body Text */}
              <div className="sosna-education-content space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  Ceylon Blue Sapphires are celebrated globally for their vibrant hue, clarity, and brilliance. Sourced from the heart of Sri Lanka, these gems represent the pinnacle of natural beauty and craftsmanship.
                </p>
                
                <p className="text-gray-700 leading-relaxed">
                  Known for their mesmerizing shades—ranging from velvety Royal Blue to soft Cornflower and radiant Peacock Blue—Ceylon Blue Sapphires are prized in luxury jewelry markets across Europe and the Middle East.
                </p>
                
                <p className="text-gray-700 leading-relaxed">
                  Sri Lanka maintains strict standards for ethical sourcing and cutting techniques, ensuring that each gemstone is responsibly mined and expertly cut by skilled artisans who have perfected their craft over generations, preserving both the natural beauty and cultural heritage.
                </p>
              </div>

              {/* Button */}
              <div className="pt-8">
                <button className="sosna-button bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg">
                  Explore Available Ceylon Sapphires
                </button>
              </div>

            </div>
          </div>
        </div>

        {/* Full-Width Description Box - Aligned with Right Column */}
        <div className="py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12">
              {/* Empty Left Space to Align with Image */}
              <div className="lg:col-span-1 hidden lg:block"></div>
              
              {/* Full Description Box Aligned with Right Column */}
              <div className="lg:col-span-1">
                <div className="sosna-education-content space-y-4">
                  <h3 className="sosna-education-heading text-xl md:text-2xl font-bold text-gray-900 mb-4">
                    About Ceylon Blue Sapphires
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    Ceylon Blue Sapphires stand out for their exceptional clarity and light reflection. The stones are typically cut into shapes like cushion, round, or oval to enhance their natural brilliance. The cutting process is meticulous, ensuring minimum wastage while preserving depth and color.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    Sri Lankan lapidaries are known globally for their mastery in gem cutting and polishing, resulting in sapphires that meet international jewelry standards. The country's gem industry operates with ethical mining and transparent sourcing protocols, making Ceylon Blue Sapphires a trusted choice worldwide.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sapphire Types Section */}
        <div className="py-8 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* 2-Row Grid on Desktop, Single Column on Mobile */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {/* Royal Blue Card */}
              <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
                <div className="p-6 text-left">
                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <img 
                      src={ceylonSapphireImage}
                      alt="Royal Blue Sapphire"
                      className="w-full h-32 object-cover rounded-lg mx-auto"
                    />
                  </div>
                  <h4 className="sosna-education-content text-lg font-bold text-gray-900 mb-2">
                    Royal Blue
                  </h4>
                  <p className="sosna-education-content text-sm text-gray-600 leading-relaxed">
                    Deepest blue, prized for richness and elegance.
                  </p>
                </div>
              </div>

              {/* Cornflower Blue Card */}
              <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
                <div className="p-6 text-left">
                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <img 
                      src={ceylonSapphireImage}
                      alt="Cornflower Blue Sapphire"
                      className="w-full h-32 object-cover rounded-lg mx-auto"
                    />
                  </div>
                  <h4 className="sosna-education-content text-lg font-bold text-gray-900 mb-2">
                    Cornflower Blue
                  </h4>
                  <p className="sosna-education-content text-sm text-gray-600 leading-relaxed">
                    Medium-light tone with silky luster.
                  </p>
                </div>
              </div>

              {/* Peacock Blue Card */}
              <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
                <div className="p-6 text-left">
                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <img 
                      src={ceylonSapphireImage}
                      alt="Peacock Blue Sapphire"
                      className="w-full h-32 object-cover rounded-lg mx-auto"
                    />
                  </div>
                  <h4 className="sosna-education-content text-lg font-bold text-gray-900 mb-2">
                    Peacock Blue
                  </h4>
                  <p className="sosna-education-content text-sm text-gray-600 leading-relaxed">
                    Hints of green within brilliant blue.
                  </p>
                </div>
              </div>

              {/* Light Blue Card */}
              <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
                <div className="p-6 text-left">
                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <img 
                      src={ceylonSapphireImage}
                      alt="Light Blue Sapphire"
                      className="w-full h-32 object-cover rounded-lg mx-auto"
                    />
                  </div>
                  <h4 className="sosna-education-content text-lg font-bold text-gray-900 mb-2">
                    Light Blue
                  </h4>
                  <p className="sosna-education-content text-sm text-gray-600 leading-relaxed">
                    Soft and clear, perfect for minimalist jewelry.
                  </p>
                </div>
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

        {/* Product Grid */}
        <div className="py-8">
          <div className={`grid ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-1"} gap-6`}>
            {ceylonSapphires.map((sapphire) => (
              <div 
                key={sapphire.id} 
                className={`bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-200 ${viewMode === "list" ? "flex" : ""}`}
              >
                <div className={`${viewMode === "list" ? "w-48 flex-shrink-0" : "aspect-square"} bg-gray-50 p-4`}>
                  <img 
                    src={sapphire.image} 
                    alt={sapphire.name}
                    className="w-full h-full object-contain hover:scale-105 transition-transform duration-200"
                  />
                </div>
                <div className="p-4 flex-1">
                  <h3 className="font-medium text-gray-900 mb-2 hover:text-blue-600 cursor-pointer">
                    {sapphire.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-blue-600 font-medium">{sapphire.price}</span>
                    <button 
                      className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm transition-colors"
                      data-testid={`inquire-${sapphire.id}`}
                    >
                      Inquire
                    </button>
                  </div>
                </div>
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