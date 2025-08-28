import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import Navigation from "@/components/navigation";
import garnetImage from "@assets/ceylon_garnet_menu_1755998665738.webp";

export default function CeylonGarnet() {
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
          <span className="text-gray-900">Ceylon Garnet</span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Image */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <img 
                src={garnetImage} 
                alt="Ceylon Garnet Natural"
                className="w-full h-auto object-contain"
                data-testid="garnet-hero-image"
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2" data-testid="garnet-title">
                Ceylon Garnet – Natural
              </h1>
              <p className="text-xl text-gray-600 mb-6" data-testid="garnet-subtitle">
                Premium quality natural Ceylon Garnet from Sri Lanka
              </p>
            </div>

            <div className="prose prose-lg text-gray-700 space-y-4">
              <p>
                Ceylon Garnet displays a magnificent spectrum of rich, warm colors from deep burgundy reds to vibrant oranges and golden yellows. This diverse gemstone family offers exceptional brilliance and fire, making each specimen a unique treasure from the gem-rich island of Sri Lanka.
              </p>
              
              <p>
                Sri Lanka is renowned for producing some of the world's finest garnet varieties, including the highly prized spessartite and almandine garnets. The island's unique geological conditions create garnets with exceptional clarity, intense coloration, and remarkable optical properties.
              </p>
              
              <p>
                The formation of Ceylon garnet occurs in metamorphic rocks where aluminum and silicate minerals crystallize under specific pressure and temperature conditions. This process creates the distinctive crystal structure and brilliant colors that make Ceylon garnets so highly valued.
              </p>
              
              <p>
                Ceylon Garnet ranks 6.5-7.5 on the Mohs hardness scale, providing good durability for jewelry applications. The stone's high refractive index creates exceptional brilliance and fire, often rivaling more expensive gemstones in their optical beauty.
              </p>
              
              <p>
                The cutting of Ceylon garnet requires careful consideration of the stone's crystal structure and color distribution. Master cutters work to maximize the garnet's natural brilliance while preserving the most intense color zones for maximum impact.
              </p>
              
              <p>
                European collectors appreciate Ceylon garnet for its excellent value and stunning beauty. These gems offer exceptional quality at accessible prices, making them perfect for both fine jewelry and serious gemstone collections.
              </p>
            </div>
          </div>
        </div>

        {/* About Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8" data-testid="about-garnet-title">
            About Ceylon Garnet
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Cutting Process</h3>
              <p className="text-gray-700">
                Garnet cutting focuses on maximizing the stone's exceptional brilliance and fire. Mixed cuts and brilliant cuts are popular to showcase the garnet's natural optical properties.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Gemstone Type</h3>
              <p className="text-gray-700">
                Ceylon Garnet is a silicate mineral group with various species. It ranks 6.5-7.5 on the Mohs hardness scale and exhibits high refractive index and dispersion.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Popular Shapes</h3>
              <p className="text-gray-700">
                Round and oval cuts are favored for garnet to maximize brilliance. Cushion cuts and emerald cuts are also popular for their elegant appearance and excellent light return.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Ethical Mining</h3>
              <p className="text-gray-700">
                Our Ceylon garnets are responsibly sourced from traditional mining operations in Sri Lanka, supporting local communities and sustainable mining practices.
              </p>
            </div>
          </div>
        </section>

        {/* Gem Collection Section */}
        <section>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900" data-testid="collection-title">
              Ceylon Garnet Collection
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
                  <span className="text-gray-500">Garnet {item}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Ceylon Garnet - {(Math.random() * 8 + 3).toFixed(2)} cts</h3>
                  <p className="text-sm text-gray-600 mb-3">Natural Ceylon</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">
                      ${(Math.random() * 4500 + 2500).toLocaleString()}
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