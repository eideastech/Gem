import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import starRubyImage from "@assets/ChatGPT Image Aug 24, 2025, 06_37_38 AM_1755997670598.png";

// Star Ruby Hue Variations for Slider
import deepRedStarImage from "@assets/ChatGPT Image Sep 6, 2025, 08_49_48 PM_1757172078237.webp";
import pinkishRedStarImage from "@assets/ChatGPT Image Sep 6, 2025, 08_52_20 PM_1757172178564.webp";
import purplishRedStarImage from "@assets/ChatGPT Image Sep 6, 2025, 08_55_46 PM_1757172398652.webp";

// Featured Star Ruby Gallery Images
import premiumStarRubyImage from "@assets/ChatGPT Image Sep 6, 2025, 08_59_31 PM_1757172607524.webp";
import classicStarRubyImage from "@assets/ChatGPT Image Sep 6, 2025, 09_02_36 PM_1757172813723.webp";
import rareStarRubyImage from "@assets/ChatGPT Image Sep 6, 2025, 09_05_23 PM_1757172971778.webp";

// Product Images
import starRuby248 from "@assets/ceylon-star-ruby-2.48ct.webp";
import starRuby732 from "@assets/ceylon-star-ruby-7.32ct.webp";
import starRuby610 from "@assets/ceylon-star-ruby-6.10ct.webp";
import starRuby651 from "@assets/ceylon-star-ruby-6.51ct.webp";

// Sample Ceylon Star Ruby variants
const ceylonStarRubies = [
  { id: 1, name: "Ceylon Star Ruby - 2.48 cts", carat: "2.48", image: starRuby248, price: "$22,500.00" },
  { id: 2, name: "Ceylon Star Ruby - 7.32 cts", carat: "7.32", image: starRuby732, price: "$45,800.00" },
  { id: 3, name: "Ceylon Star Ruby - 6.10 cts", carat: "6.10", image: starRuby610, price: "$38,750.00" },
  { id: 4, name: "Ceylon Star Ruby - 6.51 cts", carat: "6.51", image: starRuby651, price: "$41,200.00" },
];

export default function CeylonStarRuby() {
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
            <span className="text-gray-900 font-medium">Ceylon Star Ruby</span>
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
                src={starRubyImage} 
                alt="Ceylon Star Ruby"
                style={{ width: '100%', maxWidth: '500px', borderRadius: '10px', marginBottom: '20px' }}
              />
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Star Rubies are mined from the gem-rich gravels of Sri Lanka, where they form under unique geological conditions. Local artisans employ traditional cutting techniques to preserve the asterism while enhancing the ruby's natural brilliance and fire.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Sri Lanka maintains strict ethical mining standards, ensuring these precious gems are sourced responsibly while supporting local communities and preserving the environment.
                </p>
              </div>
            </div>

            {/* Right Column: Title and Description */}
            <div className="lg:w-1/2">
              <h2 className="sosna-education-title text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
                Ceylon Star Ruby – The King's Gemstone
              </h2>
              <h4 className="sosna-education-subtitle text-lg md:text-xl font-semibold text-gray-700 mb-6">
                Premium quality natural Ceylon Star Ruby from Sri Lanka
              </h4>
              <div className="sosna-education-content space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Star Ruby represents the epitome of ruby magnificence, combining the passionate beauty of ruby with the mystical phenomenon of asterism. This extraordinary gemstone displays a captivating six-rayed star that appears to dance across its crimson surface when viewed under direct light.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Sri Lanka produces some of the world's most exceptional star rubies, renowned for their intense red coloration and sharp, well-defined stars. The island's unique geological conditions create star rubies that rival the finest specimens from any origin, with superior clarity and vibrant color.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The cutting of star rubies requires extraordinary expertise and precision. Master gem cutters must orient the stone perfectly to maximize both the asterism effect and the ruby's natural color, creating gems that showcase the best of both phenomena.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  European collectors particularly treasure Ceylon star rubies for their rarity and symbolic significance. These gems have been associated with passion, protection, and prosperity throughout history, making them highly coveted for both their beauty and cultural importance.
                </p>
              </div>
            </div>
          </div>

        </div>


        {/* Star Ruby Hues Section */}
        <div className="py-0 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-0 pt-2">
              <h2 className="sosna-education-heading text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Star Ruby by Hue
              </h2>
            </div>
            
            {/* Single Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={deepRedStarImage}
                  alt="Deep Red Star"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Deep Red</h4>
              </div>

              <div className="text-center">
                <img 
                  src={pinkishRedStarImage}
                  alt="Pinkish Red Star"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Pinkish Red</h4>
              </div>

              <div className="text-center">
                <img 
                  src={purplishRedStarImage}
                  alt="Purplish Red Star"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Purplish Red</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Featured Star Ruby Gallery Section */}
        <div className="py-12 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Featured Ceylon Star Rubies
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Discover our exquisite collection of premium Ceylon Star Rubies, each showcasing unique asterism characteristics and exceptional beauty
              </p>
            </div>
            
            {/* Simple Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={premiumStarRubyImage}
                  alt="Premium Star Ruby"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Premium Star Ruby</h4>
              </div>

              <div className="text-center">
                <img 
                  src={classicStarRubyImage}
                  alt="Classic Star Ruby"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Classic Star Ruby</h4>
              </div>

              <div className="text-center">
                <img 
                  src={rareStarRubyImage}
                  alt="Rare Star Ruby"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Rare Star Ruby</h4>
              </div>

            </div>
          </div>
        </div>

        {/* About Section */}
        <section className="mb-16 py-12 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8" data-testid="about-star-ruby-title">
            About Ceylon Star Ruby
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Cutting Process</h3>
              <p className="text-gray-700">
                Star rubies must be cut en cabochon with precise orientation perpendicular to the crystal's c-axis to maximize the asterism effect while preserving the ruby's intense red color.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Gemstone Type</h3>
              <p className="text-gray-700">
                Ceylon Star Ruby is a variety of corundum containing intersecting rutile inclusions that create the six-rayed star effect. It ranks 9 on the Mohs hardness scale.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Popular Shapes</h3>
              <p className="text-gray-700">
                Oval and round cabochons are the traditional cuts for star rubies, designed to maximize both the asterism effect and the ruby's brilliant red color.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900">Ethical Mining</h3>
              <p className="text-gray-700">
                Our Ceylon star rubies are ethically sourced from traditional mining operations in Sri Lanka, supporting local communities and ensuring sustainable practices.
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
              Ceylon Star Ruby Collection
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

          {/* Star Ruby Collection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {ceylonStarRubies.map((ruby) => (
              <div key={ruby.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow" data-testid={`gem-card-${ruby.id}`}>
                <div className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
                  <img 
                    src={ruby.image} 
                    alt={ruby.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">{ruby.name}</h3>
                  <p className="text-sm text-gray-600 mb-3">Natural Ceylon</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">
                      {ruby.price}
                    </span>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm" data-testid={`buy-now-${ruby.id}`}>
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