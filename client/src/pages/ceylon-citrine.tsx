import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import citrineImage from "@assets/ceylon_citrine_menu_1755998551472.webp";

// Citrine Color Variations for Slider - using the main citrine image as placeholder
import lightYellowCitrineImage from "@assets/ChatGPT Image Sep 9, 2025, 11_26_10 AM_1757397861133.webp";
import goldenCitrineImage from "@assets/ChatGPT Image Sep 9, 2025, 11_41_29 AM_1757398340032.webp";
import deepAmberCitrineImage from "@assets/ChatGPT Image Sep 9, 2025, 11_44_58 AM_1757398531690.webp";

// Featured Citrine Gallery Images - using the main citrine image as placeholder
import premiumGoldenCitrineImage from "@assets/ChatGPT Image Sep 9, 2025, 11_58_16 AM_1757399335058.webp";
import classicYellowCitrineImage from "@assets/ChatGPT Image Sep 9, 2025, 11_26_10 AM (1)_1757399598672.webp";
import rareAmberCitrineImage from "@assets/ChatGPT Image Sep 9, 2025, 12_04_40 PM (1)_1757399782773.webp";

// Ceylon Citrine Collection Images
import citrine1 from "@assets/1st_1760959054876.webp";
import citrine2 from "@assets/2nd citrine_1760959054876.webp";
import citrine3 from "@assets/3td cit_1760959054877.webp";
import citrine4 from "@assets/4 cit5255_1760959054877.webp";
import citrine5 from "@assets/5 cet0002_1760959054877.jpg";
import citrine6 from "@assets/6 cit0225_1760959054877.webp";
import citrine7 from "@assets/7 cit6777_1760959054878.webp";
import citrine8 from "@assets/8 cip78945_1760959054878.webp";

// Sample Ceylon Citrine variants
const ceylonCitrines = [
  { id: 1, name: "Ceylon Citrine - 8.05 cts", carat: "8.05", image: citrine1, price: "$2,850.00" },
  { id: 2, name: "Ceylon Citrine - 12.30 cts", carat: "12.30", image: citrine2, price: "$4,920.00" },
  { id: 3, name: "Ceylon Citrine - 6.75 cts", carat: "6.75", image: citrine3, price: "$2,430.00" },
  { id: 4, name: "Ceylon Citrine - 15.60 cts", carat: "15.60", image: citrine4, price: "$6,240.00" },
  { id: 5, name: "Ceylon Citrine - 9.85 cts", carat: "9.85", image: citrine5, price: "Ask for Price" },
  { id: 6, name: "Ceylon Citrine - 22.40 cts", carat: "22.40", image: citrine6, price: "Ask for Price" },
  { id: 7, name: "Ceylon Citrine - 5.90 cts", carat: "5.90", image: citrine7, price: "$2,124.00" },
  { id: 8, name: "Ceylon Citrine - 18.75 cts", carat: "18.75", image: citrine8, price: "Ask for Price" },
];

