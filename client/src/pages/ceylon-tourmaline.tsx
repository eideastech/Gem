import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import tourmalineImage from "@assets/ChatGPT Image Aug 24, 2025, 06_42_52 AM_1755997980304.png";

// Tourmaline Color Variations for Slider
import greenTourmalineImage from "@assets/ChatGPT Image Aug 24, 2025, 06_42_52 AM_1755997980304.png";
import pinkTourmalineImage from "@assets/ChatGPT Image Aug 24, 2025, 06_42_52 AM_1755997980304.png";
import watermelonTourmalineImage from "@assets/ChatGPT Image Aug 24, 2025, 06_42_52 AM_1755997980304.png";

export default function CeylonTourmaline() {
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
            <span className="text-gray-900 font-medium">Ceylon Tourmaline</span>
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
                src={tourmalineImage} 
                alt="Ceylon Tourmaline Natural"
                className="w-full h-auto object-contain"
                data-testid="tourmaline-hero-image"
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2" data-testid="tourmaline-title">
                Ceylon Tourmaline – Natural
              </h1>
              <p className="text-xl text-gray-600 mb-6" data-testid="tourmaline-subtitle">
                Premium quality natural Ceylon Tourmaline from Sri Lanka
              </p>
            </div>

            <div className="prose prose-lg text-gray-700 space-y-4">
              <p>
                Ceylon Tourmaline showcases nature's artistic mastery through an extraordinary spectrum of colors and patterns. This remarkable gemstone family offers collectors an unparalleled variety of hues, from deep forest greens to vibrant pinks, and even the rare watermelon tourmalines with their distinctive color zoning.
              </p>
              
              <p>
                Sri Lanka's pegmatite deposits produce some of the world's most spectacular tourmaline specimens, known for their exceptional clarity and vivid coloration. The island's unique geological environment creates tourmalines with superior optical properties and remarkable color saturation.
              </p>
              
              <p>
                The formation of Ceylon tourmaline occurs in granite pegmatites and metamorphic rocks, where complex chemical processes create the wide range of colors and properties that make each stone unique. This geological diversity results in tourmalines with exceptional beauty and individual character.
              </p>
              
              <p>
                Ceylon Tourmaline ranks 7-7.5 on the Mohs hardness scale, providing excellent durability for jewelry applications. The stone's pleochroic properties create fascinating color variations when viewed from different angles, adding to its visual appeal and uniqueness.
              </p>
              
              <p>
                The cutting of Ceylon tourmaline requires expert knowledge of the stone's crystallographic properties. Skilled cutters must consider the tourmaline's pleochroism and color distribution to maximize both beauty and value in the finished gem.
              </p>
              
              <p>
                European collectors appreciate Ceylon tourmaline for its versatility and distinctive beauty. These gems offer excellent value compared to other colored gemstones while providing exceptional quality and a wide range of design possibilities for fine jewelry.
              </p>
            </div>
          </div>
        </div>

        {/* About Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8" data-testid="about-tourmaline-title">
            About Ceylon Tourmaline
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Cutting Process</h3>
              <p className="text-gray-700">
                Tourmaline cutting requires careful consideration of the stone's pleochroism and color distribution to maximize beauty while minimizing color zoning effects.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Gemstone Type</h3>
              <p className="text-gray-700">
                Ceylon Tourmaline is a complex borosilicate mineral with varied chemical compositions that create its wide range of colors. It ranks 7-7.5 on the Mohs hardness scale.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Popular Shapes</h3>
              <p className="text-gray-700">
                Emerald cuts and rectangular shapes are popular for tourmaline to showcase color, while oval and round cuts maximize brilliance and sparkle.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Ethical Mining</h3>
              <p className="text-gray-700">
                Our Ceylon tourmalines are ethically sourced from responsible mining operations in Sri Lanka, supporting local communities and environmental conservation.
              </p>
            </div>
          </div>
        </section>

        {/* Tourmaline Varieties Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Tourmaline Color Varieties</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Green Tourmaline</h3>
              <p className="text-gray-700">
                Rich forest green to mint green varieties that showcase tourmaline's classic beauty and exceptional clarity.
              </p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Pink Tourmaline</h3>
              <p className="text-gray-700">
                Delicate pink to vibrant magenta varieties that are highly prized for their feminine appeal and excellent transparency.
              </p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Watermelon Tourmaline</h3>
              <p className="text-gray-700">
                Rare bi-color specimens with pink centers and green edges, resembling watermelon slices and highly coveted by collectors.
              </p>
            </div>
          </div>
        </section>

        {/* Gem Collection Section */}
        <section>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900" data-testid="collection-title">
              Ceylon Tourmaline Collection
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
                  <span className="text-gray-500">Tourmaline {item}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Ceylon Tourmaline - {(Math.random() * 7 + 2).toFixed(2)} cts</h3>
                  <p className="text-sm text-gray-600 mb-3">Natural Ceylon</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">
                      ${(Math.random() * 8000 + 3000).toLocaleString()}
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