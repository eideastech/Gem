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

        {/* Full-Width Description Block */}
        <div className="py-6">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="sosna-education-content space-y-6">
              <p className="text-gray-700 leading-relaxed text-justify">
                Ceylon Blue Sapphires are among the most coveted gemstones globally, renowned for their vibrant range of blues, unmatched clarity, and superior brilliance. These sapphires are mined from the ancient lands of Sri Lanka—formerly known as Ceylon—where gemstone traditions span over 2,000 years.
              </p>
              
              <p className="text-gray-700 leading-relaxed text-justify">
                These gems come in various blue tones, including Royal Blue, Cornflower Blue, and Peacock Blue. Each color carries its own appeal and symbolism, offering options for both everyday elegance and high-end luxury.
              </p>
              
              <p className="text-gray-700 leading-relaxed text-justify">
                Sri Lanka maintains strict ethical mining standards and cutting practices. Each Ceylon Blue Sapphire is shaped with precision by master artisans who uphold the legacy of gemstone craftsmanship, ensuring authenticity, natural luster, and cultural pride in every stone.
              </p>
            </div>
          </div>
        </div>

        {/* Types of Ceylon Blue Sapphires Slider Section */}
        <div className="py-8 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="sosna-collection-title text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
              Types of Ceylon Blue Sapphires
            </h3>
            
            <div className="relative">
              <div className="overflow-x-auto scrollbar-hide">
                <div className="flex space-x-6 pb-4" style={{ width: 'max-content' }}>
                  
                  {/* Royal Blue Sapphire Card */}
                  <div className="flex-shrink-0 w-72 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
                    <div className="p-6 text-center">
                      <div className="bg-gray-50 rounded-lg p-4 mb-4">
                        <img 
                          src={ceylonSapphireImage}
                          alt="Royal Blue Sapphire"
                          className="w-full h-36 object-cover rounded-lg mx-auto"
                        />
                      </div>
                      <h4 className="sosna-collection-subtitle text-lg font-bold text-gray-900 mb-2">
                        Royal Blue Sapphire
                      </h4>
                      <p className="sosna-description text-sm text-gray-600 leading-relaxed">
                        Deep, vivid blue tone. Most prestigious variety.
                      </p>
                    </div>
                  </div>

                  {/* Cornflower Blue Sapphire Card */}
                  <div className="flex-shrink-0 w-72 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
                    <div className="p-6 text-center">
                      <div className="bg-gray-50 rounded-lg p-4 mb-4">
                        <img 
                          src={ceylonSapphireImage}
                          alt="Cornflower Blue Sapphire"
                          className="w-full h-36 object-cover rounded-lg mx-auto"
                        />
                      </div>
                      <h4 className="sosna-collection-subtitle text-lg font-bold text-gray-900 mb-2">
                        Cornflower Blue Sapphire
                      </h4>
                      <p className="sosna-description text-sm text-gray-600 leading-relaxed">
                        Soft and velvety blue. Highly desired in Europe.
                      </p>
                    </div>
                  </div>

                  {/* Peacock Blue Sapphire Card */}
                  <div className="flex-shrink-0 w-72 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
                    <div className="p-6 text-center">
                      <div className="bg-gray-50 rounded-lg p-4 mb-4">
                        <img 
                          src={ceylonSapphireImage}
                          alt="Peacock Blue Sapphire"
                          className="w-full h-36 object-cover rounded-lg mx-auto"
                        />
                      </div>
                      <h4 className="sosna-collection-subtitle text-lg font-bold text-gray-900 mb-2">
                        Peacock Blue Sapphire
                      </h4>
                      <p className="sosna-description text-sm text-gray-600 leading-relaxed">
                        Bluish-green undertone. Exotic and rare.
                      </p>
                    </div>
                  </div>

                  {/* Sky Blue Sapphire Card */}
                  <div className="flex-shrink-0 w-72 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
                    <div className="p-6 text-center">
                      <div className="bg-gray-50 rounded-lg p-4 mb-4">
                        <img 
                          src={ceylonSapphireImage}
                          alt="Sky Blue Sapphire"
                          className="w-full h-36 object-cover rounded-lg mx-auto"
                        />
                      </div>
                      <h4 className="sosna-collection-subtitle text-lg font-bold text-gray-900 mb-2">
                        Sky Blue Sapphire
                      </h4>
                      <p className="sosna-description text-sm text-gray-600 leading-relaxed">
                        Light and airy shade. Elegant and calming.
                      </p>
                    </div>
                  </div>

                </div>
              </div>
              
              {/* Navigation arrows */}
              <div className="absolute top-1/2 -left-4 transform -translate-y-1/2 bg-white rounded-full shadow-lg p-2 opacity-75 hover:opacity-100 cursor-pointer hidden md:block">
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </div>
              <div className="absolute top-1/2 -right-4 transform -translate-y-1/2 bg-white rounded-full shadow-lg p-2 opacity-75 hover:opacity-100 cursor-pointer hidden md:block">
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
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