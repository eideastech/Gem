import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import Navigation from "@/components/navigation";
import ioliteImage from "@assets/ChatGPT Image Aug 25, 2025, 11_09_32 AM_1756100451429.png";

export default function CeylonIolite() {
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
          <span className="text-gray-900">Ceylon Iolite</span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Image */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <img 
                src={ioliteImage} 
                alt="Ceylon Iolite Natural"
                className="w-full h-auto object-contain"
                data-testid="iolite-hero-image"
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2" data-testid="iolite-title">
                Ceylon Iolite – Natural
              </h1>
              <p className="text-xl text-gray-600 mb-6" data-testid="iolite-subtitle">
                Premium quality natural Ceylon Iolite from Sri Lanka
              </p>
            </div>

            <div className="prose prose-lg text-gray-700 space-y-4">
              <p>
                Ceylon Iolite displays remarkable pleochroism, showing different colors when viewed from different angles - from deep violet-blue to light yellow and colorless. This fascinating optical phenomenon, combined with its beautiful violet-blue primary color, makes iolite one of the most intriguing gemstones from Sri Lanka.
              </p>
              
              <p>
                Sri Lanka produces exceptional iolite specimens with superior clarity and intense pleochroic effects. The island's metamorphic rock formations create iolites with minimal inclusions and strong color differentiation, making them highly prized by collectors who appreciate unusual optical phenomena.
              </p>
              
              <p>
                The formation of Ceylon iolite occurs in high-grade metamorphic rocks where aluminum, magnesium, and iron silicate minerals crystallize under specific pressure and temperature conditions. This process creates the unique crystal structure responsible for iolite's distinctive pleochroic properties.
              </p>
              
              <p>
                Ceylon Iolite ranks 7-7.5 on the Mohs hardness scale, providing good durability for jewelry applications. The stone's strong pleochroism requires careful orientation during cutting to achieve the most desirable color presentation in the finished gem.
              </p>
              
              <p>
                The cutting of Ceylon iolite requires exceptional skill to properly orient the crystal and showcase the best color while minimizing less desirable pleochroic directions. Master cutters must consider the stone's optical axis to create gems that display the most attractive violet-blue color.
              </p>
              
              <p>
                European markets appreciate Ceylon iolite for its unique optical properties and excellent value. Often called the "water sapphire" for its blue color, iolite offers an affordable alternative to more expensive blue gemstones while providing distinctive visual characteristics.
              </p>
            </div>
          </div>
        </div>

        {/* About Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8" data-testid="about-iolite-title">
            About Ceylon Iolite
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Cutting Process</h3>
              <p className="text-gray-700">
                Iolite cutting requires careful orientation to minimize the pleochroic effect and showcase the best blue color. The crystal's optical axis must be considered for optimal appearance.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Gemstone Type</h3>
              <p className="text-gray-700">
                Ceylon Iolite is cordierite, a magnesium aluminum silicate mineral. It ranks 7-7.5 on the Mohs hardness scale and exhibits strong pleochroism.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Popular Shapes</h3>
              <p className="text-gray-700">
                Oval and cushion cuts are popular for iolite to showcase the best color while managing pleochroism. Round cuts are also favored for their brilliance.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Ethical Mining</h3>
              <p className="text-gray-700">
                Our Ceylon iolites are responsibly sourced from traditional mining operations in Sri Lanka, ensuring sustainable practices and supporting local gem-cutting communities.
              </p>
            </div>
          </div>
        </section>

        {/* Gem Collection Section */}
        <section>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900" data-testid="collection-title">
              Ceylon Iolite Collection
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
                  <span className="text-gray-500">Iolite {item}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Ceylon Iolite - {(Math.random() * 8 + 3).toFixed(2)} cts</h3>
                  <p className="text-sm text-gray-600 mb-3">Natural Ceylon</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">
                      ${(Math.random() * 2200 + 800).toLocaleString()}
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