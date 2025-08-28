import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import Navigation from "@/components/navigation";
import peridotImage from "@assets/ceylon_peridot_menu_resized_1755999274851.webp";

export default function CeylonPeridot() {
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
          <span className="text-gray-900">Ceylon Peridot</span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Image */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <img 
                src={peridotImage} 
                alt="Ceylon Peridot Natural"
                className="w-full h-auto object-contain"
                data-testid="peridot-hero-image"
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2" data-testid="peridot-title">
                Ceylon Peridot – Natural
              </h1>
              <p className="text-xl text-gray-600 mb-6" data-testid="peridot-subtitle">
                Premium quality natural Ceylon Peridot from Sri Lanka
              </p>
            </div>

            <div className="prose prose-lg text-gray-700 space-y-4">
              <p>
                Ceylon Peridot glows with the vibrant green of tropical rainforests, displaying fresh, lime-green hues that evoke the lush vegetation of Sri Lanka. This magnificent olivine gemstone combines exceptional clarity with an unmistakable green color that remains constant under all lighting conditions.
              </p>
              
              <p>
                Sri Lanka produces some of the world's finest peridot specimens, known for their superior clarity and intense green coloration. The island's unique geological environment creates peridots with minimal inclusions and exceptional transparency, setting them apart from specimens found elsewhere.
              </p>
              
              <p>
                The formation of Ceylon peridot occurs in igneous rocks where magnesium and iron silicate minerals crystallize under high temperature conditions. This process creates the distinctive crystal structure and brilliant green color that make Ceylon peridots so highly valued.
              </p>
              
              <p>
                Ceylon Peridot ranks 6.5-7 on the Mohs hardness scale, providing good durability for jewelry applications. The stone's high birefringence creates a sleepy, velvety appearance that is characteristic of fine peridot and highly prized by collectors.
              </p>
              
              <p>
                The cutting of Ceylon peridot requires careful consideration of the stone's crystal structure and pleochroic properties. Master cutters orient each stone to maximize the green color while minimizing any yellowish or brownish undertones.
              </p>
              
              <p>
                European markets appreciate Ceylon peridot for its unique color and exceptional quality. These gems offer a distinctive green unlike any other gemstone, making them perfect for collectors who seek truly individual and recognizable specimens.
              </p>
            </div>
          </div>
        </div>

        {/* About Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8" data-testid="about-peridot-title">
            About Ceylon Peridot
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Cutting Process</h3>
              <p className="text-gray-700">
                Peridot cutting focuses on maximizing the stone's distinctive green color and characteristic velvety luster. Various cuts showcase the peridot's unique optical properties.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Gemstone Type</h3>
              <p className="text-gray-700">
                Ceylon Peridot is olivine, a magnesium iron silicate mineral. It ranks 6.5-7 on the Mohs hardness scale and exhibits distinctive green color and high birefringence.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Popular Shapes</h3>
              <p className="text-gray-700">
                Oval and round cuts are popular for peridot to showcase its color and luster. Emerald cuts and cushion cuts are also favored for their elegant appearance.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Ethical Mining</h3>
              <p className="text-gray-700">
                Our Ceylon peridots are responsibly sourced from traditional mining operations in Sri Lanka, ensuring sustainable practices and supporting local communities.
              </p>
            </div>
          </div>
        </section>

        {/* Gem Collection Section */}
        <section>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900" data-testid="collection-title">
              Ceylon Peridot Collection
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
                  <span className="text-gray-500">Peridot {item}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Ceylon Peridot - {(Math.random() * 6 + 2).toFixed(2)} cts</h3>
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