import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import Navigation from "@/components/navigation";
import kornerupineImage from "@assets/ceylon_kornerupine_menu_resized_1756000267995.webp";

export default function CeylonKornerupine() {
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
          <span className="text-gray-900">Ceylon Kornerupine</span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Image */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <img 
                src={kornerupineImage} 
                alt="Ceylon Kornerupine Natural"
                className="w-full h-auto object-contain"
                data-testid="kornerupine-hero-image"
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2" data-testid="kornerupine-title">
                Ceylon Kornerupine – Natural
              </h1>
              <p className="text-xl text-gray-600 mb-6" data-testid="kornerupine-subtitle">
                Premium quality natural Ceylon Kornerupine from Sri Lanka
              </p>
            </div>

            <div className="prose prose-lg text-gray-700 space-y-4">
              <p>
                Ceylon Kornerupine represents one of the most exotic and rare gemstones available to collectors, displaying beautiful green to yellowish-green colors with exceptional pleochroism. This extraordinary magnesium aluminum borosilicate mineral is so rare that gem-quality specimens are treasured by serious collectors worldwide.
              </p>
              
              <p>
                Sri Lanka is one of the very few locations that produce gem-quality kornerupine, making Ceylon specimens exceptionally valuable and scientifically significant. The island's unique metamorphic environments create the specific conditions necessary for this rare mineral's formation.
              </p>
              
              <p>
                The formation of Ceylon kornerupine occurs under high-grade metamorphic conditions where boron-rich environments interact with magnesium and aluminum-bearing rocks. This extremely rare geological process results in one of the world's most unusual gemstone species.
              </p>
              
              <p>
                Ceylon Kornerupine ranks 6.5-7 on the Mohs hardness scale, providing adequate durability for careful jewelry use. However, due to its extreme rarity, most kornerupine specimens are primarily valued by collectors and mineral enthusiasts rather than for commercial jewelry.
              </p>
              
              <p>
                The cutting of Ceylon kornerupine requires exceptional expertise due to the mineral's strong pleochroism and rarity. Each stone must be oriented carefully to showcase the best color while preserving maximum weight from these precious specimens.
              </p>
              
              <p>
                European collectors consider Ceylon kornerupine to be among the ultimate rare gem species, representing both exceptional beauty and extreme scarcity. These specimens are often featured in advanced mineral collections and gemological museums.
              </p>
            </div>
          </div>
        </div>

        {/* About Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8" data-testid="about-kornerupine-title">
            About Ceylon Kornerupine
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Cutting Process</h3>
              <p className="text-gray-700">
                Kornerupine cutting requires exceptional skill to manage strong pleochroism and maximize the stone's rare beauty while preserving precious weight from limited rough material.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Gemstone Type</h3>
              <p className="text-gray-700">
                Ceylon Kornerupine is a magnesium aluminum borosilicate mineral ranking 6.5-7 on the Mohs hardness scale. It represents one of the rarest gem species on Earth.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Popular Shapes</h3>
              <p className="text-gray-700">
                Kornerupine is typically cut in shapes that preserve maximum weight, with oval and cushion cuts being preferred to showcase the stone's unique green color.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Ethical Mining</h3>
              <p className="text-gray-700">
                Our Ceylon kornerupines are ethically sourced from traditional mining operations in Sri Lanka, with each specimen carefully documented for scientific and collecting purposes.
              </p>
            </div>
          </div>
        </section>

        {/* Gem Collection Section */}
        <section>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900" data-testid="collection-title">
              Ceylon Kornerupine Collection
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
                  <span className="text-gray-500">Kornerupine {item}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Ceylon Kornerupine - {(Math.random() * 3 + 1).toFixed(2)} cts</h3>
                  <p className="text-sm text-gray-600 mb-3">Natural Ceylon - Collector Grade</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">
                      ${(Math.random() * 20000 + 15000).toLocaleString()}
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
            <p className="text-gray-600 italic">Extremely rare - Limited availability for serious collectors</p>
          </div>
        </section>
      </div>
    </div>
  );
}