import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import alexandriteImage from "@assets/ceylon_alexandrite_equal_1755968020895.webp";
import daylightAlexandriteImage from "@assets/ChatGPT Image Sep 4, 2025, 05_43_27 PM_1756988169122.webp";
import incandescentAlexandriteImage from "@assets/Gemini_Generated_Image_4vgzst4vgzst4vgz_1756569467484.webp";
import transitionAlexandriteImage from "@assets/Gemini_Generated_Image_eret42eret42eret_1756569687253.webp";
import premiumAlexandriteImage from "@assets/Gemini_Generated_Image_am8p2cam8p2cam8p_1756572466360.webp";
import collectorsAlexandriteImage from "@assets/Gemini_Generated_Image_4l5iwx4l5iwx4l5i_1756570583303.webp";

// Featured Alexandrite Gallery Images
import rareAlexandriteImage from "@assets/Gemini_Generated_Image_5kuyz75kuyz75kuy_1756571165536.webp";
import naturalAlexandriteImage from "@assets/Gemini_Generated_Image_ttlib1ttlib1ttli_1756571310577.webp";
import classicAlexandriteImage from "@assets/Gemini_Generated_Image_9wk2lz9wk2lz9wk2_1756572043932.webp";

// Product Images
import alexandrite215 from "@assets/ceylon-alexandrite-2.15ct.webp";
import alexandrite184 from "@assets/ceylon-alexandrite-1.84ct.webp";
import alexandrite302 from "@assets/ceylon-alexandrite-3.02ct.webp";
import alexandrite167 from "@assets/ceylon-alexandrite-1.67ct.webp";
import alexandrite298 from "@assets/ceylon-alexandrite-2.98ct.webp";
import alexandrite412 from "@assets/ceylon-alexandrite-4.12ct.webp";
import alexandrite195 from "@assets/ceylon-alexandrite-1.95ct.webp";
import alexandrite345 from "@assets/ceylon-alexandrite-3.45ct.webp";

// Sample Ceylon Alexandrite variants
const ceylonAlexandrites = [
  { id: 1, name: "Ceylon Alexandrite - 2.15 cts", carat: "2.15", image: alexandrite215, price: "$52,750.00" },
  { id: 2, name: "Ceylon Alexandrite - 1.84 cts", carat: "1.84", image: alexandrite184, price: "$48,900.00" },
  { id: 3, name: "Ceylon Alexandrite - 3.02 cts", carat: "3.02", image: alexandrite302, price: "$78,450.00" },
  { id: 4, name: "Ceylon Alexandrite - 1.67 cts", carat: "1.67", image: alexandrite167, price: "$41,200.00" },
  { id: 5, name: "Ceylon Alexandrite - 2.98 cts", carat: "2.98", image: alexandrite298, price: "Ask for Price" },
  { id: 6, name: "Ceylon Alexandrite - 4.12 cts", carat: "4.12", image: alexandrite412, price: "Ask for Price" },
  { id: 7, name: "Ceylon Alexandrite - 1.95 cts", carat: "1.95", image: alexandrite195, price: "$49,850.00" },
  { id: 8, name: "Ceylon Alexandrite - 3.45 cts", carat: "3.45", image: alexandrite345, price: "Ask for Price" },
];

