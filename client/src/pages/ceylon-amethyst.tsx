import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import amethystImage from "@assets/ChatGPT Image Aug 24, 2025, 06_45_01 AM_1755998145494.png";

// Amethyst Color Variations for Slider
import deepPurpleAmethystImage from "@assets/Gemini_Generated_Image_bvprzqbvprzqbvpr_1757215380771.webp";
import lavenderAmethystImage from "@assets/Gemini_Generated_Image_6i8myh6i8myh6i8m_1757215493249.webp";
import royalPurpleAmethystImage from "@assets/Gemini_Generated_Image_u1w9f9u1w9f9u1w9 (2) (3)_1757241715818.webp";

// Featured Gallery Images
import premiumDeepPurpleAmethystImage from "@assets/ChatGPT Image Sep 7, 2025, 04_46_47 PM_1757243876606.webp";
import classicLavenderAmethystImage from "@assets/ChatGPT Image Sep 7, 2025, 04_49_10 PM_1757244011792.webp";
import rareRoyalPurpleAmethystImage from "@assets/ChatGPT Image Sep 7, 2025, 04_53_17 PM_1757244257461.webp";

// Ceylon Amethyst Collection Images
import amethyst1 from "@assets/1st Amethysts_1760950007210.webp";
import amethyst2 from "@assets/3rd Amethysts_1760950007213.webp";
import amethyst3 from "@assets/7 amethyst-_1760950007214.webp";
import amethyst4 from "@assets/8 amethyst-_1760950007214.webp";

