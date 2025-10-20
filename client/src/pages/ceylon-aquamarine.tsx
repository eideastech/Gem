import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import aquamarineImage from "@assets/ChatGPT Image Aug 24, 2025, 06_45_59 AM_1755998181218.png";

// Aquamarine Color Variations for Slider
import lightBlueAquamarineImage from "@assets/ChatGPT Image Sep 8, 2025, 11_53_18 PM_1757355863441.webp";
import deepBlueAquamarineImage from "@assets/ChatGPT Image Sep 17, 2025, 10_20_59 PM_1758127915161.webp";
import blueGreenAquamarineImage from "@assets/ChatGPT Image Sep 8, 2025, 06_09_59 PM_1757335244224.webp";

// Featured Gallery Images
import premiumLightBlueAquamarineImage from "@assets/Gemini_Generated_Image_1xr0a01xr0a01xr0_1757337287728.webp";
import classicDeepBlueAquamarineImage from "@assets/Gemini_Generated_Image_h55pp7h55pp7h55p_1757337418319.webp";
import rareBlueGreenAquamarineImage from "@assets/Gemini_Generated_Image_7srj0k7srj0k7srj_1757337582816.webp";

// Ceylon Aquamarine Collection Images
import aquamarine1 from "@assets/1st Gemini_Generated_Image_6z37fq6z37fq6z37_1760951355922.webp";
import aquamarine2 from "@assets/2nd aqua_1760951355923.webp";
import aquamarine3 from "@assets/3rd Gemini_Generated_Image_kw2fykw2fykw2fyk_1760951355923.webp";
import aquamarine4 from "@assets/4th aqva_1760951355924.webp";

