import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import Navigation from "@/components/navigation";
import alexandriteImage from "@assets/ceylon_alexandrite_equal_1755968020895.webp";

export default function CeylonAlexandrite() {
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
          <span className="text-gray-900">Ceylon Alexandrite</span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Image */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <img 
                src={alexandriteImage} 
                alt="Ceylon Alexandrite Natural"
                className="w-full h-auto object-contain"
                data-testid="alexandrite-hero-image"
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2" data-testid="alexandrite-title">
                Ceylon Alexandrite – Natural
              </h1>
              <p className="text-xl text-gray-600 mb-6" data-testid="alexandrite-subtitle">
                Premium quality natural Ceylon Alexandrite from Sri Lanka
              </p>
            </div>

            <div className="prose prose-lg text-gray-700 space-y-4">
              <p>
                Ceylon Alexandrite represents one of nature's most fascinating optical phenomena, displaying remarkable color-changing properties that have amazed gemstone enthusiasts for generations. This extraordinary chrysoberyl variety exhibits dramatic color shifts from green in daylight to purplish-red under incandescent light.
              </p>
              
              <p>
                Sri Lanka's ancient gem-bearing gravels produce some of the world's finest alexandrite specimens, known for their exceptional clarity and pronounced color change. The island's unique geological conditions create alexandrites with superior optical properties compared to specimens from other origins.
              </p>
              
              <p>
                The remarkable color-changing phenomenon in alexandrite is caused by the presence of chromium within the crystal structure. This creates selective absorption of light wavelengths, resulting in the dramatic transformation that has earned alexandrite the poetic description "emerald by day, ruby by night."
              </p>
              
              <p>
                Ceylon Alexandrite ranks 8.5 on the Mohs hardness scale, making it exceptionally durable for jewelry applications. Its rarity and unique optical properties have made it one of the most sought-after gemstones among collectors and connoisseurs worldwide.
              </p>
              
              <p>
                The evaluation of alexandrite requires expertise in assessing not only the quality of color change but also the stone's clarity, cut precision, and overall beauty. The most prized Ceylon alexandrites display a strong, sharp color change with excellent transparency and minimal inclusions.
              </p>
              
              <p>
                For European collectors, Ceylon Alexandrite represents both aesthetic beauty and investment potential. Its extreme rarity and the increasing difficulty of finding high-quality specimens have led to consistent appreciation in market value over time.
              </p>
            </div>
          </div>
        </div>

        {/* About Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8" data-testid="about-alexandrite-title">
            About Ceylon Alexandrite
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Cutting Process</h3>
              <p className="text-gray-700">
                Alexandrite cutting requires precise orientation to maximize the color-changing effect. The cutter must carefully consider the crystal's pleochroism to achieve optimal color display in different lighting conditions.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Gemstone Type</h3>
              <p className="text-gray-700">
                Ceylon Alexandrite is a variety of chrysoberyl with chromium impurities that create its color-changing properties. It ranks 8.5 on the Mohs hardness scale, making it highly durable.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Popular Shapes</h3>
              <p className="text-gray-700">
                Oval and cushion cuts are preferred for alexandrite to maximize the color-changing effect and preserve carat weight. Round brilliant cuts are also popular for their exceptional sparkle.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Ethical Mining</h3>
              <p className="text-gray-700">
                Our Ceylon alexandrites are responsibly sourced from traditional mining operations in Sri Lanka, ensuring fair trade practices and minimal environmental impact.
              </p>
            </div>
          </div>
        </section>

        {/* Gem Collection Section */}
        <section>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900" data-testid="collection-title">
              Ceylon Alexandrite Collection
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
                  <span className="text-gray-500">Alexandrite {item}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Ceylon Alexandrite - {(Math.random() * 2 + 0.5).toFixed(2)} cts</h3>
                  <p className="text-sm text-gray-600 mb-3">Natural Ceylon</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">
                      ${(Math.random() * 80000 + 40000).toLocaleString()}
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