export default function CeylonAmethyst() {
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
            <span className="text-gray-900 font-medium">Ceylon Amethyst</span>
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
                src={amethystImage} 
                alt="Ceylon Amethyst"
                style={{ width: '100%', maxWidth: '500px', borderRadius: '10px', marginBottom: '20px' }}
              />
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Amethyst is mined from hydrothermal veins in the volcanic regions of Sri Lanka. Local artisans employ traditional cutting methods to enhance the stone's natural brilliance and preserve its distinctive purple coloration.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Sri Lanka maintains ethical mining standards and environmental protection protocols, ensuring Ceylon Amethyst is sourced responsibly while supporting local communities and preserving the natural landscape.
                </p>
              </div>
            </div>

            {/* Right Column: Title and Description */}
            <div className="lg:w-1/2">
              <h2 className="sosna-education-title text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
                Ceylon Amethyst – The Royal Purple
              </h2>
              <h4 className="sosna-education-subtitle text-lg md:text-xl font-semibold text-gray-700 mb-6">
                Premium quality natural Ceylon Amethyst from Sri Lanka
              </h4>
              <div className="sosna-education-content space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Amethyst represents the pinnacle of purple quartz beauty, displaying exceptional clarity and rich violet hues that have captivated civilizations for millennia. This regal gemstone combines spiritual significance with stunning natural beauty, making it one of the most treasured varieties of quartz.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Sri Lanka produces some of the world's finest amethyst specimens, known for their superior clarity and deep, even coloration. The island's unique geological conditions create amethysts with minimal inclusions and exceptional transparency, setting them apart from specimens found elsewhere.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The formation of Ceylon amethyst occurs in hydrothermal veins and cavities within volcanic rocks, where silicon dioxide crystallizes in the presence of iron impurities. This natural process creates the distinctive purple coloration that ranges from pale lavender to deep royal purple.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  European markets particularly value Ceylon amethyst for its exceptional quality and historical significance. These gems have been prized since ancient times for their beauty and supposed metaphysical properties, making them highly sought after by collectors and jewelry enthusiasts.
                </p>
              </div>
            </div>
          </div>

        </div>


        {/* Amethyst Colors Section */}
        <div className="py-0 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-0 pt-2">
              <h2 className="sosna-education-heading text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Amethyst by Color
              </h2>
            </div>
            
            {/* Single Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={deepPurpleAmethystImage}
                  alt="Deep Purple Amethyst"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Deep Purple</h4>
              </div>

              <div className="text-center">
                <img 
                  src={lavenderAmethystImage}
                  alt="Lavender Amethyst"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Lavender</h4>
              </div>

              <div className="text-center">
                <img 
                  src={royalPurpleAmethystImage}
                  alt="Royal Purple Amethyst"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Royal Purple</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Featured Amethyst Gallery Section */}
        <div className="py-12 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Featured Ceylon Amethysts
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Discover our exquisite collection of premium Ceylon Amethysts, each showcasing unique purple characteristics and exceptional beauty
              </p>
            </div>
            
            {/* Simple Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={premiumDeepPurpleAmethystImage}
                  alt="Premium Deep Purple Amethyst"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Premium Deep Purple</h4>
              </div>

              <div className="text-center">
                <img 
                  src={classicLavenderAmethystImage}
                  alt="Classic Lavender Amethyst"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Classic Lavender</h4>
              </div>

              <div className="text-center">
                <img 
                  src={rareRoyalPurpleAmethystImage}
                  alt="Rare Royal Purple Amethyst"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Rare Royal Purple</h4>
              </div>

            </div>
          </div>
        </div>

        {/* About Section */}
        <section className="mb-16 py-12 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            About Ceylon Amethyst
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Cutting Process</h3>
              <p className="text-gray-700">
                Ceylon amethyst cutting focuses on maximizing the stone's natural transparency and color depth while preserving its excellent clarity and brilliance.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Gemstone Type</h3>
              <p className="text-gray-700">
                Ceylon Amethyst is a variety of quartz ranking 7 on the Mohs hardness scale, known for its exceptional clarity and rich purple coloration.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Popular Shapes</h3>
              <p className="text-gray-700">
                Round, oval, and emerald cuts are popular for amethyst, designed to maximize the stone's brilliant color and exceptional transparency.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Ethical Mining</h3>
              <p className="text-gray-700">
                Our Ceylon amethysts are ethically sourced from responsible mining operations in Sri Lanka, supporting local communities while preserving the environment.
              </p>
            </div>
          </div>
          </div>
        </section>

        {/* Gem Collection Section */}
        <section>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              Ceylon Amethyst Collection
            </h2>
            
            <div className="flex items-center space-x-4">
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm"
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
                >
                  <Grid className="h-4 w-4" />
                </button>
                <button 
                  onClick={() => setViewMode("list")}
                  className={`p-2 ${viewMode === "list" ? "bg-blue-600 text-white" : "bg-white text-gray-600"}`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Ceylon Amethyst Collection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow" data-testid="card-amethyst-1">
              <div className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
                <img 
                  src={amethyst1} 
                  alt="Ceylon Amethyst - 5.22 cts" 
                  className="w-full h-full object-cover"
                  data-testid="img-amethyst-1"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2" data-testid="text-title-1">Ceylon Amethyst - 5.22 cts</h3>
                <p className="text-sm text-gray-600 mb-3">Natural Ceylon</p>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900" data-testid="text-price-1">
                    $1,450
                  </span>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm" data-testid="button-buy-1">
                    {t('common.buyNow')}
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow" data-testid="card-amethyst-2">
              <div className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
                <img 
                  src={amethyst2} 
                  alt="Ceylon Amethyst - 2.84 cts" 
                  className="w-full h-full object-cover"
                  data-testid="img-amethyst-2"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2" data-testid="text-title-2">Ceylon Amethyst - 2.84 cts</h3>
                <p className="text-sm text-gray-600 mb-3">Natural Ceylon</p>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900" data-testid="text-price-2">
                    $850
                  </span>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm" data-testid="button-buy-2">
                    {t('common.buyNow')}
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow" data-testid="card-amethyst-3">
              <div className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
                <img 
                  src={amethyst3} 
                  alt="Ceylon Amethyst - 4.31 cts" 
                  className="w-full h-full object-cover"
                  data-testid="img-amethyst-3"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2" data-testid="text-title-3">Ceylon Amethyst - 4.31 cts</h3>
                <p className="text-sm text-gray-600 mb-3">Natural Ceylon</p>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900" data-testid="text-price-3">
                    $1,250
                  </span>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm" data-testid="button-buy-3">
                    {t('common.buyNow')}
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow" data-testid="card-amethyst-4">
              <div className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
                <img 
                  src={amethyst4} 
                  alt="Ceylon Amethyst - 3.49 cts" 
                  className="w-full h-full object-cover"
                  data-testid="img-amethyst-4"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2" data-testid="text-title-4">Ceylon Amethyst - 3.49 cts</h3>
                <p className="text-sm text-gray-600 mb-3">Natural Ceylon</p>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900" data-testid="text-price-4">
                    $1,050
                  </span>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm" data-testid="button-buy-4">
                    {t('common.buyNow')}
                  </button>
                </div>
              </div>
            </div>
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