import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import Navigation from "@/components/navigation";
import starRubyImage from "@assets/ChatGPT Image Aug 24, 2025, 06_37_38 AM_1755997670598.png";

export default function CeylonStarRuby() {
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
          <span className="text-gray-900">Ceylon Star Ruby</span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Image */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <img 
                src={starRubyImage} 
                alt="Ceylon Star Ruby Natural"
                className="w-full h-auto object-contain"
                data-testid="star-ruby-hero-image"
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2" data-testid="star-ruby-title">
                Ceylon Star Ruby – Natural
              </h1>
              <p className="text-xl text-gray-600 mb-6" data-testid="star-ruby-subtitle">
                Premium quality natural Ceylon Star Ruby from Sri Lanka
              </p>
            </div>

            <div className="prose prose-lg text-gray-700 space-y-4">
              <p>
                Ceylon Star Ruby represents the epitome of ruby magnificence, combining the passionate beauty of ruby with the mystical phenomenon of asterism. This extraordinary gemstone displays a captivating six-rayed star that appears to dance across its crimson surface when viewed under direct light.
              </p>
              
              <p>
                Sri Lanka produces some of the world's most exceptional star rubies, renowned for their intense red coloration and sharp, well-defined stars. The island's unique geological conditions create star rubies that rival the finest specimens from any origin, with superior clarity and vibrant color.
              </p>
              
              <p>
                The star effect in Ceylon star rubies is created by intersecting needle-like inclusions of rutile within the corundum crystal structure. When properly cut en cabochon, these inclusions reflect light to create the distinctive six-rayed star that moves gracefully across the stone's surface.
              </p>
              
              <p>
                Ceylon Star Rubies rank 9 on the Mohs hardness scale, ensuring exceptional durability for jewelry applications. The most prized specimens display a sharp, bright star perfectly centered on a rich red background, creating a truly mesmerizing optical display.
              </p>
              
              <p>
                The cutting of star rubies requires extraordinary expertise and precision. Master gem cutters must orient the stone perfectly to maximize both the asterism effect and the ruby's natural color, creating gems that showcase the best of both phenomena.
              </p>
              
              <p>
                European collectors particularly treasure Ceylon star rubies for their rarity and symbolic significance. These gems have been associated with passion, protection, and prosperity throughout history, making them highly coveted for both their beauty and cultural importance.
              </p>
            </div>
          </div>
        </div>

        {/* About Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8" data-testid="about-star-ruby-title">
            About Ceylon Star Ruby
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Cutting Process</h3>
              <p className="text-gray-700">
                Star rubies must be cut en cabochon with precise orientation perpendicular to the crystal's c-axis to maximize the asterism effect while preserving the ruby's intense red color.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Gemstone Type</h3>
              <p className="text-gray-700">
                Ceylon Star Ruby is a variety of corundum containing intersecting rutile inclusions that create the six-rayed star effect. It ranks 9 on the Mohs hardness scale.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Popular Shapes</h3>
              <p className="text-gray-700">
                Oval and round cabochons are the traditional cuts for star rubies, designed to maximize both the asterism effect and the ruby's brilliant red color.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Ethical Mining</h3>
              <p className="text-gray-700">
                Our Ceylon star rubies are ethically sourced from traditional mining operations in Sri Lanka, supporting local communities and ensuring sustainable practices.
              </p>
            </div>
          </div>
        </section>

        {/* Gem Collection Section */}
        <section>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900" data-testid="collection-title">
              Ceylon Star Ruby Collection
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
                  <span className="text-gray-500">Star Ruby {item}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Ceylon Star Ruby - {(Math.random() * 6 + 2).toFixed(2)} cts</h3>
                  <p className="text-sm text-gray-600 mb-3">Natural Ceylon</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">
                      ${(Math.random() * 25000 + 15000).toLocaleString()}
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