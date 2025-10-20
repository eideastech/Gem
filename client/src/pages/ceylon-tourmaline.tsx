import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import tourmalineImage from "@assets/ChatGPT Image Aug 24, 2025, 06_42_52 AM_1755997980304.png";

// Tourmaline Color Variations for Slider
import greenTourmalineImage from "@assets/Gemini_Generated_Image_xr4b0uxr4b0uxr4b_1757174599190.webp";
import pinkTourmalineImage from "@assets/Gemini_Generated_Image_gm1mswgm1mswgm1m_1757174737825.webp";
import watermelonTourmalineImage from "@assets/Gemini_Generated_Image_9zers39zers39zer_1757174959829.webp";

// Featured Gallery Images
import premiumGreenTourmalineImage from "@assets/Gemini_Generated_Image_nfdxfqnfdxfqnfdx (1)_1757175180365.webp";
import classicPinkTourmalineImage from "@assets/Gemini_Generated_Image_97f24997f24997f2_1757175355657.webp";
import rareWatermelonTourmalineImage from "@assets/Gemini_Generated_Image_rst6f1rst6f1rst6_1757175485831.webp";

// Product Images
import tourmaline347 from "@assets/ceylon-tourmaline-3.47ct.webp";
import tourmaline340 from "@assets/ceylon-tourmaline-3.40ct.webp";
import tourmaline343 from "@assets/ceylon-tourmaline-3.43ct.webp";
import tourmaline267 from "@assets/ceylon-tourmaline-2.67ct.webp";
import tourmaline281 from "@assets/ceylon-tourmaline-2.81ct.webp";
import tourmaline308 from "@assets/ceylon-tourmaline-3.08ct.webp";
import tourmaline103 from "@assets/ceylon-tourmaline-1.03ct.webp";
import tourmaline155 from "@assets/ceylon-tourmaline-1.55ct.webp";

// Sample Ceylon Tourmaline variants
const ceylonTourmalines = [
  { id: 1, name: "Ceylon Tourmaline - 3.47 cts", carat: "3.47", image: tourmaline347, price: "$12,145.00" },
  { id: 2, name: "Ceylon Tourmaline - 3.40 cts", carat: "3.40", image: tourmaline340, price: "$11,900.00" },
  { id: 3, name: "Ceylon Tourmaline - 3.43 cts", carat: "3.43", image: tourmaline343, price: "$12,005.00" },
  { id: 4, name: "Ceylon Tourmaline - 2.67 cts", carat: "2.67", image: tourmaline267, price: "$9,345.00" },
  { id: 5, name: "Ceylon Tourmaline - 2.81 cts", carat: "2.81", image: tourmaline281, price: "$9,835.00" },
  { id: 6, name: "Ceylon Tourmaline - 3.08 cts", carat: "3.08", image: tourmaline308, price: "$10,780.00" },
  { id: 7, name: "Ceylon Tourmaline - 1.03 cts", carat: "1.03", image: tourmaline103, price: "$3,605.00" },
  { id: 8, name: "Ceylon Tourmaline - 1.55 cts", carat: "1.55", image: tourmaline155, price: "$5,425.00" },
];

