import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import Navigation from "@/components/navigation";
import topazImage from "@assets/ceylon_topaz_menu_resized_1755999404353.webp";

export default function CeylonTopaz() {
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
          <span className="text-gray-900">Ceylon Topaz</span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Image */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <img 
                src={topazImage} 
                alt="Ceylon Topaz Natural"
                className="w-full h-auto object-contain"
                data-testid="topaz-hero-image"
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2" data-testid="topaz-title">
                Ceylon Topaz – Natural
              </h1>
              <p className="text-xl text-gray-600 mb-6" data-testid="topaz-subtitle">
                Premium quality natural Ceylon Topaz from Sri Lanka
              </p>
            </div>

            <div className="prose prose-lg text-gray-700 space-y-4">
              <p>
                Ceylon Topaz showcases exceptional brilliance and a remarkable range of colors from colorless to golden yellow, creating gems of outstanding beauty and optical performance. This magnificent aluminum silicate mineral combines superior hardness with exceptional clarity and fire.
              </p>
              
              <p>
                Sri Lanka produces some of the world's finest topaz specimens, particularly the highly prized colorless variety that rivals diamond in brilliance. The island's pegmatite deposits yield topaz with exceptional transparency and minimal inclusions, making them perfect for fine jewelry applications.
              </p>
              
              <p>
                The formation of Ceylon topaz occurs in granite pegmatites and rhyolite cavities where fluorine-rich solutions crystallize under specific conditions. This process creates gems with outstanding optical properties and the exceptional hardness that makes topaz so valued.
              </p>
              
              <p>
                Ceylon Topaz ranks 8 on the Mohs hardness scale, providing excellent durability for all jewelry applications. The stone's high refractive index and exceptional dispersion create brilliant fire and scintillation that rivals more expensive gemstones.
              </p>
              
              <p>
                The cutting of Ceylon topaz takes advantage of the stone's perfect cleavage and excellent hardness. Master cutters can create precise, well-proportioned gems that maximize the topaz's natural brilliance and fire while maintaining structural integrity.
              </p>
              
              <p>
                European collectors particularly value Ceylon topaz for its exceptional quality and excellent value proposition. These gems offer superior optical properties at accessible prices, making them perfect for both everyday wear and special occasions.
              </p>
            </div>
          </div>
        </div>

        {/* About Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8" data-testid="about-topaz-title">
            About Ceylon Topaz
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Cutting Process</h3>
              <p className="text-gray-700">
                Topaz cutting utilizes the stone's excellent hardness and perfect cleavage to create precisely faceted gems with maximum brilliance and fire.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Gemstone Type</h3>
              <p className="text-gray-700">
                Ceylon Topaz is an aluminum silicate fluoride mineral that ranks 8 on the Mohs hardness scale. It exhibits high refractive index and excellent dispersion.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Popular Shapes</h3>
              <p className="text-gray-700">
                Emerald cuts showcase topaz's clarity, while brilliant cuts maximize fire and scintillation. Oval and cushion cuts are also popular for their elegant proportions.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Ethical Mining</h3>
              <p className="text-gray-700">
                Our Ceylon topaz specimens are ethically sourced from responsible mining operations in Sri Lanka, ensuring sustainable practices and fair trade conditions.
              </p>
            </div>
          </div>
        </section>

        {/* Gem Collection Section */}
        <section>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900" data-testid="collection-title">
              Ceylon Topaz Collection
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
                  <span className="text-gray-500">Topaz {item}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Ceylon Topaz - {(Math.random() * 15 + 5).toFixed(2)} cts</h3>
                  <p className="text-sm text-gray-600 mb-3">Natural Ceylon</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">
                      ${(Math.random() * 2800 + 1400).toLocaleString()}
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