export default function CeylonAlexandrite() {
  const { t } = useTranslation();
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);

  return (
    <>
      <title>Ceylon Alexandrite | Natural Color-Changing Gemstones from Sri Lanka</title>
      <meta name="description" content="Discover premium Ceylon Alexandrite gemstones with exceptional color-changing properties. Ethically sourced from Sri Lanka, perfect for collectors and investors seeking rare, natural alexandrite gems." />
    <div className="min-h-screen bg-white">
      {/* Breadcrumb Navigation */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
            <span className="text-gray-400">›</span>
            <span className="hover:text-blue-600 transition-colors cursor-pointer">Ceylon Gemstones</span>
            <span className="text-gray-400">›</span>
            <span className="text-gray-900 font-medium">Ceylon Alexandrite</span>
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
                src={alexandriteImage} 
                alt="Ceylon Alexandrite"
                style={{ width: '100%', maxWidth: '500px', borderRadius: '10px', marginBottom: '20px' }}
              />
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Alexandrite is one of the rarest and most mysterious gemstones, known for its unique ability to change color under different lighting. Typically green in daylight and reddish-purple in incandescent light, it offers a dual experience of elegance.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Mined from the rich soils of Sri Lanka, Ceylon Alexandrite is cherished by collectors and luxury jewelers for its exceptional optical properties, scarcity, and vibrant luster. Ethically sourced and expertly cut, these gems represent prestige and individuality.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Sri Lanka is one of the few regions in the world producing authentic Alexandrite with strong and distinct color change effects. Skilled Sri Lankan lapidaries enhance its natural beauty through precision cutting techniques that highlight its rarity and brilliance.
                </p>
              </div>
            </div>

            {/* Right Column: Title and Description */}
            <div className="lg:w-1/2">
              <h2 className="sosna-education-title text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
                Ceylon Alexandrite – The Color-Changing Wonder
              </h2>
              <h4 className="sosna-education-subtitle text-lg md:text-xl font-semibold text-gray-700 mb-6">
                Premium quality natural Ceylon Alexandrite from Sri Lanka
              </h4>
              <div className="sosna-education-content space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Each Ceylon Alexandrite undergoes meticulous evaluation by certified gemologists who assess color change intensity, clarity, cut precision, and carat weight. Only stones meeting the highest standards receive certification, ensuring authenticity and investment-grade quality for discerning collectors.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The cutting and polishing of Ceylon Alexandrite requires exceptional skill and precision. Master craftsmen in Sri Lanka employ traditional techniques refined over centuries, carefully orienting each stone to maximize its natural color-changing properties and optical brilliance.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  European markets particularly value Ceylon Alexandrite for its extreme rarity and mystical properties. These gems have adorned royal collections and prestigious jewelry houses across the continent, representing not only exceptional beauty but also a sound investment opportunity with strong historical appreciation in value.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The natural formation process of Ceylon Alexandrite occurs deep within the Earth's crust over millions of years, creating their distinctive color-changing properties through trace elements of chromium. This geological heritage makes each stone truly unique, with no two alexandrites sharing identical characteristics.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Alexandrite Views Section */}
        <div className="py-0 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-0 pt-2">
              <h2 className="sosna-education-heading text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Alexandrite Color Change Views
              </h2>
            </div>
            
            {/* Single Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={daylightAlexandriteImage}
                  alt="Daylight View"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Daylight View</h4>
              </div>

              <div className="text-center">
                <img 
                  src={incandescentAlexandriteImage}
                  alt="Incandescent View"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Incandescent View</h4>
              </div>

              <div className="text-center">
                <img 
                  src={transitionAlexandriteImage}
                  alt="Transition View"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Transition View</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Featured Alexandrite Gallery Section */}
        <div className="py-12 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Featured Ceylon Alexandrites
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Discover our exquisite collection of premium Ceylon Alexandrites, each showcasing unique color-changing characteristics and exceptional beauty
              </p>
            </div>
            
            {/* Simple Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={premiumAlexandriteImage}
                  alt="Premium Alexandrite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Premium Alexandrite</h4>
              </div>

              <div className="text-center">
                <img 
                  src={collectorsAlexandriteImage}
                  alt="Collectors Alexandrite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Collectors Alexandrite</h4>
              </div>

              <div className="text-center">
                <img 
                  src={rareAlexandriteImage}
                  alt="Rare Alexandrite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Rare Alexandrite</h4>
              </div>

              <div className="text-center">
                <img 
                  src={naturalAlexandriteImage}
                  alt="Natural Alexandrite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Natural Alexandrite</h4>
              </div>

              <div className="text-center">
                <img 
                  src={classicAlexandriteImage}
                  alt="Classic Alexandrite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Classic Alexandrite</h4>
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
                <h4 className="font-medium text-gray-900 mb-2">Color Change</h4>
                <div className="space-y-1 text-sm">
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Strong</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Moderate</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Subtle</label>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Treatment</h4>
                <div className="space-y-1 text-sm">
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Natural</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Enhanced</label>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Product Grid - Modern Gem Tiles */}
        <div className="py-6">
          <div className={`grid ${viewMode === "grid" ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5" : "grid-cols-1"} gap-4`}>
            {ceylonAlexandrites.map((alexandrite) => (
              <div 
                key={alexandrite.id} 
                className={`gem-tile ${viewMode === "list" ? "flex" : ""}`}
                data-testid={`gem-card-${alexandrite.id}`}
              >
                {viewMode === "grid" ? (
                  // Grid View - Large Image Display Layout
                  <>
                    {/* Large Image Section */}
                    <div className="gem-tile-image-container">
                      <img 
                        src={alexandrite.image} 
                        alt={alexandrite.name}
                        className="gem-tile-image"
                      />
                    </div>
                    
                    {/* Typography Below Image */}
                    <div className="p-2">
                      {/* Gem Title */}
                      <h3 className="font-semibold text-gray-900 text-sm mb-2 leading-tight">
                        Ceylon Alexandrite - {alexandrite.carat} cts
                      </h3>
                      
                      {/* Price */}
                      <div className="mb-2">
                        <span className="text-lg font-bold text-gray-900">
                          {alexandrite.price}
                        </span>
                      </div>
                      
                      {/* Size & Origin */}
                      <div className="space-y-1 mb-3 text-xs text-gray-600">
                        <div>8.90 x 7.20 x 4.80 mm</div>
                        <div>{t('common.natural')} Ceylon</div>
                      </div>
                      
                      {/* Button Bar */}
                      <div className="space-y-2">
                        <button 
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-3 rounded transition-all duration-200 hover:shadow-md text-xs"
                          data-testid={`buy-now-${alexandrite.id}`}
                        >
                          {t('common.buyNow')}
                        </button>
                        <button 
                          className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-3 rounded transition-all duration-200 hover:shadow-sm text-xs border border-gray-300"
                          data-testid={`add-cart-${alexandrite.id}`}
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
                        src={alexandrite.image} 
                        alt={alexandrite.name}
                        className="gem-tile-image-list"
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900 text-base mb-2">
                          Ceylon Alexandrite - {alexandrite.carat} cts
                        </h3>
                        <div className="mb-2">
                          <span className="text-xl font-bold text-gray-900">
                            {alexandrite.price}
                          </span>
                        </div>
                        <div className="space-y-1 mb-3 text-sm text-gray-600">
                          <div>8.90 x 7.20 x 4.80 mm</div>
                          <div>{t('common.natural')} Ceylon</div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition-all duration-200 hover:shadow-md text-sm"
                          data-testid={`buy-now-${alexandrite.id}`}
                        >
                          {t('common.buyNow')}
                        </button>
                        <button 
                          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded transition-all duration-200 hover:shadow-sm text-sm border border-gray-300"
                          data-testid={`add-cart-${alexandrite.id}`}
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
        </div>

        {/* Load More Button */}
        <div className="text-center py-6">
          <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium px-6 py-3 rounded-lg transition-colors">
            {t('common.loadMore')}
          </button>
        </div>
      </div>
    </div>
    </>
  );
}