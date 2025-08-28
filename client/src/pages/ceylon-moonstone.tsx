import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import Navigation from "@/components/navigation";
import moonstoneImage from "@assets/ceylon_moonstone_menu_1755998782078.webp";

export default function CeylonMoonstone() {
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
          <span className="text-gray-900">Ceylon Moonstone</span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Image */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <img 
                src={moonstoneImage} 
                alt="Ceylon Moonstone Natural"
                className="w-full h-auto object-contain"
                data-testid="moonstone-hero-image"
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2" data-testid="moonstone-title">
                Ceylon Moonstone – Natural
              </h1>
              <p className="text-xl text-gray-600 mb-6" data-testid="moonstone-subtitle">
                Premium quality natural Ceylon Moonstone from Sri Lanka
              </p>
            </div>

            <div className="prose prose-lg text-gray-700 space-y-4">
              <p>
                Ceylon Moonstone captures the ethereal beauty of moonlight with its enchanting adularescence - a mysterious billowy light that seems to float across the stone's surface. This magical optical phenomenon creates an otherworldly glow that has captivated humanity for millennia.
              </p>
              
              <p>
                Sri Lanka produces the world's finest moonstone, particularly the highly coveted blue moonstone that displays an intense blue adularescent sheen. The island's unique pegmatite deposits create moonstone with exceptional clarity and intense optical effects that are unmatched globally.
              </p>
              
              <p>
                The formation of Ceylon moonstone occurs when orthoclase and albite feldspar minerals crystallize together in alternating layers. This unique internal structure creates the light-scattering effect responsible for the stone's characteristic mystical glow.
              </p>
              
              <p>
                Ceylon Moonstone ranks 6-6.5 on the Mohs hardness scale, requiring careful handling but providing adequate durability for jewelry applications. The stone's unique optical properties make it particularly suited for cabochon cuts that showcase the adularescent effect.
              </p>
              
              <p>
                The cutting of Ceylon moonstone requires exceptional skill to properly orient the stone and maximize the adularescent effect. Master cutters must consider the internal lamellar structure to create gems that display the strongest and most centered optical phenomena.
              </p>
              
              <p>
                European markets treasure Ceylon moonstone for its mystical beauty and symbolic significance. These gems have been associated with intuition, femininity, and lunar energy throughout history, making them highly sought after for both spiritual and aesthetic purposes.
              </p>
            </div>
          </div>
        </div>

        {/* About Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8" data-testid="about-moonstone-title">
            About Ceylon Moonstone
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Cutting Process</h3>
              <p className="text-gray-700">
                Moonstone is traditionally cut en cabochon to maximize the adularescent effect. The orientation must be precise to center the optical phenomenon and create the strongest glow.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Gemstone Type</h3>
              <p className="text-gray-700">
                Ceylon Moonstone is a feldspar mineral exhibiting adularescence. It ranks 6-6.5 on the Mohs hardness scale and displays unique optical properties due to its internal structure.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Popular Shapes</h3>
              <p className="text-gray-700">
                Oval and round cabochons are the traditional cuts for moonstone, designed to showcase the adularescent effect. Cushion and pear shapes are also popular for their elegant appearance.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Ethical Mining</h3>
              <p className="text-gray-700">
                Our Ceylon moonstones are ethically sourced from traditional mining operations in Sri Lanka, ensuring sustainable practices and supporting local gem-cutting communities.
              </p>
            </div>
          </div>
        </section>

        {/* Gem Collection Section */}
        <section>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900" data-testid="collection-title">
              Ceylon Moonstone Collection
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
                  <span className="text-gray-500">Moonstone {item}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Ceylon Moonstone - {(Math.random() * 12 + 4).toFixed(2)} cts</h3>
                  <p className="text-sm text-gray-600 mb-3">Natural Ceylon</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">
                      ${(Math.random() * 3500 + 1800).toLocaleString()}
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