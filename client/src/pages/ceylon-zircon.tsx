import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import Navigation from "@/components/navigation";
import zirconImage from "@assets/ceylon_zircon_menu_1755999968402.webp";

export default function CeylonZircon() {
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
          <span className="text-gray-900">Ceylon Zircon</span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Image */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <img 
                src={zirconImage} 
                alt="Ceylon Zircon Natural"
                className="w-full h-auto object-contain"
                data-testid="zircon-hero-image"
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2" data-testid="zircon-title">
                Ceylon Zircon – Natural
              </h1>
              <p className="text-xl text-gray-600 mb-6" data-testid="zircon-subtitle">
                Premium quality natural Ceylon Zircon from Sri Lanka
              </p>
            </div>

            <div className="prose prose-lg text-gray-700 space-y-4">
              <p>
                Ceylon Zircon displays exceptional brilliance and fire that rivals diamond, showcasing stunning colors from colorless to golden yellow, blue, and reddish-brown. This ancient mineral, among the oldest on Earth, combines remarkable optical properties with fascinating geological history.
              </p>
              
              <p>
                Sri Lanka produces some of the world's finest zircon specimens, particularly the highly prized blue and colorless varieties. The island's alluvial deposits yield zircons with exceptional clarity and brilliant cut quality that showcase the mineral's outstanding optical properties.
              </p>
              
              <p>
                The formation of Ceylon zircon spans billions of years, with some crystals containing inclusions that provide insights into Earth's earliest geological processes. This ancient heritage makes each zircon specimen a window into our planet's primordial history.
              </p>
              
              <p>
                Ceylon Zircon ranks 7.5 on the Mohs hardness scale, providing excellent durability for jewelry applications. The stone's exceptionally high refractive index and strong dispersion create brilliant fire and scintillation that often surpasses more expensive gemstones.
              </p>
              
              <p>
                The cutting of Ceylon zircon requires careful attention to the stone's high refractive index and dispersion. Master cutters orient each stone to maximize its natural fire and brilliance, creating gems that showcase zircon's remarkable optical performance.
              </p>
              
              <p>
                European collectors value Ceylon zircon for its exceptional beauty and accessible pricing. These gems offer diamond-like brilliance at a fraction of the cost, making them excellent choices for those seeking maximum optical impact and value.
              </p>
            </div>
          </div>
        </div>

        {/* About Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8" data-testid="about-zircon-title">
            About Ceylon Zircon
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Cutting Process</h3>
              <p className="text-gray-700">
                Zircon cutting focuses on maximizing the stone's exceptional brilliance and fire. Precision cutting utilizes zircon's high refractive index to create maximum light return.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Gemstone Type</h3>
              <p className="text-gray-700">
                Ceylon Zircon is zirconium silicate ranking 7.5 on the Mohs hardness scale. It exhibits exceptional brilliance, high dispersion, and strong adamantine luster.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Popular Shapes</h3>
              <p className="text-gray-700">
                Round brilliant cuts maximize zircon's fire and scintillation. Emerald cuts showcase clarity, while oval and cushion cuts offer elegant proportions with excellent light return.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Ethical Mining</h3>
              <p className="text-gray-700">
                Our Ceylon zircons are ethically sourced from traditional alluvial mining operations in Sri Lanka, ensuring sustainable practices and fair trade conditions.
              </p>
            </div>
          </div>
        </section>

        {/* Gem Collection Section */}
        <section>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900" data-testid="collection-title">
              Ceylon Zircon Collection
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
                  <span className="text-gray-500">Zircon {item}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Ceylon Zircon - {(Math.random() * 8 + 2).toFixed(2)} cts</h3>
                  <p className="text-sm text-gray-600 mb-3">Natural Ceylon</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">
                      ${(Math.random() * 4000 + 2000).toLocaleString()}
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