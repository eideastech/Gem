import { useQuery } from "@tanstack/react-query";
import type { Gem } from "@shared/schema";
import newCeylonSapphireImage from "@assets/unnamed (6)_1758781888189.webp";
import newPadparadschaImage from "@assets/Gemini_Generated_Image_uugmn0uugmn0uugm_1758782491129.webp";
import ceylonRubyImage from "@assets/Obrazek_04.12.2022_v_21.06_1755801197669.webp";
import ceylonEmeraldImage from "@assets/Obrazek_04.12.2022_v_21.15_1755801353646.webp";
import goldenRingsImage from "@assets/IMG_8753_1756050526831.webp";
import silverPendantsImage from "@assets/ChatGPT Image Aug 25, 2025, 11_56_45 AM_1756103308502.webp";

const ceylonGems = [
  {
    name: "Ceylon Blue Sapphire",
    type: "sapphire",
    image: newCeylonSapphireImage,
    caratRange: "2.50 - 15.00 ct",
    origin: "Ratnapura, Sri Lanka",
    description: "Natural",
    color: "text-sapphire"
  },
  {
    name: "Padparadscha",
    type: "sapphire",
    image: newPadparadschaImage,
    caratRange: "1.25 - 8.50 ct",
    origin: "Ratnapura, Sri Lanka",
    description: "Rare",
    color: "text-ruby"
  },
  {
    name: "Alexandrite",
    type: "alexandrite",
    image: "/src/assets/3.jpg",
    caratRange: "0.75 - 5.00 ct",
    origin: "Ratnapura, Sri Lanka",
    description: "Color Change",
    color: "text-emerald"
  },
  {
    name: "Cat's Eye",
    type: "chrysoberyl",
    image: "/src/assets/4.jpg",
    caratRange: "3.00 - 12.00 ct",
    origin: "Ratnapura, Sri Lanka",
    description: "Certified",
    color: "text-gold-dark"
  },
  {
    name: "Star Sapphire",
    type: "sapphire",
    image: "/src/assets/5.jpg",
    caratRange: "5.00 - 25.00 ct",
    origin: "Ratnapura, Sri Lanka",
    description: "Asterism",
    color: "text-sapphire"
  },
  {
    name: "Ruby",
    type: "ruby",
    image: "/src/assets/6.jpg",
    caratRange: "1.50 - 10.00 ct",
    origin: "Ratnapura, Sri Lanka",
    description: "Natural",
    color: "text-ruby"
  },
  {
    name: "Spinel",
    type: "spinel",
    image: "/src/assets/7.jpg",
    caratRange: "2.00 - 8.00 ct",
    origin: "Ratnapura, Sri Lanka",
    description: "Certified",
    color: "text-ruby"
  },
  {
    name: "Tourmaline",
    type: "tourmaline",
    image: "/src/assets/8.jpg",
    caratRange: "1.00 - 6.00 ct",
    origin: "Ratnapura, Sri Lanka",
    description: "Quality",
    color: "text-emerald"
  }
];

