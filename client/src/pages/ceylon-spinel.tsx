import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import spinelImage from "@assets/ChatGPT Image Aug 24, 2025, 06_40_29 AM_1755997869582.png";

// Spinel Color Variations for Slider
import redSpinelImage from "@assets/0_1757173648086.webp";
import pinkSpinelImage from "@assets/Gemini_Generated_Image_sp45wisp45wisp45_1757173406891.webp";
import blueSpinelImage from "@assets/Gemini_Generated_Image_q2oahmq2oahmq2oa_1757173577917.webp";

// Featured Spinel Gallery Images
import rareBlueSpinelImage from "@assets/Gemini_Generated_Image_enlz7enlz7enlz7e_1757173997630.webp";
import classicPinkSpinelImage from "@assets/Gemini_Generated_Image_5bqyba5bqyba5bqy_1757174244017.webp";
import premiumRedSpinelImage from "@assets/Gemini_Generated_Image_qk3dc2qk3dc2qk3d_1757174370360.webp";

// Product Images
import spinel267 from "@assets/ceylon-spinel-2.67ct.webp";
import spinel297 from "@assets/ceylon-spinel-2.97ct.webp";
import spinel193 from "@assets/ceylon-spinel-1.93ct.webp";
import spinel363 from "@assets/ceylon-spinel-3.63ct.webp";

// Sample Ceylon Spinel variants
const ceylonSpinels = [
  { id: 1, name: "Ceylon Spinel - 2.67 cts", carat: "2.67", image: spinel267, price: "$18,500.00" },
  { id: 2, name: "Ceylon Spinel - 2.97 cts", carat: "2.97", image: spinel297, price: "$21,750.00" },
  { id: 3, name: "Ceylon Spinel - 1.93 cts", carat: "1.93", image: spinel193, price: "$14,200.00" },
  { id: 4, name: "Ceylon Spinel - 3.63 cts", carat: "3.63", image: spinel363, price: "$26,900.00" },
];

export default function CeylonSpinel() {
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
            <span className="text-gray-900 font-medium">Ceylon Spinel</span>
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
                src={spinelImage} 
                alt="Ceylon Spinel"
                style={{ width: '100%', maxWidth: '500px', borderRadius: '10px', marginBottom: '20px' }}
              />
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Spinel is mined from the ancient gem gravels of Ratnapura and surrounding regions. Local miners and lapidaries work with traditional methods passed down through generations, creating perfectly cut specimens that showcase spinel's natural brilliance.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Sri Lanka ensures responsible mining practices, making Ceylon Spinel an ethical choice for collectors seeking authentic, untreated gemstones with exceptional quality and provenance.
                </p>
              </div>
            </div>

            {/* Right Column: Title and Description */}
            <div className="lg:w-1/2">
              <h2 className="sosna-education-title text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
                Ceylon Spinel – The Great Imposter
              </h2>
              <h4 className="sosna-education-subtitle text-lg md:text-xl font-semibold text-gray-700 mb-6">
                Premium quality natural Ceylon Spinel from Sri Lanka
              </h4>
              <div className="sosna-education-content space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Spinel represents one of the most undervalued treasures in the gemstone world, offering exceptional brilliance and a remarkable range of colors. This magnificent mineral has often been mistaken for ruby throughout history, earning it the nickname "the great imposter" while actually possessing its own unique beauty.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Sri Lanka produces some of the world's finest spinel specimens, ranging from deep red and vibrant pink to stunning blue and violet varieties. The island's gem-bearing gravels yield spinels of exceptional clarity and saturation, making them highly prized by collectors and connoisseurs.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The cutting of Ceylon spinel requires careful consideration of the stone's natural properties. Master cutters orient each stone to maximize its brilliance and color saturation, creating gems that rival the finest rubies and sapphires in their optical beauty.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  European markets are increasingly recognizing the value and beauty of Ceylon spinel. As awareness grows and supply remains limited, these exceptional gems are becoming highly sought after for both fine jewelry applications and serious gemstone collections.
                </p>
              </div>
            </div>
          </div>

        </div>


        {/* Spinel Colors Section */}
        <div className="py-0 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-0 pt-2">
              <h2 className="sosna-education-heading text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Spinel by Color
              </h2>
            </div>
            
            {/* Single Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={redSpinelImage}
                  alt="Red Spinel"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Red Spinel</h4>
              </div>

              <div className="text-center">
                <img 
                  src={pinkSpinelImage}
                  alt="Pink Spinel"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Pink Spinel</h4>
              </div>

              <div className="text-center">
                <img 
                  src={blueSpinelImage}
                  alt="Blue Spinel"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Blue Spinel</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Featured Spinel Gallery Section */}
        <div className="py-12 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Featured Ceylon Spinels
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Discover our exquisite collection of premium Ceylon Spinels, each showcasing unique color characteristics and exceptional beauty
              </p>
            </div>
            
            {/* Simple Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={premiumRedSpinelImage}
                  alt="Premium Red Spinel"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Premium Red Spinel</h4>
              </div>

              <div className="text-center">
                <img 
                  src={classicPinkSpinelImage}
                  alt="Classic Pink Spinel"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Classic Pink Spinel</h4>
              </div>

              <div className="text-center">
                <img 
                  src={rareBlueSpinelImage}
                  alt="Rare Blue Spinel"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Rare Blue Spinel</h4>
              </div>

            </div>
          </div>
        </div>

        {/* About Section */}
        <section className="mb-16 py-12 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            About Ceylon Spinel
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Cutting Process</h3>
              <p className="text-gray-700">
                Ceylon spinel cutting requires expert knowledge to maximize the stone's natural brilliance and fire while preserving its exceptional color saturation.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Gemstone Type</h3>
              <p className="text-gray-700">
                Ceylon Spinel is a magnesium aluminum oxide mineral ranking 8 on the Mohs hardness scale, known for its exceptional brilliance and clarity.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Popular Shapes</h3>
              <p className="text-gray-700">
                Round, oval, and cushion cuts are most popular for spinel, designed to maximize the stone's natural fire and brilliance.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Ethical Mining</h3>
              <p className="text-gray-700">
                Our Ceylon spinels are ethically sourced from traditional mining operations in Sri Lanka, supporting local communities and ensuring sustainable practices.
              </p>
            </div>
          </div>
          </div>
        </section>

        {/* Gem Collection Section */}
        <section>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              Ceylon Spinel Collection
            </h2>
            
            <div className="flex items-center space-x-4">
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="carat">Carat Weight</option>
              </select>
              
              <div className="flex border border-gray-300 rounded-md overflow-hidden">
                <button 
                  onClick={() => setViewMode("grid")}
                  className={`p-2 ${viewMode === "grid" ? "bg-blue-600 text-white" : "bg-white text-gray-600"}`}
                >
                  <Grid className="h-4 w-4" />
                </button>
                <button 
                  onClick={() => setViewMode("list")}
                  className={`p-2 ${viewMode === "list" ? "bg-blue-600 text-white" : "bg-white text-gray-600"}`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Spinel Collection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {ceylonSpinels.map((spinel) => (
              <div key={spinel.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow" data-testid={`gem-card-${spinel.id}`}>
                <div className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
                  <img 
                    src={spinel.image} 
                    alt={spinel.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">{spinel.name}</h3>
                  <p className="text-sm text-gray-600 mb-3">Natural Ceylon</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">
                      {spinel.price}
                    </span>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm" data-testid={`buy-now-${spinel.id}`}>
                      {t('common.buyNow')}
                    </button>
                  </div>
                </div>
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
        </section>
      </div>
    </div>
  );
}