export default function CeylonTourmaline() {
  const { t } = useTranslation();
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb Navigation */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-2">
          <nav className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
            <span className="text-gray-400">›</span>
            <span className="hover:text-blue-600 transition-colors cursor-pointer">Ceylon Gemstones</span>
            <span className="text-gray-400">›</span>
            <span className="text-gray-900 font-medium">Ceylon Tourmaline</span>
          </nav>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4">
        
        <div className="py-2">
          {/* Top Section: Image Left, Description Right */}
          <div className="flex flex-col lg:flex-row gap-4 items-start">
            {/* Left Column: Image and Description */}
            <div className="lg:w-1/2">
              <img 
                src={tourmalineImage} 
                alt="Ceylon Tourmaline"
                style={{ width: '100%', maxWidth: '400px', borderRadius: '8px', marginBottom: '12px' }}
              />
              <div className="space-y-2">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Tourmaline is mined from the pegmatite deposits of Sri Lanka using traditional methods that preserve the stones' natural integrity. Local artisans skillfully cut each stone to showcase its unique color patterns and optical properties.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Sri Lanka ensures ethical sourcing and sustainable mining practices, making Ceylon Tourmaline an environmentally conscious choice for collectors seeking authentic, untreated gemstones with exceptional provenance.
                </p>
              </div>
            </div>

            {/* Right Column: Title and Description */}
            <div className="lg:w-1/2">
              <h2 className="sosna-education-title text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                Ceylon Tourmaline – The Rainbow Gemstone
              </h2>
              <h4 className="sosna-education-subtitle text-base md:text-lg font-semibold text-gray-700 mb-3">
                Premium quality natural Ceylon Tourmaline from Sri Lanka
              </h4>
              <div className="sosna-education-content space-y-2">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Tourmaline showcases nature's artistic mastery through an extraordinary spectrum of colors and patterns. This remarkable gemstone family offers collectors an unparalleled variety of hues, from deep forest greens to vibrant pinks, and even the rare watermelon tourmalines with their distinctive color zoning.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Sri Lanka's pegmatite deposits produce some of the world's most spectacular tourmaline specimens, known for their exceptional clarity and vivid coloration. The island's unique geological environment creates tourmalines with superior optical properties and remarkable color saturation.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The formation of Ceylon tourmaline occurs in granite pegmatites and metamorphic rocks, where complex chemical processes create the wide range of colors and properties that make each stone unique. This geological diversity results in tourmalines with exceptional beauty and individual character.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  European markets particularly value Ceylon tourmaline for its rarity and spectacular color range. These gems offer exceptional investment potential due to their limited supply and increasing recognition among collectors and jewelry enthusiasts worldwide.
                </p>
              </div>
            </div>
          </div>

        </div>


        {/* Tourmaline Colors Section */}
        <div className="py-4 border-t border-gray-100">
          <div className="max-w-6xl mx-auto px-4">
            
            {/* Section Header */}
            <div className="text-center mb-3">
              <h2 className="sosna-education-heading text-xl md:text-2xl font-bold text-gray-900 mb-2">
                Tourmaline by Color
              </h2>
            </div>
            
            {/* Denser Grid with Images */}
            <div className="grid grid-cols-3 xl:grid-cols-3 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-2 gap-1 justify-items-center">
              
              <div className="text-center">
                <img 
                  src={greenTourmalineImage}
                  alt="Green Tourmaline"
                  className="w-16 h-16 aspect-square object-cover rounded-lg mb-1 mx-auto"
                />
                <h4 className="sosna-education-content text-xs font-bold text-gray-900">Green Tourmaline</h4>
              </div>

              <div className="text-center">
                <img 
                  src={pinkTourmalineImage}
                  alt="Pink Tourmaline"
                  className="w-16 h-16 aspect-square object-cover rounded-lg mb-1 mx-auto"
                />
                <h4 className="sosna-education-content text-xs font-bold text-gray-900">Pink Tourmaline</h4>
              </div>

              <div className="text-center">
                <img 
                  src={watermelonTourmalineImage}
                  alt="Watermelon Tourmaline"
                  className="w-16 h-16 aspect-square object-cover rounded-lg mb-1 mx-auto"
                />
                <h4 className="sosna-education-content text-xs font-bold text-gray-900">Watermelon Tourmaline</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Featured Tourmaline Gallery Section */}
        <div className="py-6 bg-white border-t border-gray-100">
          <div className="max-w-6xl mx-auto px-4">
            
            {/* Section Header */}
            <div className="text-center mb-4">
              <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
                Featured Ceylon Tourmalines
              </h2>
              <p className="text-sm text-gray-600 max-w-xl mx-auto">
                Discover our exquisite collection of premium Ceylon Tourmalines
              </p>
            </div>
            
            {/* Denser Grid with Images */}
            <div className="grid grid-cols-3 xl:grid-cols-3 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-2 gap-3 justify-items-center">
              
              <div className="text-center">
                <img 
                  src={premiumGreenTourmalineImage}
                  alt="Premium Green Tourmaline"
                  className="w-16 h-16 aspect-square object-cover rounded-lg mb-1 mx-auto"
                />
                <h4 className="sosna-education-content text-xs font-bold text-gray-900">Premium Green Tourmaline</h4>
              </div>

              <div className="text-center">
                <img 
                  src={classicPinkTourmalineImage}
                  alt="Classic Pink Tourmaline"
                  className="w-16 h-16 aspect-square object-cover rounded-lg mb-1 mx-auto"
                />
                <h4 className="sosna-education-content text-xs font-bold text-gray-900">Classic Pink Tourmaline</h4>
              </div>

              <div className="text-center">
                <img 
                  src={rareWatermelonTourmalineImage}
                  alt="Rare Watermelon Tourmaline"
                  className="w-16 h-16 aspect-square object-cover rounded-lg mb-1 mx-auto"
                />
                <h4 className="sosna-education-content text-xs font-bold text-gray-900">Rare Watermelon Tourmaline</h4>
              </div>

            </div>
          </div>
        </div>

        {/* About Section */}
        <section className="mb-8 py-6 bg-white border-t border-gray-100">
          <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
            About Ceylon Tourmaline
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-900">Cutting Process</h3>
              <p className="text-gray-700">
                Ceylon tourmaline cutting requires expertise to showcase the stone's pleochroic properties and maximize its natural color variations and brilliance.
              </p>
              
              <h3 className="text-lg font-semibold text-gray-900">Gemstone Type</h3>
              <p className="text-gray-700">
                Ceylon Tourmaline is a complex boron silicate mineral ranking 7-7.5 on the Mohs hardness scale, known for its wide color range and piezoelectric properties.
              </p>
            </div>
            
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-900">Popular Shapes</h3>
              <p className="text-gray-700">
                Oval, emerald, and pear cuts are popular for tourmaline, designed to highlight the stone's color zoning and pleochroic effects.
              </p>
              
              <h3 className="text-lg font-semibold text-gray-900">Ethical Mining</h3>
              <p className="text-gray-700">
                Our Ceylon tourmalines are ethically sourced from sustainable mining operations in Sri Lanka, supporting local communities and environmental conservation.
              </p>
            </div>
          </div>
          </div>
        </section>

        {/* Gem Collection Section */}
        <section>
          <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900">
              Ceylon Tourmaline Collection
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

          {/* Tourmaline Collection */}
          <div className="grid grid-cols-4 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-2 gap-3">
            {ceylonTourmalines.map((tourmaline) => (
              <div key={tourmaline.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow transition-shadow" data-testid={`gem-card-${tourmaline.id}`}>
                <div className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
                  <img 
                    src={tourmaline.image} 
                    alt={tourmaline.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3">
                  <h3 className="font-semibold text-gray-900 mb-1 text-sm">{tourmaline.name}</h3>
                  <p className="text-xs text-gray-600 mb-2">Natural Ceylon</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold text-gray-900">
                      {tourmaline.price}
                    </span>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-2 py-1 rounded text-xs" data-testid={`buy-now-${tourmaline.id}`}>
                      {t('common.buyNow')}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          <div className="text-center py-4">
            <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium px-4 py-2 rounded-lg transition-colors text-sm">
              {t('common.loadMore')}
            </button>
          </div>
          </div>
        </section>
      </div>
    </div>
  );
}