export default function CeylonAquamarine() {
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
            <span className="text-gray-900 font-medium">Ceylon Aquamarine</span>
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
                src={aquamarineImage} 
                alt="Ceylon Aquamarine"
                style={{ width: '100%', maxWidth: '500px', borderRadius: '10px', marginBottom: '20px' }}
              />
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Aquamarine is extracted from pegmatite deposits in Sri Lanka's mountainous regions. Skilled craftsmen use precision cutting techniques to maximize the stone's exceptional clarity and enhance its beautiful blue coloration.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Sri Lanka ensures sustainable mining practices and environmental protection, making Ceylon Aquamarine an ethical choice for collectors seeking genuine, untreated gemstones with exceptional provenance and quality.
                </p>
              </div>
            </div>

            {/* Right Column: Title and Description */}
            <div className="lg:w-1/2">
              <h2 className="sosna-education-title text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
                Ceylon Aquamarine – Ocean's Gift
              </h2>
              <h4 className="sosna-education-subtitle text-lg md:text-xl font-semibold text-gray-700 mb-6">
                Premium quality natural Ceylon Aquamarine from Sri Lanka
              </h4>
              <div className="sosna-education-content space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Aquamarine embodies the serene beauty of tropical waters, displaying exquisite blue to blue-green hues that evoke the pristine seas surrounding Sri Lanka. This magnificent beryl variety combines exceptional clarity with enchanting color, creating gems of timeless elegance and natural beauty.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Sri Lanka produces some of the world's most beautiful aquamarine specimens, known for their superior clarity and delicate blue coloration. The island's pegmatite deposits yield aquamarines with exceptional transparency and minimal inclusions, making them highly prized by collectors and jewelry enthusiasts.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The formation of Ceylon aquamarine occurs in granite pegmatites where beryllium-rich solutions crystallize under specific conditions. This geological process creates gems with outstanding optical properties and the characteristic blue color caused by trace amounts of iron within the crystal structure.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  European markets particularly appreciate Ceylon aquamarine for its calming beauty and excellent value. These gems offer exceptional quality and size availability, making them perfect for both everyday wear and special occasion jewelry pieces.
                </p>
              </div>
            </div>
          </div>

        </div>


        {/* Aquamarine Colors Section */}
        <div className="py-0 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-0 pt-2">
              <h2 className="sosna-education-heading text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Aquamarine by Color
              </h2>
            </div>
            
            {/* Single Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={lightBlueAquamarineImage}
                  alt="Light Blue Aquamarine"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Light Blue</h4>
              </div>

              <div className="text-center">
                <img 
                  src={deepBlueAquamarineImage}
                  alt="Deep Blue Aquamarine"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Deep Blue</h4>
              </div>

              <div className="text-center">
                <img 
                  src={blueGreenAquamarineImage}
                  alt="Blue-Green Aquamarine"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Blue-Green</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Featured Aquamarine Gallery Section */}
        <div className="py-12 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Featured Ceylon Aquamarines
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Discover our exquisite collection of premium Ceylon Aquamarines, each showcasing unique blue characteristics and exceptional beauty
              </p>
            </div>
            
            {/* Simple Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={premiumLightBlueAquamarineImage}
                  alt="Premium Light Blue Aquamarine"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Premium Light Blue</h4>
              </div>

              <div className="text-center">
                <img 
                  src={classicDeepBlueAquamarineImage}
                  alt="Classic Deep Blue Aquamarine"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Classic Deep Blue</h4>
              </div>

              <div className="text-center">
                <img 
                  src={rareBlueGreenAquamarineImage}
                  alt="Rare Blue-Green Aquamarine"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Rare Blue-Green</h4>
              </div>

            </div>
          </div>
        </div>

        {/* About Section */}
        <section className="mb-16 py-12 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            About Ceylon Aquamarine
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Cutting Process</h3>
              <p className="text-gray-700">
                Ceylon aquamarine cutting takes advantage of the stone's excellent clarity and light transmission properties to create gems that maximize brilliance and color.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Gemstone Type</h3>
              <p className="text-gray-700">
                Ceylon Aquamarine is a variety of beryl ranking 7.5-8 on the Mohs hardness scale, known for its exceptional transparency and delicate blue hues.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Popular Shapes</h3>
              <p className="text-gray-700">
                Emerald, oval, and cushion cuts are popular for aquamarine, designed to showcase the stone's excellent clarity and beautiful color.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Ethical Mining</h3>
              <p className="text-gray-700">
                Our Ceylon aquamarines are ethically sourced from sustainable mining operations in Sri Lanka, supporting local communities and environmental conservation.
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
              Ceylon Aquamarine Collection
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

          {/* Ceylon Aquamarine Collection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow" data-testid="card-aquamarine-1">
              <div className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
                <img 
                  src={aquamarine1} 
                  alt="Ceylon Aquamarine - 6.89 cts" 
                  className="w-full h-full object-cover"
                  data-testid="img-aquamarine-1"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2" data-testid="text-title-1">Ceylon Aquamarine - 6.89 cts</h3>
                <p className="text-sm text-gray-600 mb-3">Natural Ceylon</p>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900" data-testid="text-price-1">
                    $2,150
                  </span>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm" data-testid="button-buy-1">
                    {t('common.buyNow')}
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow" data-testid="card-aquamarine-2">
              <div className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
                <img 
                  src={aquamarine2} 
                  alt="Ceylon Aquamarine - 3.89 cts" 
                  className="w-full h-full object-cover"
                  data-testid="img-aquamarine-2"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2" data-testid="text-title-2">Ceylon Aquamarine - 3.89 cts</h3>
                <p className="text-sm text-gray-600 mb-3">Natural Ceylon</p>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900" data-testid="text-price-2">
                    $1,320
                  </span>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm" data-testid="button-buy-2">
                    {t('common.buyNow')}
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow" data-testid="card-aquamarine-3">
              <div className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
                <img 
                  src={aquamarine3} 
                  alt="Ceylon Aquamarine - 2.15 cts" 
                  className="w-full h-full object-cover"
                  data-testid="img-aquamarine-3"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2" data-testid="text-title-3">Ceylon Aquamarine - 2.15 cts</h3>
                <p className="text-sm text-gray-600 mb-3">Natural Ceylon</p>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900" data-testid="text-price-3">
                    $850
                  </span>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm" data-testid="button-buy-3">
                    {t('common.buyNow')}
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow" data-testid="card-aquamarine-4">
              <div className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
                <img 
                  src={aquamarine4} 
                  alt="Ceylon Aquamarine - 4.17 cts" 
                  className="w-full h-full object-cover"
                  data-testid="img-aquamarine-4"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2" data-testid="text-title-4">Ceylon Aquamarine - 4.17 cts</h3>
                <p className="text-sm text-gray-600 mb-3">Natural Ceylon</p>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900" data-testid="text-price-4">
                    $1,450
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