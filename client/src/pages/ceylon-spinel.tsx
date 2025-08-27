import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import Navigation from "@/components/navigation";
import spinelImage from "@assets/ChatGPT Image Aug 24, 2025, 06_40_29 AM_1755997869582.png";

export default function CeylonSpinel() {
  const { t } = useTranslation();
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Breadcrumb Navigation */}
      <nav className="bg-gray-50 px-4 py-3 text-sm text-gray-600">
        <div className="max-w-7xl mx-auto">
          <Link href="/" className="hover:text-blue-600">Home</Link> / 
          <Link href="#" className="hover:text-blue-600"> Ceylon Gems</Link> / 
          <span className="text-gray-900">Ceylon Spinel</span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Image */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <img 
                src={spinelImage} 
                alt="Ceylon Spinel Natural"
                className="w-full h-auto object-contain"
                data-testid="spinel-hero-image"
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2" data-testid="spinel-title">
                Ceylon Spinel – Natural
              </h1>
              <p className="text-xl text-gray-600 mb-6" data-testid="spinel-subtitle">
                Premium quality natural Ceylon Spinel from Sri Lanka
              </p>
            </div>

            <div className="prose prose-lg text-gray-700 space-y-4">
              <p>
                Ceylon Spinel represents one of the most undervalued treasures in the gemstone world, offering exceptional brilliance and a remarkable range of colors. This magnificent mineral has often been mistaken for ruby throughout history, earning it the nickname "the great imposter" while actually possessing its own unique beauty.
              </p>
              
              <p>
                Sri Lanka produces some of the world's finest spinel specimens, ranging from deep red and vibrant pink to stunning blue and violet varieties. The island's gem-bearing gravels yield spinels of exceptional clarity and saturation, making them highly prized by collectors and connoisseurs.
              </p>
              
              <p>
                The formation of Ceylon spinel occurs in marble and metamorphic rocks under specific geological conditions. This process creates gems with exceptional hardness and durability, ranking 8 on the Mohs scale, making them perfect for jewelry applications that will last for generations.
              </p>
              
              <p>
                Ceylon Spinel exhibits remarkable fire and brilliance due to its high refractive index and excellent light dispersion. Unlike many other gemstones, spinel is typically free from treatments, making natural specimens particularly valuable in today's market.
              </p>
              
              <p>
                The cutting of Ceylon spinel requires careful consideration of the stone's natural properties. Master cutters orient each stone to maximize its brilliance and color saturation, creating gems that rival the finest rubies and sapphires in their optical beauty.
              </p>
              
              <p>
                European markets are increasingly recognizing the value and beauty of Ceylon spinel. As awareness grows and supply remains limited, these exceptional gems are becoming highly sought after for both fine jewelry applications and serious gemstone collections.
              </p>
            </div>
          </div>
        </div>

        {/* About Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8" data-testid="about-spinel-title">
            About Ceylon Spinel
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Cutting Process</h3>
              <p className="text-gray-700">
                Spinel cutting focuses on maximizing brilliance and color saturation. The stone's excellent hardness allows for precise faceting that showcases its natural fire and beauty.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Gemstone Type</h3>
              <p className="text-gray-700">
                Ceylon Spinel is a magnesium aluminum oxide mineral that ranks 8 on the Mohs hardness scale. It occurs in various colors due to trace element substitutions.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Popular Shapes</h3>
              <p className="text-gray-700">
                Oval, round, and cushion cuts are popular for spinel, as they maximize the stone's brilliance. Emerald cuts are also favored for their elegant appearance.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Ethical Mining</h3>
              <p className="text-gray-700">
                Our Ceylon spinels are responsibly sourced from traditional mining operations in Sri Lanka, ensuring fair trade practices and sustainable extraction methods.
              </p>
            </div>
          </div>
        </section>

        {/* Spinel Varieties Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Spinel Color Varieties</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Red Spinel</h3>
              <p className="text-gray-700">
                The most prized variety, displaying deep red to pinkish-red colors that rival the finest rubies in beauty and intensity.
              </p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Blue Spinel</h3>
              <p className="text-gray-700">
                Rare and beautiful specimens displaying various shades of blue, from light lavender-blue to deep cobalt blue.
              </p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Pink Spinel</h3>
              <p className="text-gray-700">
                Delicate and feminine varieties ranging from pale pink to vibrant magenta, highly prized for their romantic appeal.
              </p>
            </div>
          </div>
        </section>

        {/* Gem Collection Section */}
        <section>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900" data-testid="collection-title">
              Ceylon Spinel Collection
            </h2>
            
            <div className="flex items-center space-x-4">
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm"
                data-testid="sort-select"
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
                  data-testid="view-grid"
                >
                  <Grid className="h-4 w-4" />
                </button>
                <button 
                  onClick={() => setViewMode("list")}
                  className={`p-2 ${viewMode === "list" ? "bg-blue-600 text-white" : "bg-white text-gray-600"}`}
                  data-testid="view-list"
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Placeholder for gem collection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-square bg-gray-100 flex items-center justify-center">
                  <span className="text-gray-500">Spinel {item}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Ceylon Spinel - {(Math.random() * 4 + 1).toFixed(2)} cts</h3>
                  <p className="text-sm text-gray-600 mb-3">Natural Ceylon</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">
                      ${(Math.random() * 18000 + 8000).toLocaleString()}
                    </span>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm">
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
        </section>
      </div>
    </div>
  );
}