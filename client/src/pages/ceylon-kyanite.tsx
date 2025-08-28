import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import Navigation from "@/components/navigation";
import kyaniteImage from "@assets/Gemini_Generated_Image_3gyrjn3gyrjn3gyr (1)_1756102637350.png";

export default function CeylonKyanite() {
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
          <span className="text-gray-900">Ceylon Kyanite</span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Image */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <img 
                src={kyaniteImage} 
                alt="Ceylon Kyanite Natural"
                className="w-full h-auto object-contain"
                data-testid="kyanite-hero-image"
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2" data-testid="kyanite-title">
                Ceylon Kyanite – Natural
              </h1>
              <p className="text-xl text-gray-600 mb-6" data-testid="kyanite-subtitle">
                Premium quality natural Ceylon Kyanite from Sri Lanka
              </p>
            </div>

            <div className="prose prose-lg text-gray-700 space-y-4">
              <p>
                Ceylon Kyanite displays stunning sapphire-blue colors with remarkable clarity and distinctive crystalline structure, creating one of the most visually striking aluminum silicate minerals available. This unique gemstone combines beautiful color with fascinating physical properties that make it highly prized by collectors.
              </p>
              
              <p>
                Sri Lanka produces exceptional kyanite specimens with superior transparency and intense blue coloration that rivals fine sapphire. The island's high-grade metamorphic environments create ideal conditions for kyanite formation with minimal inclusions and excellent crystal development.
              </p>
              
              <p>
                The formation of Ceylon kyanite occurs under high-pressure metamorphic conditions where aluminum-rich sedimentary rocks are transformed into this distinctive mineral. The specific geological processes create kyanite with exceptional optical properties and crystalline perfection.
              </p>
              
              <p>
                Ceylon Kyanite has a unique property of variable hardness, ranging from 4.5-5 parallel to the crystal and 6.5-7 perpendicular to it. This anisotropic hardness, combined with perfect cleavage, requires exceptional skill in cutting and handling these precious specimens.
              </p>
              
              <p>
                The cutting of Ceylon kyanite presents unique challenges due to its variable hardness and perfect cleavage. Master cutters must orient each stone carefully to maximize beauty while working within the constraints of the mineral's directional properties.
              </p>
              
              <p>
                European collectors value Ceylon kyanite for its sapphire-like blue color and unique mineralogical properties. These specimens offer exceptional beauty combined with fascinating physical characteristics that make them standout pieces in advanced mineral collections.
              </p>
            </div>
          </div>
        </div>

        {/* About Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8" data-testid="about-kyanite-title">
            About Ceylon Kyanite
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Cutting Process</h3>
              <p className="text-gray-700">
                Kyanite cutting requires exceptional expertise to manage the mineral's variable hardness and perfect cleavage. Orientation is critical for successful cutting.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Gemstone Type</h3>
              <p className="text-gray-700">
                Ceylon Kyanite is aluminum silicate with variable hardness (4.5-7 depending on direction). It exhibits perfect cleavage and distinctive blue coloration.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Popular Shapes</h3>
              <p className="text-gray-700">
                Kyanite is often cut in elongated shapes that follow the crystal's natural structure. Oval and rectangular cuts showcase the stone's blue color effectively.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Ethical Mining</h3>
              <p className="text-gray-700">
                Our Ceylon kyanites are ethically sourced from responsible mining operations in Sri Lanka, ensuring sustainable practices and supporting traditional mining communities.
              </p>
            </div>
          </div>
        </section>

        {/* Gem Collection Section */}
        <section>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900" data-testid="collection-title">
              Ceylon Kyanite Collection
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
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-square bg-gray-100 flex items-center justify-center">
                  <span className="text-gray-500">Kyanite {item}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Ceylon Kyanite - {(Math.random() * 6 + 3).toFixed(2)} cts</h3>
                  <p className="text-sm text-gray-600 mb-3">Natural Ceylon</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">
                      ${(Math.random() * 2500 + 1000).toLocaleString()}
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