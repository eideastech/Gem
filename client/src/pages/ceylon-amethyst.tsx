import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import amethystImage from "@assets/ChatGPT Image Aug 24, 2025, 06_45_01 AM_1755998145494.png";

// Amethyst Color Variations for Slider
import deepPurpleAmethystImage from "@assets/ChatGPT Image Aug 24, 2025, 06_45_01 AM_1755998145494.png";
import lavenderAmethystImage from "@assets/ChatGPT Image Aug 24, 2025, 06_45_01 AM_1755998145494.png";
import royalPurpleAmethystImage from "@assets/ChatGPT Image Aug 24, 2025, 06_45_01 AM_1755998145494.png";

export default function CeylonAmethyst() {
  const { t } = useTranslation();
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb Navigation */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
            <span className="text-gray-400">›</span>
            <span className="hover:text-blue-600 transition-colors cursor-pointer">Ceylon Gemstones</span>
            <span className="text-gray-400">›</span>
            <span className="text-gray-900 font-medium">Ceylon Amethyst</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Image */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <img 
                src={amethystImage} 
                alt="Ceylon Amethyst Natural"
                className="w-full h-auto object-contain"
                data-testid="amethyst-hero-image"
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2" data-testid="amethyst-title">
                Ceylon Amethyst – Natural
              </h1>
              <p className="text-xl text-gray-600 mb-6" data-testid="amethyst-subtitle">
                Premium quality natural Ceylon Amethyst from Sri Lanka
              </p>
            </div>

            <div className="prose prose-lg text-gray-700 space-y-4">
              <p>
                Ceylon Amethyst represents the pinnacle of purple quartz beauty, displaying exceptional clarity and rich violet hues that have captivated civilizations for millennia. This regal gemstone combines spiritual significance with stunning natural beauty, making it one of the most treasured varieties of quartz.
              </p>
              
              <p>
                Sri Lanka produces some of the world's finest amethyst specimens, known for their superior clarity and deep, even coloration. The island's unique geological conditions create amethysts with minimal inclusions and exceptional transparency, setting them apart from specimens found elsewhere.
              </p>
              
              <p>
                The formation of Ceylon amethyst occurs in hydrothermal veins and cavities within volcanic rocks, where silicon dioxide crystallizes in the presence of iron impurities. This natural process creates the distinctive purple coloration that ranges from pale lavender to deep royal purple.
              </p>
              
              <p>
                Ceylon Amethyst ranks 7 on the Mohs hardness scale, providing excellent durability for jewelry applications. The stone's excellent transparency and ability to take a high polish make it perfect for both traditional and contemporary jewelry designs.
              </p>
              
              <p>
                The cutting of Ceylon amethyst allows for maximum creativity due to the stone's excellent clarity and consistent color distribution. Master cutters can create large, impressive gems that showcase the amethyst's natural beauty and brilliance.
              </p>
              
              <p>
                European collectors particularly value Ceylon amethyst for its exceptional quality and historical significance. These gems have been associated with royalty and spirituality throughout history, making them highly sought after for both their beauty and symbolic meaning.
              </p>
            </div>
          </div>
        </div>

        {/* About Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8" data-testid="about-amethyst-title">
            About Ceylon Amethyst
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Cutting Process</h3>
              <p className="text-gray-700">
                Amethyst's excellent clarity and hardness allow for precise faceting in various cuts, from classic emerald cuts to modern designer shapes that maximize brilliance.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Gemstone Type</h3>
              <p className="text-gray-700">
                Ceylon Amethyst is a variety of quartz colored by iron impurities. It ranks 7 on the Mohs hardness scale and exhibits excellent transparency.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Popular Shapes</h3>
              <p className="text-gray-700">
                Emerald cuts showcase amethyst's clarity, while round and oval cuts maximize brilliance. Large statement pieces are also popular due to the stone's affordability in larger sizes.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Ethical Mining</h3>
              <p className="text-gray-700">
                Our Ceylon amethysts are responsibly sourced from traditional mining operations in Sri Lanka, ensuring sustainable practices and fair trade conditions.
              </p>
            </div>
          </div>
        </section>

        {/* Amethyst Varieties Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Amethyst Color Grades</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Deep Purple</h3>
              <p className="text-gray-700">
                The most prized grade featuring rich, deep purple color with excellent saturation and minimal color zoning.
              </p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Medium Purple</h3>
              <p className="text-gray-700">
                Beautiful medium-toned specimens with good color saturation, offering excellent value and versatility for jewelry.
              </p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Light Lavender</h3>
              <p className="text-gray-700">
                Delicate pale purple varieties with subtle beauty, perfect for those who prefer understated elegance.
              </p>
            </div>
          </div>
        </section>

        {/* Gem Collection Section */}
        <section>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900" data-testid="collection-title">
              Ceylon Amethyst Collection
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
                  <span className="text-gray-500">Amethyst {item}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Ceylon Amethyst - {(Math.random() * 15 + 5).toFixed(2)} cts</h3>
                  <p className="text-sm text-gray-600 mb-3">Natural Ceylon</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">
                      ${(Math.random() * 3000 + 1500).toLocaleString()}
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