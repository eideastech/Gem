import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import Navigation from "@/components/navigation";
import sinhaliteImage from "@assets/ceylon_sinhalite_menu_resized_1756001500787.webp";

export default function CeylonSinhalite() {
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
          <span className="text-gray-900">Ceylon Sinhalite</span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Image */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <img 
                src={sinhaliteImage} 
                alt="Ceylon Sinhalite Natural"
                className="w-full h-auto object-contain"
                data-testid="sinhalite-hero-image"
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2" data-testid="sinhalite-title">
                Ceylon Sinhalite – Natural
              </h1>
              <p className="text-xl text-gray-600 mb-6" data-testid="sinhalite-subtitle">
                Premium quality natural Ceylon Sinhalite from Sri Lanka
              </p>
            </div>

            <div className="prose prose-lg text-gray-700 space-y-4">
              <p>
                Ceylon Sinhalite holds the unique distinction of being Sri Lanka's own gemstone - the only mineral species first discovered and named after the island. This extraordinary magnesium aluminum borosilicate displays beautiful yellow to brown colors and represents a true geological treasure of Ceylon's gem heritage.
              </p>
              
              <p>
                Sri Lanka remains virtually the only source of gem-quality sinhalite worldwide, making these specimens exceptionally rare and scientifically significant. Named after "Sinhala," the ancient name for Sri Lanka, this mineral embodies the island's unique geological identity.
              </p>
              
              <p>
                The formation of Ceylon sinhalite occurs under very specific metamorphic conditions unique to Sri Lanka's geological environment. This rare mineral crystallizes in boron-rich metamorphic rocks, creating one of the world's most location-specific gemstone species.
              </p>
              
              <p>
                Ceylon Sinhalite ranks 6.5-7 on the Mohs hardness scale, providing good durability for jewelry applications. However, its extreme rarity and scientific significance make most specimens highly valued by collectors and mineralogical institutions.
              </p>
              
              <p>
                The cutting of Ceylon sinhalite requires exceptional care due to the mineral's rarity and significance. Each specimen represents a piece of Sri Lankan geological heritage, making preservation and proper cutting of utmost importance.
              </p>
              
              <p>
                European collectors and mineralogical museums consider Ceylon sinhalite to be one of the most important specimens from Sri Lanka. As the island's type mineral, sinhalite represents both geological uniqueness and national gemstone heritage.
              </p>
            </div>
          </div>
        </div>

        {/* About Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8" data-testid="about-sinhalite-title">
            About Ceylon Sinhalite
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Cutting Process</h3>
              <p className="text-gray-700">
                Sinhalite cutting is performed with exceptional care to preserve these rare specimens. Each cut stone represents Sri Lanka's unique geological heritage.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Gemstone Type</h3>
              <p className="text-gray-700">
                Ceylon Sinhalite is a magnesium aluminum borosilicate mineral ranking 6.5-7 on the Mohs hardness scale. It is Sri Lanka's type mineral species.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Popular Shapes</h3>
              <p className="text-gray-700">
                Sinhalite is typically cut to preserve maximum weight and showcase its unique yellow to brown colors. Oval and cushion cuts are preferred for their elegant proportions.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Ethical Mining</h3>
              <p className="text-gray-700">
                Our Ceylon sinhalites are ethically sourced with special attention to preserving Sri Lanka's geological heritage and supporting traditional mining communities.
              </p>
            </div>
          </div>
        </section>

        {/* Gem Collection Section */}
        <section>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900" data-testid="collection-title">
              Ceylon Sinhalite Collection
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
                  <span className="text-gray-500">Sinhalite {item}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Ceylon Sinhalite - {(Math.random() * 4 + 1.5).toFixed(2)} cts</h3>
                  <p className="text-sm text-gray-600 mb-3">Natural Ceylon - Type Locality</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">
                      ${(Math.random() * 18000 + 12000).toLocaleString()}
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
            <p className="text-gray-600 italic">Sri Lanka's own gemstone - Extremely limited availability</p>
          </div>
        </section>
      </div>
    </div>
  );
}