export default function CeylonGemsCabinet() {
  return (
    <section id="ceylon-gems" className="py-20 bg-pearl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-serif font-bold text-charcoal mb-6" data-testid="ceylon-cabinet-title">
            Ceylon's Crown Jewels
          </h2>
          <p className="text-xl text-navy max-w-4xl mx-auto leading-relaxed" data-testid="ceylon-cabinet-description">
            Discover authentic Sri Lankan gemstones from the legendary "Island of Gems." Each precious stone is carefully 
            sourced from the historic mines of Ratnapura, where nature has crafted these treasures over millions of years. 
            Our Ceylon gems represent the finest examples of natural beauty, perfect for discerning European collectors.
          </p>
        </div>

        {/* Related Gemstone Collections Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-serif font-bold text-charcoal mb-4" data-testid="gem-cabinet-subtitle">
              Discover Our Gem Cabinet
            </h3>
            <p className="text-lg text-navy max-w-3xl mx-auto leading-relaxed">
              Explore the rich variety of Sri Lankan gemstones
            </p>
            <p className="text-base text-navy max-w-4xl mx-auto mt-4 leading-relaxed">
              Each gemstone in our curated collection represents the pinnacle of Ceylon's geological artistry. From the legendary cornflower blue sapphires to the rare padparadscha, every stone tells a story of millions of years in formation, bringing you the Earth's most treasured natural masterpieces.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="group relative overflow-hidden rounded-xl shadow-gem hover:shadow-luxury transition-all duration-300">
              <img 
                src={newCeylonSapphireImage} 
                alt="Ceylon Blue Sapphires"
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                data-testid="related-sapphires-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h4 className="font-serif font-bold text-lg">Ceylon Sapphires</h4>
                <p className="text-sm opacity-90">Royal Blue Collection</p>
              </div>
            </div>
            
            <div className="group relative overflow-hidden rounded-xl shadow-gem hover:shadow-luxury transition-all duration-300">
              <img 
                src={newPadparadschaImage} 
                alt="Padparadscha Sapphires"
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                data-testid="related-padparadscha-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h4 className="font-serif font-bold text-lg">Padparadscha</h4>
                <p className="text-sm opacity-90">Sunset Treasures</p>
              </div>
            </div>
            
            <div className="group relative overflow-hidden rounded-xl shadow-gem hover:shadow-luxury transition-all duration-300">
              <img 
                src={ceylonRubyImage} 
                alt="Ceylon Rubies"
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                data-testid="related-rubies-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h4 className="font-serif font-bold text-lg">Ceylon Rubies</h4>
                <p className="text-sm opacity-90">Pigeon Blood Red</p>
              </div>
            </div>
            
            <div className="group relative overflow-hidden rounded-xl shadow-gem hover:shadow-luxury transition-all duration-300">
              <img 
                src={ceylonEmeraldImage} 
                alt="Ceylon Emeralds"
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                data-testid="related-emeralds-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h4 className="font-serif font-bold text-lg">Ceylon Emeralds</h4>
                <p className="text-sm opacity-90">Vivid Green Gems</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div className="group relative overflow-hidden rounded-xl shadow-gem hover:shadow-luxury transition-all duration-300">
              <img 
                src={goldenRingsImage} 
                alt="Golden Jewelry Collection"
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                data-testid="related-golden-jewelry-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h4 className="font-serif font-bold text-lg">Golden Jewelry</h4>
                <p className="text-sm opacity-90">Handcrafted Elegance</p>
              </div>
            </div>
            
            <div className="group relative overflow-hidden rounded-xl shadow-gem hover:shadow-luxury transition-all duration-300">
              <img 
                src={silverPendantsImage} 
                alt="Silver Pendant Collection"
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                data-testid="related-silver-jewelry-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h4 className="font-serif font-bold text-lg">Silver Collection</h4>
                <p className="text-sm opacity-90">Premium Pendants</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {ceylonGems.map((gem, index) => (
            <div 
              key={gem.name} 
              className="group bg-white rounded-2xl shadow-gem hover:shadow-luxury transition-all duration-500 transform hover:-translate-y-3 overflow-hidden"
              data-testid={`ceylon-gem-${index}`}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={gem.image} 
                  alt={gem.name}
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
                  data-testid={`ceylon-gem-image-${index}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 text-xs font-semibold rounded-full bg-white bg-opacity-90 ${gem.color}`}>
                    {gem.description}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-charcoal mb-2 group-hover:text-sapphire transition-colors duration-300" data-testid={`ceylon-gem-name-${index}`}>
                  {gem.name}
                </h3>
                <p className={`${gem.color} font-semibold mb-2 text-sm`} data-testid={`ceylon-gem-carat-${index}`}>
                  {gem.caratRange}
                </p>
                <p className="text-sm text-navy mb-4" data-testid={`ceylon-gem-origin-${index}`}>
                  Origin: {gem.origin}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex space-x-1">
                    {[1, 2, 3].map((star) => (
                      <svg 
                        key={star} 
                        className="w-4 h-4 text-gold fill-current" 
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 2l2.09 6.26L18 9.27l-5 4.87 1.18 6.88L10 17.77l-4.18 3.25L7 14.14 2 9.27l5.91-1.01L10 2z"/>
                      </svg>
                    ))}
                  </div>
                  <span className="text-xs text-emerald font-medium bg-emerald bg-opacity-10 px-2 py-1 rounded-full">
                    Certified
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <div className="bg-ivory p-8 rounded-2xl shadow-gem max-w-4xl mx-auto">
            <h3 className="text-2xl font-serif font-bold text-charcoal mb-4">
              Why Ceylon Gems Are Special
            </h3>
            <p className="text-navy leading-relaxed mb-6">
              Sri Lanka, historically known as Ceylon, has been renowned for over 2,000 years as the 
              <strong> "Ratna-Dweepa"</strong> or Island of Gems. The unique geological conditions in Ceylon 
              have produced some of the world's finest gemstones, prized by royalty and collectors worldwide 
              for their exceptional clarity, vibrant colors, and natural beauty.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="w-12 h-12 bg-sapphire bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-sapphire" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <h4 className="font-semibold text-charcoal mb-2">Ethical Sourcing</h4>
                <p className="text-sm text-navy">Responsibly mined with fair trade practices</p>
              </div>
              <div>
                <div className="w-12 h-12 bg-emerald bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-emerald" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <h4 className="font-semibold text-charcoal mb-2">GIA Certified</h4>
                <p className="text-sm text-navy">Internationally recognized authenticity</p>
              </div>
              <div>
                <div className="w-12 h-12 bg-gold bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-gold-dark" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z"/>
                  </svg>
                </div>
                <h4 className="font-semibold text-charcoal mb-2">Investment Grade</h4>
                <p className="text-sm text-navy">Appreciating value over generations</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="text-center mt-12">
          <a 
            href="#contact" 
            className="inline-block bg-gold hover:bg-gold-dark text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-gem"
            data-testid="ceylon-cabinet-cta"
          >
            Schedule Expert Consultation
          </a>
        </div>
      </div>
    </section>
  );
}