import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import Navigation from "@/components/navigation";
import chrysoberylImage from "@assets/ceylon_chrysoberyl_menu_final_1755999833806.webp";

export default function CeylonChrysoberyl() {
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
          <span className="text-gray-900">Ceylon Chrysoberyl</span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Image */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <img 
                src={chrysoberylImage} 
                alt="Ceylon Chrysoberyl Natural"
                className="w-full h-auto object-contain"
                data-testid="chrysoberyl-hero-image"
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2" data-testid="chrysoberyl-title">
                Ceylon Chrysoberyl – Natural
              </h1>
              <p className="text-xl text-gray-600 mb-6" data-testid="chrysoberyl-subtitle">
                Premium quality natural Ceylon Chrysoberyl from Sri Lanka
              </p>
            </div>

            <div className="prose prose-lg text-gray-700 space-y-4">
              <p>
                Ceylon Chrysoberyl represents one of the most fascinating gemstone families, ranging from golden-yellow to greenish-yellow hues with exceptional brilliance and fire. This remarkable beryllium aluminum oxide mineral showcases nature's artistry through its outstanding optical properties and rarity.
              </p>
              
              <p>
                Sri Lanka produces some of the world's finest chrysoberyl specimens, including the legendary cat's eye chrysoberyl and the color-changing alexandrite variety. The island's unique geological environment creates chrysoberyls with exceptional clarity and intense optical phenomena that are unmatched globally.
              </p>
              
              <p>
                The formation of Ceylon chrysoberyl occurs in pegmatites and metamorphic rocks where beryllium and aluminum crystallize under specific conditions. This process creates the exceptional hardness and optical properties that make chrysoberyl one of the most valued gemstone species.
              </p>
              
              <p>
                Ceylon Chrysoberyl ranks 8.5 on the Mohs hardness scale, making it one of the hardest gemstones available. This exceptional durability, combined with its brilliant luster and fire, makes chrysoberyl perfect for jewelry that will last for generations.
              </p>
              
              <p>
                The cutting of Ceylon chrysoberyl requires exceptional skill due to the stone's hardness and optical properties. Master cutters must consider the crystal's structure to maximize brilliance while preserving any chatoyancy or color-change effects when present.
              </p>
              
              <p>
                European collectors treasure Ceylon chrysoberyl for its rarity and exceptional quality. These gems represent some of the finest examples of their species, making them highly coveted by serious collectors and connoisseurs of rare gemstones.
              </p>
            </div>
          </div>
        </div>

        {/* About Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8" data-testid="about-chrysoberyl-title">
            About Ceylon Chrysoberyl
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Cutting Process</h3>
              <p className="text-gray-700">
                Chrysoberyl cutting requires exceptional expertise due to its extreme hardness. Precision is essential to maximize the stone's natural brilliance and any optical phenomena.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Gemstone Type</h3>
              <p className="text-gray-700">
                Ceylon Chrysoberyl is beryllium aluminum oxide that ranks 8.5 on the Mohs hardness scale. It exhibits exceptional brilliance and may display chatoyancy or color-change.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Popular Shapes</h3>
              <p className="text-gray-700">
                Oval and cushion cuts are favored for chrysoberyl to showcase brilliance. Cat's eye varieties are cut en cabochon to maximize the chatoyant effect.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Ethical Mining</h3>
              <p className="text-gray-700">
                Our Ceylon chrysoberyls are ethically sourced from traditional mining operations in Sri Lanka, ensuring sustainable practices and supporting local communities.
              </p>
            </div>
          </div>
        </section>

        {/* Gem Collection Section */}
        <section>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900" data-testid="collection-title">
              Ceylon Chrysoberyl Collection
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
                  <span className="text-gray-500">Chrysoberyl {item}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Ceylon Chrysoberyl - {(Math.random() * 5 + 2).toFixed(2)} cts</h3>
                  <p className="text-sm text-gray-600 mb-3">Natural Ceylon</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">
                      ${(Math.random() * 15000 + 8000).toLocaleString()}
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