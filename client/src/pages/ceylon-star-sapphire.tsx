import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import starSapphireImage from "@assets/ceylon_star_sapphire_equal_1755997508717.webp";

// Star Sapphire Hue Variations for Slider
import deepRoyalBlueStarImage from "@assets/ChatGPT Image Sep 6, 2025, 08_34_50 PM_1757171164015.webp";
import silveryGrayStarImage from "@assets/ChatGPT Image Sep 6, 2025, 08_41_29 PM_1757171582404.webp";
import violetStarImage from "@assets/ChatGPT Image Sep 6, 2025, 08_44_40 PM_1757171788372.webp";

// Product Images
import starSapphire785 from "@assets/ceylon-star-sapphire-7.85ct.jpg";
import starSapphire837 from "@assets/ceylon-star-sapphire-8.37ct.webp";
import starSapphire429 from "@assets/ceylon-star-sapphire-4.29ct.webp";
import starSapphire520 from "@assets/ceylon-star-sapphire-5.20ct.webp";

// Sample Ceylon Star Sapphire variants
const ceylonStarSapphires = [
  { id: 1, name: "Ceylon Star Sapphire - 7.85 cts", carat: "7.85", image: starSapphire785, price: "$8,450.00" },
  { id: 2, name: "Ceylon Star Sapphire - 8.37 cts", carat: "8.37", image: starSapphire837, price: "$9,200.00" },
  { id: 3, name: "Ceylon Star Sapphire - 4.29 cts", carat: "4.29", image: starSapphire429, price: "$5,150.00" },
  { id: 4, name: "Ceylon Star Sapphire - 5.20 cts", carat: "5.20", image: starSapphire520, price: "$6,300.00" },
];

export default function CeylonStarSapphire() {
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
            <span className="text-gray-900 font-medium">Ceylon Star Sapphire</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="py-4">
          {/* Top Section: Image Left, Description Right */}
          <div className="flex flex-col lg:flex-row gap-6 items-start">
            {/* Left Column: Image and Description */}
            <div className="lg:w-1/2">
              <img 
                src={starSapphireImage} 
                alt="Ceylon Star Sapphire"
                style={{ width: '100%', maxWidth: '500px', borderRadius: '10px', marginBottom: '20px' }}
              />
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Star Sapphires are mined primarily in the Ratnapura region of Sri Lanka. Local lapidaries employ precise cutting methods to retain the asterism and polish the dome-shaped cabochon to perfection. These gems are cherished in high-end jewelry and spiritual applications due to their symbolism of wisdom and divine guidance.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Sri Lanka ensures ethical sourcing and gem certification standards, making Star Sapphires a timeless investment for collectors and gem lovers worldwide.
                </p>
              </div>
            </div>

            {/* Right Column: Title and Description */}
            <div className="lg:w-1/2">
              <h2 className="sosna-education-title text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
                Ceylon Star Sapphire – The Celestial Gemstone
              </h2>
              <h4 className="sosna-education-subtitle text-lg md:text-xl font-semibold text-gray-700 mb-6">
                Premium quality natural Ceylon Star Sapphire from Sri Lanka
              </h4>
              <div className="sosna-education-content space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Star Sapphires are famous for their unique optical phenomenon—asterism—a star-like pattern that appears on the surface when exposed to direct light. This effect is caused by needle-like inclusions of rutile, making each gem uniquely captivating.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Sri Lanka is one of the world's leading sources of natural Star Sapphires, offering deep blue, violet, and gray-toned stones with strong, centered stars. These rare gems are prized for their mystical appeal and durability.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The cutting of star sapphires requires exceptional skill and experience. The stone must be oriented precisely to maximize the asterism effect, with the cabochon cut executed to perfect proportions to achieve the sharpest and most mobile star.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  European collectors particularly value Ceylon star sapphires for their rarity and mystical beauty. These gems have been treasured throughout history for their supposed protective powers and have adorned the collections of royalty and nobility across the continent.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Star Sapphire Hues Section */}
        <div className="py-0 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="text-center mb-0 pt-2">
              <h2 className="sosna-education-heading text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Star Sapphire by Hue
              </h2>
            </div>
            {/* Single Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              <div className="text-center">
                <img 
                  src={deepRoyalBlueStarImage}
                  alt="Deep Royal Blue Star"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Deep Royal Blue</h4>
              </div>

              <div className="text-center">
                <img 
                  src={silveryGrayStarImage}
                  alt="Silvery Gray Star"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Silvery Gray</h4>
              </div>

              <div className="text-center">
                <img 
                  src={violetStarImage}
                  alt="Violet Star"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Violet Star</h4>
              </div>
            </div>
          </div>
        </div>

        {/* About Section */}
        <section className="mb-16 py-12 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
          </div>
        </section>

        {/* Star Varieties Section */}
        <section className="mb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
          </div>
        </section>

        {/* Gem Collection Section */}
        <section>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

          {/* Star Sapphire Collection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {ceylonStarSapphires.map((sapphire) => (
              <div key={sapphire.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow" data-testid={`gem-card-${sapphire.id}`}>
                <div className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
                  <img 
                    src={sapphire.image} 
                    alt={sapphire.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">{sapphire.name}</h3>
                  <p className="text-sm text-gray-600 mb-3">Natural Ceylon</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">
                      {sapphire.price}
                    </span>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm" data-testid={`buy-now-${sapphire.id}`}>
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
          </div>
        </section>
      </div>
    </div>
  );
}