export default function CeylonCitrine() {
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
            <span className="text-gray-900 font-medium">Ceylon Citrine</span>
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
                src={citrineImage} 
                alt="Ceylon Citrine"
                style={{ width: '100%', maxWidth: '500px', borderRadius: '10px', marginBottom: '20px' }}
              />
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Sri Lanka's ancient pegmatite deposits have yielded some of the world's most beautiful natural citrine for centuries. The island's unique geological conditions create citrine with exceptional clarity and intense golden coloration that cannot be replicated elsewhere.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Citrine possesses natural irradiation-induced coloring that creates genuine golden to amber hues. Unlike heat-treated alternatives, Ceylon stones maintain their authentic color permanently, ensuring lasting beauty and investment value for collectors worldwide.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Traditional mining methods in Sri Lanka preserve both the gemstone's integrity and the local environment. Skilled craftsmen employ time-honored techniques to extract these precious gems while maintaining sustainable practices for future generations.
                </p>
              </div>
            </div>

            {/* Right Column: Title and Description */}
            <div className="lg:w-1/2">
              <h2 className="sosna-education-title text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
                Ceylon Citrine – Natural
              </h2>
              <h4 className="sosna-education-subtitle text-lg md:text-xl font-semibold text-gray-700 mb-6">
                Premium quality natural Ceylon Citrine from Sri Lanka
              </h4>
              <div className="sosna-education-content space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Citrine radiates the warm, golden energy of the tropical sun, displaying brilliant yellow to golden-orange hues that evoke the vibrant sunshine of Sri Lanka. This magnificent variety of quartz combines exceptional clarity with rich, honeyed colors that have been treasured throughout history.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The formation of Ceylon citrine occurs through natural irradiation processes within the earth, creating the distinctive yellow to golden-brown colors that make each stone unique. This natural coloring process ensures lasting beauty and authenticity that cannot be replicated artificially.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  European markets particularly value Ceylon citrine for its natural origin and exceptional quality. These gems have been associated with prosperity, creativity, and positive energy, making them highly sought after for both jewelry and spiritual purposes.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Citrine ranks 7 on the Mohs hardness scale, providing excellent durability for jewelry applications. The stone's exceptional clarity and brilliant color make it perfect for both traditional and contemporary jewelry designs, offering versatility and timeless appeal.
                </p>
              </div>
            </div>
          </div>

        </div>


        {/* Citrine Colors Section */}
        <div className="py-0 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-0 pt-2">
              <h2 className="sosna-education-heading text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Citrine by Color
              </h2>
            </div>
            
            {/* Single Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={lightYellowCitrineImage}
                  alt="Light Yellow Citrine"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Light Yellow</h4>
              </div>

              <div className="text-center">
                <img 
                  src={goldenCitrineImage}
                  alt="Golden Citrine"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Golden</h4>
              </div>

              <div className="text-center">
                <img 
                  src={deepAmberCitrineImage}
                  alt="Deep Amber Citrine"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Deep Amber</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Featured Citrine Gallery Section */}
        <div className="py-12 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Featured Ceylon Citrines
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Discover our exquisite collection of premium Ceylon Citrines, each showcasing unique golden characteristics and exceptional beauty
              </p>
            </div>
            
            {/* Simple Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={premiumGoldenCitrineImage}
                  alt="Premium Golden Citrine"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Premium Golden</h4>
              </div>

              <div className="text-center">
                <img 
                  src={classicYellowCitrineImage}
                  alt="Classic Yellow Citrine"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Classic Yellow</h4>
              </div>

              <div className="text-center">
                <img 
                  src={rareAmberCitrineImage}
                  alt="Rare Amber Citrine"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Rare Amber</h4>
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
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />5.0 - 10.0 ct</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />10.0 - 15.0 ct</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />15.0 - 20.0 ct</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />20.0+ ct</label>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Shape</h4>
                <div className="space-y-1 text-sm">
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Round</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Oval</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Cushion</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Emerald</label>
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
                <h4 className="font-medium text-gray-900 mb-2">Color Intensity</h4>
                <div className="space-y-1 text-sm">
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Light</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Medium</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Deep</label>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Product Grid - Modern Gem Tiles */}
        <div className="py-6">
          <div className={`grid ${viewMode === "grid" ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5" : "grid-cols-1"} gap-4`}>
            {ceylonCitrines.map((citrine) => (
              <div 
                key={citrine.id} 
                className={`gem-tile ${viewMode === "list" ? "flex" : ""}`}
                data-testid={`gem-card-${citrine.id}`}
              >
                {viewMode === "grid" ? (
                  // Grid View - Large Image Display Layout
                  <>
                    {/* Large Image Section */}
                    <div className="gem-tile-image-container">
                      <img 
                        src={citrine.image} 
                        alt={citrine.name}
                        className="gem-tile-image"
                      />
                    </div>
                    
                    {/* Typography Below Image */}
                    <div className="p-2">
                      {/* Gem Title */}
                      <h3 className="font-semibold text-gray-900 text-sm mb-2 leading-tight">
                        Ceylon Citrine - {citrine.carat} cts
                      </h3>
                      
                      {/* Price */}
                      <div className="mb-2">
                        <span className="text-lg font-bold text-gray-900">
                          {citrine.price.includes("Ask") ? citrine.price : citrine.price}
                        </span>
                      </div>
                      
                      {/* Size & Origin */}
                      <div className="space-y-1 mb-3 text-xs text-gray-600">
                        <div>14.50 x 12.20 x 8.40 mm</div>
                        <div>Natural Ceylon</div>
                      </div>
                      
                      {/* Button Bar */}
                      <div className="space-y-2">
                        <button 
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-3 rounded transition-all duration-200 hover:shadow-md text-xs"
                          data-testid={`buy-now-${citrine.id}`}
                        >
                          {t('common.buyNow')}
                        </button>
                        <button 
                          className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-3 rounded transition-all duration-200 hover:shadow-sm text-xs border border-gray-300"
                          data-testid={`add-cart-${citrine.id}`}
                        >
                          {t('common.addToCart')}
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  // List View - Horizontal Layout with Large Image
                  <>
                    <div className="gem-tile-image-container-list">
                      <img 
                        src={citrine.image} 
                        alt={citrine.name}
                        className="gem-tile-image-list"
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900 text-base mb-2">
                          Ceylon Citrine - {citrine.carat} cts
                        </h3>
                        <div className="mb-2">
                          <span className="text-xl font-bold text-gray-900">
                            {citrine.price.includes("Ask") ? citrine.price : citrine.price}
                          </span>
                        </div>
                        <div className="space-y-1 mb-3 text-sm text-gray-600">
                          <div>14.50 x 12.20 x 8.40 mm</div>
                          <div>Natural Ceylon</div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition-all duration-200 hover:shadow-md text-sm"
                          data-testid={`buy-now-${citrine.id}`}
                        >
                          {t('common.buyNow')}
                        </button>
                        <button 
                          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded transition-all duration-200 hover:shadow-sm text-sm border border-gray-300"
                          data-testid={`add-cart-${citrine.id}`}
                        >
                          {t('common.addToCart')}
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>

          {/* Load More Button */}
          <div className="text-center py-8">
            <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium px-6 py-3 rounded-lg transition-colors">
              {t('common.loadMore')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}