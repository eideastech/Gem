import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import Navigation from "@/components/navigation";
import sapphirineImage from "@assets/ceylon_sapphirine_menu_1755999695511.webp";

export default function CeylonSapphirine() {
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
          <span className="text-gray-900">Ceylon Sapphirine</span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Image */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <img 
                src={sapphirineImage} 
                alt="Ceylon Sapphirine Natural"
                className="w-full h-auto object-contain"
                data-testid="sapphirine-hero-image"
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2" data-testid="sapphirine-title">
                Ceylon Sapphirine – Natural
              </h1>
              <p className="text-xl text-gray-600 mb-6" data-testid="sapphirine-subtitle">
                Premium quality natural Ceylon Sapphirine from Sri Lanka
              </p>
            </div>

            <div className="prose prose-lg text-gray-700 space-y-4">
              <p>
                Ceylon Sapphirine represents one of the rarest and most coveted gemstones on Earth, displaying stunning blue hues reminiscent of fine sapphire but with its own unique character. This extraordinary magnesium aluminum silicate mineral is so rare that gem-quality specimens are considered among the most precious finds in the gemstone world.
              </p>
              
              <p>
                Sri Lanka is one of the very few locations worldwide that produces gem-quality sapphirine, making Ceylon specimens exceptionally valuable to collectors and connoisseurs. The island's unique high-grade metamorphic environments create the specific conditions necessary for sapphirine formation.
              </p>
              
              <p>
                The formation of Ceylon sapphirine occurs under extreme metamorphic conditions where magnesium and aluminum-rich rocks are subjected to intense heat and pressure. This rare geological process creates gems with extraordinary beauty and scientific significance.
              </p>
              
              <p>
                Ceylon Sapphirine ranks 7.5 on the Mohs hardness scale, providing good durability for careful jewelry use. However, due to its extreme rarity, most sapphirine specimens are treasured by collectors rather than set into jewelry pieces.
              </p>
              
              <p>
                The cutting of Ceylon sapphirine requires exceptional expertise and is typically performed by only the most skilled master cutters. Each stone is cut to maximize its beauty while preserving as much weight as possible due to the mineral's incredible scarcity.
              </p>
              
              <p>
                European collectors consider Ceylon sapphirine to be the ultimate collector's gem, representing both exceptional beauty and geological rarity. These specimens are often featured in museum collections and serious private collections of rare minerals.
              </p>
            </div>
          </div>
        </div>

        {/* About Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8" data-testid="about-sapphirine-title">
            About Ceylon Sapphirine
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Cutting Process</h3>
              <p className="text-gray-700">
                Sapphirine cutting is performed with extreme care to preserve maximum weight while showcasing the stone's rare beauty. Only master cutters work with this precious material.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Gemstone Type</h3>
              <p className="text-gray-700">
                Ceylon Sapphirine is a magnesium aluminum silicate mineral ranking 7.5 on the Mohs hardness scale. It represents one of the rarest gem materials on Earth.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Popular Shapes</h3>
              <p className="text-gray-700">
                Sapphirine is typically cut to preserve maximum weight, with oval and cushion cuts being preferred. Each cut stone is essentially unique due to the mineral's rarity.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Ethical Mining</h3>
              <p className="text-gray-700">
                Our Ceylon sapphirines are ethically sourced from traditional mining operations in Sri Lanka, with each specimen carefully documented and authenticated for collectors.
              </p>
            </div>
          </div>
        </section>

        {/* Gem Collection Section */}
        <section>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900" data-testid="collection-title">
              Ceylon Sapphirine Collection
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
            {[1, 2].map((item) => (
              <div key={item} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-square bg-gray-100 flex items-center justify-center">
                  <span className="text-gray-500">Sapphirine {item}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Ceylon Sapphirine - {(Math.random() * 2 + 0.5).toFixed(2)} cts</h3>
                  <p className="text-sm text-gray-600 mb-3">Natural Ceylon - Museum Quality</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">
                      ${(Math.random() * 50000 + 25000).toLocaleString()}
                    </span>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm">
                      Inquire
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          <div className="text-center py-8">
            <p className="text-gray-600 italic">Extremely limited availability - Contact us for rare specimens</p>
          </div>
        </section>
      </div>
    </div>
  );
}