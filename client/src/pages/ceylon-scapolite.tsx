import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import Navigation from "@/components/navigation";
import scapoliteImage from "@assets/ceylon_scapolite_menu_1756001363832.webp";

export default function CeylonScapolite() {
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
          <span className="text-gray-900">Ceylon Scapolite</span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Image */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <img 
                src={scapoliteImage} 
                alt="Ceylon Scapolite Natural"
                className="w-full h-auto object-contain"
                data-testid="scapolite-hero-image"
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2" data-testid="scapolite-title">
                Ceylon Scapolite – Natural
              </h1>
              <p className="text-xl text-gray-600 mb-6" data-testid="scapolite-subtitle">
                Premium quality natural Ceylon Scapolite from Sri Lanka
              </p>
            </div>

            <div className="prose prose-lg text-gray-700 space-y-4">
              <p>
                Ceylon Scapolite showcases remarkable versatility in color and optical properties, ranging from colorless and yellow to vibrant violet and pink hues. This fascinating tectosilicate mineral offers collectors and gem enthusiasts a unique combination of beauty, rarity, and interesting optical phenomena.
              </p>
              
              <p>
                Sri Lanka produces exceptional scapolite specimens known for their superior clarity and intense colors, particularly the highly prized yellow and violet varieties. The island's metamorphic rock formations create ideal conditions for scapolite crystallization with minimal inclusions.
              </p>
              
              <p>
                The formation of Ceylon scapolite occurs in metamorphic environments where calcium and sodium aluminum silicate minerals crystallize under specific temperature and pressure conditions. This process creates gems with unique properties including occasional fluorescence under UV light.
              </p>
              
              <p>
                Ceylon Scapolite ranks 5.5-6 on the Mohs hardness scale, requiring careful handling but providing adequate durability for collectors and occasional jewelry use. The stone's interesting optical properties and variety of colors make it highly valued by mineral enthusiasts.
              </p>
              
              <p>
                The cutting of Ceylon scapolite requires knowledge of the mineral's crystal structure and potential cleavage planes. Skilled cutters work to maximize the stone's color and any special optical effects while maintaining structural integrity.
              </p>
              
              <p>
                European collectors appreciate Ceylon scapolite for its rarity and distinctive characteristics. These gems represent excellent examples of unusual mineral species, making them valuable additions to serious collections of rare and exotic gemstones.
              </p>
            </div>
          </div>
        </div>

        {/* About Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8" data-testid="about-scapolite-title">
            About Ceylon Scapolite
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Cutting Process</h3>
              <p className="text-gray-700">
                Scapolite cutting requires careful consideration of the mineral's moderate hardness and potential cleavage. Precision cutting maximizes color and optical effects.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Gemstone Type</h3>
              <p className="text-gray-700">
                Ceylon Scapolite is a tectosilicate mineral ranking 5.5-6 on the Mohs hardness scale. It may exhibit fluorescence and occurs in various colors.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Popular Shapes</h3>
              <p className="text-gray-700">
                Oval and cushion cuts are popular for scapolite to showcase color intensity. Emerald cuts are also favored for transparent specimens with good clarity.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Ethical Mining</h3>
              <p className="text-gray-700">
                Our Ceylon scapolites are responsibly sourced from traditional mining operations in Sri Lanka, ensuring sustainable practices and supporting local communities.
              </p>
            </div>
          </div>
        </section>

        {/* Gem Collection Section */}
        <section>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900" data-testid="collection-title">
              Ceylon Scapolite Collection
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
                  <span className="text-gray-500">Scapolite {item}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Ceylon Scapolite - {(Math.random() * 6 + 3).toFixed(2)} cts</h3>
                  <p className="text-sm text-gray-600 mb-3">Natural Ceylon</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">
                      ${(Math.random() * 3500 + 1200).toLocaleString()}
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