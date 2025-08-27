import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import Navigation from "@/components/navigation";
import aquamarineImage from "@assets/ChatGPT Image Aug 24, 2025, 06_45_59 AM_1755998181218.png";

export default function CeylonAquamarine() {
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
          <span className="text-gray-900">Ceylon Aquamarine</span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Image */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <img 
                src={aquamarineImage} 
                alt="Ceylon Aquamarine Natural"
                className="w-full h-auto object-contain"
                data-testid="aquamarine-hero-image"
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2" data-testid="aquamarine-title">
                Ceylon Aquamarine – Natural
              </h1>
              <p className="text-xl text-gray-600 mb-6" data-testid="aquamarine-subtitle">
                Premium quality natural Ceylon Aquamarine from Sri Lanka
              </p>
            </div>

            <div className="prose prose-lg text-gray-700 space-y-4">
              <p>
                Ceylon Aquamarine embodies the serene beauty of tropical waters, displaying exquisite blue to blue-green hues that evoke the pristine seas surrounding Sri Lanka. This magnificent beryl variety combines exceptional clarity with enchanting color, creating gems of timeless elegance and natural beauty.
              </p>
              
              <p>
                Sri Lanka produces some of the world's most beautiful aquamarine specimens, known for their superior clarity and delicate blue coloration. The island's pegmatite deposits yield aquamarines with exceptional transparency and minimal inclusions, making them highly prized by collectors and jewelry enthusiasts.
              </p>
              
              <p>
                The formation of Ceylon aquamarine occurs in granite pegmatites where beryllium-rich solutions crystallize under specific conditions. This geological process creates gems with outstanding optical properties and the characteristic blue color caused by trace amounts of iron within the crystal structure.
              </p>
              
              <p>
                Ceylon Aquamarine ranks 7.5-8 on the Mohs hardness scale, providing excellent durability for jewelry applications. The stone's exceptional clarity and pleasing color make it perfect for large, impressive gems that showcase the aquamarine's natural beauty.
              </p>
              
              <p>
                The cutting of Ceylon aquamarine takes advantage of the stone's excellent clarity and light transmission properties. Skilled cutters create gems that maximize brilliance while preserving the aquamarine's delicate color and transparency.
              </p>
              
              <p>
                European markets particularly appreciate Ceylon aquamarine for its calming beauty and excellent value. These gems offer exceptional quality and size availability, making them perfect for both everyday wear and special occasion jewelry pieces.
              </p>
            </div>
          </div>
        </div>

        {/* About Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8" data-testid="about-aquamarine-title">
            About Ceylon Aquamarine
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Cutting Process</h3>
              <p className="text-gray-700">
                Aquamarine's excellent clarity and hardness allow for precise cutting in various shapes, with emerald cuts being particularly popular to showcase the stone's transparency.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Gemstone Type</h3>
              <p className="text-gray-700">
                Ceylon Aquamarine is a variety of beryl colored by iron impurities. It ranks 7.5-8 on the Mohs hardness scale and exhibits exceptional clarity.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Popular Shapes</h3>
              <p className="text-gray-700">
                Emerald cuts are favored for aquamarine to showcase clarity, while oval and round cuts maximize brilliance. Large sizes are readily available due to aquamarine's natural crystal formation.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Ethical Mining</h3>
              <p className="text-gray-700">
                Our Ceylon aquamarines are ethically sourced from responsible mining operations in Sri Lanka, ensuring environmental protection and fair trade practices.
              </p>
            </div>
          </div>
        </section>

        {/* Aquamarine Varieties Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Aquamarine Color Grades</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Deep Blue</h3>
              <p className="text-gray-700">
                The most prized variety featuring rich, deep blue color reminiscent of deep ocean waters, highly sought after for fine jewelry.
              </p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Sky Blue</h3>
              <p className="text-gray-700">
                Beautiful medium blue specimens with excellent clarity and transparency, perfect for everyday wear and elegant jewelry designs.
              </p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Blue-Green</h3>
              <p className="text-gray-700">
                Unique specimens with subtle green undertones, offering a distinctive appearance and excellent value for collectors.
              </p>
            </div>
          </div>
        </section>

        {/* Gem Collection Section */}
        <section>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900" data-testid="collection-title">
              Ceylon Aquamarine Collection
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
                  <span className="text-gray-500">Aquamarine {item}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Ceylon Aquamarine - {(Math.random() * 12 + 3).toFixed(2)} cts</h3>
                  <p className="text-sm text-gray-600 mb-3">Natural Ceylon</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">
                      ${(Math.random() * 4000 + 2000).toLocaleString()}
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