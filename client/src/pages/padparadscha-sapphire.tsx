import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import Navigation from "@/components/navigation";
import padparadschaImage from "@assets/sapphire_converted_1755801607506.webp";

export default function PadparadschaSapphire() {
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
          <span className="text-gray-900">Padparadscha Sapphire</span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Image */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <img 
                src={padparadschaImage} 
                alt="Padparadscha Sapphire Natural"
                className="w-full h-auto object-contain"
                data-testid="padparadscha-hero-image"
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2" data-testid="padparadscha-title">
                Padparadscha Sapphire – Natural
              </h1>
              <p className="text-xl text-gray-600 mb-6" data-testid="padparadscha-subtitle">
                Premium quality natural Padparadscha Sapphire from Sri Lanka
              </p>
            </div>

            <div className="prose prose-lg text-gray-700 space-y-4">
              <p>
                Padparadscha Sapphire, the rarest and most coveted of all sapphires, derives its name from the Sinhalese word for lotus blossom. This extraordinary gemstone exhibits a unique pinkish-orange to orangish-pink hue that has captivated collectors and jewelry connoisseurs for centuries.
              </p>
              
              <p>
                Found exclusively in the gem-rich gravels of Sri Lanka, Padparadscha represents the pinnacle of corundum beauty. Its delicate color, reminiscent of a tropical sunset or the petals of a lotus flower, makes it one of the most sought-after gemstones in the world, often commanding higher prices than even the finest rubies.
              </p>
              
              <p>
                The geological conditions that create Padparadscha are incredibly specific, requiring precise trace elements of chromium and iron to achieve the perfect balance of pink and orange. This rarity, combined with its exceptional beauty, has made Padparadscha a symbol of luxury and refinement among European collectors.
              </p>
              
              <p>
                Each Padparadscha Sapphire is carefully evaluated for its color saturation, clarity, and overall beauty. The most prized specimens exhibit a perfect balance of pink and orange tones with exceptional transparency and brilliance, making them ideal centerpieces for the finest jewelry creations.
              </p>
              
              <p>
                The cutting and polishing of Padparadscha requires extraordinary skill, as the stone's unique color must be carefully preserved and enhanced. Master gem cutters in Sri Lanka employ traditional techniques passed down through generations to maximize the stone's natural beauty and optical properties.
              </p>
              
              <p>
                For European markets, Padparadscha Sapphires represent not only exceptional beauty but also excellent investment potential. Their extreme rarity and consistent appreciation in value make them highly desirable for both luxury jewelry applications and serious gemstone collections.
              </p>
            </div>
          </div>
        </div>

        {/* About Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8" data-testid="about-padparadscha-title">
            About Padparadscha Sapphire
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Cutting Process</h3>
              <p className="text-gray-700">
                Padparadscha sapphires require exceptional precision during cutting to preserve their delicate color balance. The orientation of the crystal is crucial to achieve optimal color distribution and brilliance.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Gemstone Type</h3>
              <p className="text-gray-700">
                Padparadscha is a variety of corundum, ranking 9 on the Mohs hardness scale. Its unique color comes from trace amounts of chromium and iron within the crystal structure.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Popular Shapes</h3>
              <p className="text-gray-700">
                Oval and cushion cuts are most popular for Padparadscha, as they maximize the stone's color and brilliance. Round and emerald cuts are also prized for their classic appeal.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Ethical Mining</h3>
              <p className="text-gray-700">
                Our Padparadscha sapphires are sourced through ethical mining practices in Sri Lanka, supporting local communities and ensuring sustainable extraction methods.
              </p>
            </div>
          </div>
        </section>

        {/* Gem Collection Section */}
        <section>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900" data-testid="collection-title">
              Padparadscha Sapphire Collection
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

          {/* Placeholder for gem collection - would be populated with actual Padparadscha specimens */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-square bg-gray-100 flex items-center justify-center">
                  <span className="text-gray-500">Padparadscha {item}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Padparadscha Sapphire - {(Math.random() * 3 + 1).toFixed(2)} cts</h3>
                  <p className="text-sm text-gray-600 mb-3">Natural Ceylon</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">
                      ${(Math.random() * 50000 + 25000).toLocaleString()}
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