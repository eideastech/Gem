import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import Navigation from "@/components/navigation";
import catsEyeImage from "@assets/ChatGPT Image Aug 23, 2025, 10_30_09 PM_1755968418371.png";

export default function CeylonCatsEye() {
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
          <span className="text-gray-900">Ceylon Cat's Eye</span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Image */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <img 
                src={catsEyeImage} 
                alt="Ceylon Cat's Eye Natural"
                className="w-full h-auto object-contain"
                data-testid="cats-eye-hero-image"
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2" data-testid="cats-eye-title">
                Ceylon Cat's Eye – Natural
              </h1>
              <p className="text-xl text-gray-600 mb-6" data-testid="cats-eye-subtitle">
                Premium quality natural Ceylon Cat's Eye from Sri Lanka
              </p>
            </div>

            <div className="prose prose-lg text-gray-700 space-y-4">
              <p>
                Ceylon Cat's Eye chrysoberyl represents one of the most mesmerizing optical phenomena in the gemstone world. This extraordinary gem displays a sharp, bright line of light that moves across the stone's surface, resembling the slit eye of a cat when properly cut and illuminated.
              </p>
              
              <p>
                Sri Lanka is the primary source of the world's finest cat's eye chrysoberyl, with specimens displaying exceptional clarity and a sharp, well-defined chatoyant band. The island's ancient alluvial deposits have yielded cat's eye stones that have adorned royal collections for centuries.
              </p>
              
              <p>
                The chatoyancy effect in Ceylon cat's eye is created by parallel inclusions of fine rutile needles within the chrysoberyl crystal structure. When cut en cabochon, these inclusions reflect light to create the distinctive moving band that gives the stone its mystical appearance.
              </p>
              
              <p>
                Ceylon Cat's Eye chrysoberyl ranks 8.5 on the Mohs hardness scale, making it highly durable and perfect for jewelry applications. The most prized specimens display a sharp, bright chatoyant band against a honey-colored or golden-brown background.
              </p>
              
              <p>
                The cutting of cat's eye chrysoberyl requires exceptional skill and experience. The gem must be oriented precisely to maximize the chatoyant effect, with the cabochon cut executed to perfect proportions to achieve the sharpest possible eye.
              </p>
              
              <p>
                European collectors particularly value Ceylon cat's eye for its rarity and mystical beauty. These stones have been associated with good fortune and protection throughout history, making them highly sought after for both their aesthetic appeal and cultural significance.
              </p>
            </div>
          </div>
        </div>

        {/* About Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8" data-testid="about-cats-eye-title">
            About Ceylon Cat's Eye
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Cutting Process</h3>
              <p className="text-gray-700">
                Cat's eye stones must be cut en cabochon with precise orientation parallel to the rutile inclusions to maximize the chatoyant effect. The dome height and proportions are crucial for optimal light reflection.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Gemstone Type</h3>
              <p className="text-gray-700">
                Ceylon Cat's Eye is a variety of chrysoberyl containing parallel rutile needle inclusions that create the chatoyancy effect. It ranks 8.5 on the Mohs hardness scale.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Popular Shapes</h3>
              <p className="text-gray-700">
                Oval cabochons are the traditional and most popular cut for cat's eye stones, though round cabochons are also prized. The cabochon cut is essential to display the chatoyant effect.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Ethical Mining</h3>
              <p className="text-gray-700">
                Our Ceylon cat's eye stones are ethically sourced from traditional mining operations in Sri Lanka, supporting local communities and ensuring sustainable extraction practices.
              </p>
            </div>
          </div>
        </section>

        {/* Gem Collection Section */}
        <section>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900" data-testid="collection-title">
              Ceylon Cat's Eye Collection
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
                  <span className="text-gray-500">Cat's Eye {item}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Ceylon Cat's Eye - {(Math.random() * 5 + 2).toFixed(2)} cts</h3>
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