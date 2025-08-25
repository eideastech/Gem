import { Link } from "wouter";
import { Mail, ChevronDown } from "lucide-react";
import { useState } from "react";
import ceylonSapphireImage from "@assets/Obrazek_04.12.2022_v_21.04_1755801061035.webp";

// Sample gemstone variants - would typically come from API
const sapphireVariants = [
  { id: 1, name: "Ceylon Blue Sapphire - 2.45 ct", carat: "2.45", image: ceylonSapphireImage },
  { id: 2, name: "Ceylon Blue Sapphire - 3.12 ct", carat: "3.12", image: ceylonSapphireImage },
  { id: 3, name: "Ceylon Blue Sapphire - 1.87 ct", carat: "1.87", image: ceylonSapphireImage },
  { id: 4, name: "Ceylon Blue Sapphire - 4.23 ct", carat: "4.23", image: ceylonSapphireImage },
  { id: 5, name: "Ceylon Blue Sapphire - 2.98 ct", carat: "2.98", image: ceylonSapphireImage },
  { id: 6, name: "Ceylon Blue Sapphire - 5.67 ct", carat: "5.67", image: ceylonSapphireImage },
];

export default function CeylonBlueSapphire() {
  const [sortBy, setSortBy] = useState("carat");
  const [filterBy, setFilterBy] = useState("all");

  return (
    <div className="min-h-screen bg-pearl">
      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center space-x-2 text-sm text-navy">
            <Link href="/" className="hover:text-sapphire transition-colors">Home</Link>
            <span className="text-gray-400">›</span>
            <span className="hover:text-sapphire transition-colors cursor-pointer">Ceylon Gemstones</span>
            <span className="text-gray-400">›</span>
            <span className="text-charcoal font-medium">Ceylon Blue Sapphire</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left: Content */}
          <div className="space-y-6">
            <div>
              <h1 className="sosna-heading text-4xl lg:text-5xl text-charcoal mb-4">
                Ceylon Blue Sapphire
              </h1>
              <h2 className="sosna-subtitle text-xl text-navy mb-6">
                The Symbol of Royalty & Wisdom
              </h2>
            </div>

            <div className="sosna-body text-charcoal space-y-4">
              <p>
                Ceylon Blue Sapphire, sourced from the legendary gem mines of Sri Lanka, represents 
                the pinnacle of sapphire excellence. Known for their exceptional clarity and vivid 
                cornflower blue hue, these precious gemstones have adorned royal crowns and prestigious 
                jewelry collections for centuries.
              </p>
              <p>
                Each Ceylon sapphire tells a story of geological wonder, formed deep within the earth 
                over millions of years. The unique geological conditions of Sri Lanka's gem-bearing 
                gravels produce sapphires of unmatched beauty and brilliance, making them among the 
                most sought-after gemstones in the world.
              </p>
            </div>
          </div>

          {/* Right: Main Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <img 
                src={ceylonSapphireImage} 
                alt="Ceylon Blue Sapphire"
                className="w-full max-w-md h-auto rounded-lg shadow-luxury bg-white p-8"
              />
            </div>
          </div>
        </div>

        {/* Filter and Sort Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <h3 className="sosna-section-title text-2xl text-charcoal">
            Available Ceylon Blue Sapphires
          </h3>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex items-center gap-2">
              <label className="sosna-body text-navy font-medium">Sort by:</label>
              <div className="relative">
                <select 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value)}
                  className="sosna-body appearance-none bg-white border border-gray-200 rounded-md px-4 py-2 pr-8 text-charcoal focus:outline-none focus:ring-2 focus:ring-sapphire focus:border-transparent"
                >
                  <option value="carat">Carat Weight</option>
                  <option value="price">Price</option>
                  <option value="clarity">Clarity</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <label className="sosna-body text-navy font-medium">Filter:</label>
              <div className="relative">
                <select 
                  value={filterBy} 
                  onChange={(e) => setFilterBy(e.target.value)}
                  className="sosna-body appearance-none bg-white border border-gray-200 rounded-md px-4 py-2 pr-8 text-charcoal focus:outline-none focus:ring-2 focus:ring-sapphire focus:border-transparent"
                >
                  <option value="all">All Sizes</option>
                  <option value="small">1-3 ct</option>
                  <option value="medium">3-5 ct</option>
                  <option value="large">5+ ct</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* Gemstone Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {sapphireVariants.map((sapphire) => (
            <div key={sapphire.id} className="bg-white rounded-lg shadow-gem hover:shadow-luxury transition-shadow duration-300 overflow-hidden">
              <div className="aspect-square bg-gray-50 flex items-center justify-center p-8">
                <img 
                  src={sapphire.image} 
                  alt={sapphire.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="p-6">
                <h4 className="sosna-card-title text-lg font-semibold text-charcoal mb-3">
                  {sapphire.name}
                </h4>
                <div className="flex items-center justify-between">
                  <span className="sosna-price text-navy font-medium">
                    Ask for Price
                  </span>
                  <button 
                    className="flex items-center gap-2 bg-sapphire hover:bg-blue-600 text-white px-4 py-2 rounded-full transition-colors duration-200"
                    data-testid={`inquiry-${sapphire.id}`}
                  >
                    <Mail className="h-4 w-4" />
                    <span className="sosna-button">Inquire</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Gemstone Details Section */}
        <div className="bg-white rounded-xl shadow-gem p-8 lg:p-12">
          <h3 className="sosna-section-title text-3xl text-charcoal mb-8 text-center">
            About Ceylon Blue Sapphire
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div>
                <h4 className="sosna-detail-title text-xl text-navy mb-3">Origin & Rarity</h4>
                <p className="sosna-body text-charcoal">
                  Ceylon Blue Sapphires are exclusively mined in Sri Lanka, formerly known as Ceylon. 
                  The island's unique geological conditions create sapphires with exceptional clarity 
                  and the coveted cornflower blue color that has made them legendary among collectors 
                  and connoisseurs worldwide.
                </p>
              </div>

              <div>
                <h4 className="sosna-detail-title text-xl text-navy mb-3">Color & Clarity</h4>
                <p className="sosna-body text-charcoal">
                  These sapphires exhibit a mesmerizing range of blue hues, from delicate sky blue 
                  to deep royal blue. The finest specimens display excellent clarity with minimal 
                  inclusions, allowing maximum light to dance through the gemstone and create 
                  breathtaking brilliance.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="sosna-detail-title text-xl text-navy mb-3">Cultural Significance</h4>
                <p className="sosna-body text-charcoal">
                  Throughout history, blue sapphires have symbolized nobility, truth, and divine 
                  favor. Royal families have treasured Ceylon sapphires for their beauty and 
                  believed metaphysical properties. They are said to bring wisdom, protection, 
                  and good fortune to their wearers.
                </p>
              </div>

              <div>
                <h4 className="sosna-detail-title text-xl text-navy mb-3">Investment Value</h4>
                <p className="sosna-body text-charcoal">
                  Ceylon Blue Sapphires represent exceptional investment opportunities due to their 
                  rarity, enduring beauty, and consistently strong market demand. High-quality 
                  specimens continue to appreciate in value, making them both stunning jewelry 
                  centerpieces and valuable assets.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Floating CTA Button */}
        <div className="fixed bottom-8 right-8 z-50">
          <button className="bg-gold hover:bg-gold-dark text-white px-6 py-3 rounded-full shadow-luxury hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center gap-2">
            <span className="text-xl">💬</span>
            <span className="sosna-button font-medium">Ask Price Now</span>
          </button>
        </div>
      </div>
    </div>
  );
}