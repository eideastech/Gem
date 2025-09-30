import { useQuery } from "@tanstack/react-query";
import type { Gem } from "@shared/schema";
import newCeylonBlueSapphireImage from "@assets/b_s_main_1758940626422.webp";

const ceylonGems = [
  {
    name: "Ceylon Blue Sapphire",
    type: "sapphire",
    image: newCeylonBlueSapphireImage,
    caratRange: "2.50 - 15.00 ct",
    origin: "Ratnapura, Sri Lanka",
    description: "Natural",
    color: "text-sapphire"
  },
  {
    name: "Padparadscha",
    type: "sapphire",
    image: "/attached_assets/Padparadscha_mainSep 29, 2025, 02_32_06 PM_1759144781935.webp",
    caratRange: "1.25 - 8.50 ct",
    origin: "Ratnapura, Sri Lanka",
    description: "Rare",
    color: "text-ruby"
  },
  {
    name: "Alexandrite",
    type: "alexandrite",
    image: "/attached_assets/Alexandrite_Image Sep 29, 2025, 03_16_22 PM_1759144793318.png",
    caratRange: "0.75 - 5.00 ct",
    origin: "Ratnapura, Sri Lanka",
    description: "Color Change",
    color: "text-emerald"
  },
  {
    name: "Cat's Eye",
    type: "chrysoberyl",
    image: "/attached_assets/Cat's Eye_Image Sep 29, 2025, 04_06_18 PM_1759144804104.webp",
    caratRange: "3.00 - 12.00 ct",
    origin: "Ratnapura, Sri Lanka",
    description: "Certified",
    color: "text-gold-dark"
  },
  {
    name: "Star Sapphire",
    type: "sapphire",
    image: "/attached_assets/Star Sapphire_Image Sep 29, 2025, 05_09_36 PM_1759146083135.webp",
    caratRange: "5.00 - 25.00 ct",
    origin: "Ratnapura, Sri Lanka",
    description: "Asterism",
    color: "text-sapphire"
  },
  {
    name: "Ruby",
    type: "ruby",
    image: "/attached_assets/Ruby_Image Sep 29, 2025, 04_19_42 PM_1759146094152.webp",
    caratRange: "1.50 - 10.00 ct",
    origin: "Ratnapura, Sri Lanka",
    description: "Natural",
    color: "text-ruby"
  },
  {
    name: "Spinel",
    type: "spinel",
    image: "/attached_assets/Spinel_Image Sep 29, 2025, 04_27_19 PM_1759146103687.webp",
    caratRange: "2.00 - 8.00 ct",
    origin: "Ratnapura, Sri Lanka",
    description: "Certified",
    color: "text-ruby"
  },
  {
    name: "Tourmaline",
    type: "tourmaline",
    image: "/attached_assets/Tourmaline_Image Sep 29, 2025, 04_32_24 PM_1759146113128.webp",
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
        
        <div className="mt-16">
          <h3 className="text-5xl font-serif font-bold text-charcoal mb-16 text-center tracking-wide">
            THE ISLAND OF GEMS HERITAGE
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <p className="text-lg text-charcoal leading-relaxed">
                Natural Sri Lankan gemstones are among the Earth's most beautiful and rarest treasures. For over 2,000 years, 
                the ancient island of Ceylon has been renowned as the <strong>'Ratna-Dweepa'</strong> or Island of Gems, 
                producing some of the world's finest sapphires, rubies, and rare gemstones.
              </p>
              <p className="text-lg text-charcoal leading-relaxed">
                Each stone is unique, shaped over millions of years through geological processes in the gem-rich gravels of Ratnapura, 
                giving Ceylon gems their extraordinary <strong>color, brilliance, and inner charm</strong>. From the legendary 
                cornflower blue of Ceylon sapphires to the rare lotus blossom hue of padparadscha, these gemstones captivate with 
                their diversity and timeless beauty.
              </p>
              <p className="text-lg text-charcoal leading-relaxed">
                European collectors particularly value Ceylon gems for their <strong>exceptional clarity, natural beauty, and ethical sourcing</strong>, 
                making them the perfect choice for both investment and luxury jewelry collections.
              </p>
            </div>
            
            <div className="flex justify-center lg:justify-end">
              <img 
                src="/attached_assets/a500f3f2-0553-43af-a444-96de019a0023_1759275163348.webp" 
                alt="Ceylon Gemstones Collection - Sapphire, Ruby, Padparadscha" 
                className="w-full max-w-lg rounded-2xl shadow-luxury"
              />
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