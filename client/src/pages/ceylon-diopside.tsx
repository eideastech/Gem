import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import Navigation from "@/components/navigation";
import diopsideImage from "@assets/ChatGPT Image Aug 25, 2025, 11_45_55 AM_1756102588132.png";

export default function CeylonDiopside() {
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
          <span className="text-gray-900">Ceylon Diopside</span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Image */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <img 
                src={diopsideImage} 
                alt="Ceylon Diopside Natural"
                className="w-full h-auto object-contain"
                data-testid="diopside-hero-image"
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2" data-testid="diopside-title">
                Ceylon Diopside – Natural
              </h1>
              <p className="text-xl text-gray-600 mb-6" data-testid="diopside-subtitle">
                Premium quality natural Ceylon Diopside from Sri Lanka
              </p>
            </div>

            <div className="prose prose-lg text-gray-700 space-y-4">
              <p>
                Ceylon Diopside showcases vibrant green colors that rival the finest emeralds, displaying exceptional clarity and brilliance that make this calcium magnesium silicate mineral a true treasure among collectors. The stone's intense green saturation combined with excellent transparency creates gems of remarkable beauty.
              </p>
              
              <p>
                Sri Lanka produces some of the world's finest diopside specimens, particularly the chrome-rich variety that displays intense emerald-green coloration. The island's metamorphic rock formations provide ideal conditions for diopside crystallization with superior optical properties.
              </p>
              
              <p>
                The formation of Ceylon diopside occurs in metamorphic environments where calcium and magnesium-rich rocks are transformed under high temperature and pressure. Chrome inclusions in some varieties create the intense green color that makes Ceylon diopside so highly prized.
              </p>
              
              <p>
                Ceylon Diopside ranks 5.5-6.5 on the Mohs hardness scale, requiring careful handling but providing adequate durability for collectors and occasional jewelry use. The stone's excellent clarity and intense color make it highly valued by those seeking emerald-like beauty at accessible prices.
              </p>
              
              <p>
                The cutting of Ceylon diopside requires careful consideration of the mineral's moderate hardness and perfect cleavage. Skilled cutters work to maximize the stone's brilliant green color while maintaining structural integrity and optimal proportions.
              </p>
              
              <p>
                European collectors appreciate Ceylon diopside for its exceptional green color and excellent value compared to emerald. These gems offer emerald-like beauty with superior clarity, making them excellent choices for collectors seeking intense green gemstones.
              </p>
            </div>
          </div>
        </div>

        {/* About Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8" data-testid="about-diopside-title">
            About Ceylon Diopside
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Cutting Process</h3>
              <p className="text-gray-700">
                Diopside cutting requires careful attention to the mineral's perfect cleavage and moderate hardness. Precision cutting maximizes the intense green color and clarity.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Gemstone Type</h3>
              <p className="text-gray-700">
                Ceylon Diopside is calcium magnesium silicate ranking 5.5-6.5 on the Mohs hardness scale. Chrome-bearing varieties display exceptional green coloration.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Popular Shapes</h3>
              <p className="text-gray-700">
                Oval and emerald cuts are favored for diopside to showcase the intense green color. Round cuts maximize brilliance while cushion cuts offer elegant proportions.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Ethical Mining</h3>
              <p className="text-gray-700">
                Our Ceylon diopsides are responsibly sourced from traditional mining operations in Sri Lanka, ensuring sustainable practices and supporting local communities.
              </p>
            </div>
          </div>
        </section>

        {/* Gem Collection Section */}
        <section>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900" data-testid="collection-title">
              Ceylon Diopside Collection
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
                  <span className="text-gray-500">Diopside {item}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Ceylon Diopside - {(Math.random() * 5 + 2).toFixed(2)} cts</h3>
                  <p className="text-sm text-gray-600 mb-3">Natural Ceylon</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">
                      ${(Math.random() * 2800 + 1200).toLocaleString()}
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