import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import Navigation from "@/components/navigation";
import starSapphireImage from "@assets/Gemini_Generated_Image_3gyrjn3gyrjn3gyr (1)_1756102637350.png";

export default function CeylonStarSapphire() {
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
          <span className="text-gray-900">Ceylon Star Sapphire</span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Image */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <img 
                src={starSapphireImage} 
                alt="Ceylon Star Sapphire Natural"
                className="w-full h-auto object-contain"
                data-testid="star-sapphire-hero-image"
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2" data-testid="star-sapphire-title">
                Ceylon Star Sapphire – Natural
              </h1>
              <p className="text-xl text-gray-600 mb-6" data-testid="star-sapphire-subtitle">
                Premium quality natural Ceylon Star Sapphire from Sri Lanka
              </p>
            </div>

            <div className="prose prose-lg text-gray-700 space-y-4">
              <p>
                Ceylon Star Sapphire represents one of nature's most spectacular optical phenomena, displaying a mesmerizing six-rayed star that appears to float on the stone's surface. This extraordinary asterism effect has captivated gemstone enthusiasts and collectors for millennia.
              </p>
              
              <p>
                Sri Lanka produces some of the world's most exceptional star sapphires, with specimens displaying sharp, well-defined stars against backgrounds of various colors including blue, pink, gray, and the rare golden varieties. The island's unique geological conditions create star sapphires of unmatched quality and beauty.
              </p>
              
              <p>
                The star effect, known as asterism, is created by intersecting needle-like inclusions of rutile within the corundum crystal structure. When properly cut en cabochon, these inclusions reflect light to create the distinctive six-rayed star that moves across the stone's surface.
              </p>
              
              <p>
                Ceylon Star Sapphires rank 9 on the Mohs hardness scale, making them highly durable and perfect for jewelry applications. The most prized specimens display a sharp, bright star that is perfectly centered and moves smoothly across the stone when rotated under light.
              </p>
              
              <p>
                The cutting of star sapphires requires exceptional skill and experience. The stone must be oriented precisely to maximize the asterism effect, with the cabochon cut executed to perfect proportions to achieve the sharpest and most mobile star.
              </p>
              
              <p>
                European collectors particularly value Ceylon star sapphires for their rarity and mystical beauty. These gems have been treasured throughout history for their supposed protective powers and have adorned the collections of royalty and nobility across the continent.
              </p>
            </div>
          </div>
        </div>

        {/* About Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8" data-testid="about-star-sapphire-title">
            About Ceylon Star Sapphire
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Cutting Process</h3>
              <p className="text-gray-700">
                Star sapphires must be cut en cabochon with precise orientation perpendicular to the crystal's c-axis to maximize the asterism effect. The dome height and symmetry are crucial for optimal star display.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Gemstone Type</h3>
              <p className="text-gray-700">
                Ceylon Star Sapphire is a variety of corundum containing intersecting rutile inclusions that create the six-rayed star effect. It ranks 9 on the Mohs hardness scale.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Popular Shapes</h3>
              <p className="text-gray-700">
                Oval and round cabochons are the traditional cuts for star sapphires, designed to maximize the asterism effect. The cabochon cut is essential to display the star phenomenon.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Ethical Mining</h3>
              <p className="text-gray-700">
                Our Ceylon star sapphires are ethically sourced from traditional mining operations in Sri Lanka, supporting local communities and ensuring sustainable extraction practices.
              </p>
            </div>
          </div>
        </section>

        {/* Star Varieties Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Star Sapphire Varieties</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Blue Star Sapphire</h3>
              <p className="text-gray-700">
                The most traditional and sought-after variety, displaying a sharp white star against a blue background ranging from light to deep navy blue.
              </p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Gray Star Sapphire</h3>
              <p className="text-gray-700">
                Elegant specimens with silvery-gray backgrounds that beautifully contrast with the bright white star, often displaying exceptional clarity.
              </p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Golden Star Sapphire</h3>
              <p className="text-gray-700">
                Rare and highly prized varieties displaying warm golden to honey-colored backgrounds with brilliant white stars.
              </p>
            </div>
          </div>
        </section>

        {/* Gem Collection Section */}
        <section>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900" data-testid="collection-title">
              Ceylon Star Sapphire Collection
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
                  <span className="text-gray-500">Star Sapphire {item}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Ceylon Star Sapphire - {(Math.random() * 8 + 3).toFixed(2)} cts</h3>
                  <p className="text-sm text-gray-600 mb-3">Natural Ceylon</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">
                      ${(Math.random() * 12000 + 6000).toLocaleString()}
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