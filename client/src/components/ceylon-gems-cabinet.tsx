import ceylonBlueSapphireImage from "@assets/stock_images/professional_ceylon__3453354b.jpg";
import padparadscha from "@assets/stock_images/padparadscha_sapphir_a7cf3939.jpg";
import alexandriteImage from "@assets/stock_images/alexandrite_color_ch_d8cb6082.jpg";
import catsEyeImage from "@assets/stock_images/cats_eye_chrysoberyl_bb33831d.jpg";
import starSapphireImage from "@assets/stock_images/star_sapphire_asteri_ddea673c.jpg";
import rubyImage from "@assets/stock_images/ceylon_ruby_red_gems_e6a2fcf4.jpg";
import spinelImage from "@assets/stock_images/pink_spinel_gemstone_ae6697f2.jpg";
import tourmalineImage from "@assets/stock_images/green_tourmaline_gem_9c255bbf.jpg";

const ceylonGems = [
  {
    name: "Ceylon Blue Sapphire",
    type: "sapphire",
    image: ceylonBlueSapphireImage,
    caratRange: "2.50 - 15.00 ct",
    origin: "Ratnapura, Sri Lanka",
    description: "Natural",
    color: "text-sapphire"
  },
  {
    name: "Padparadscha",
    type: "sapphire",
    image: padparadscha,
    caratRange: "1.25 - 8.50 ct",
    origin: "Ratnapura, Sri Lanka",
    description: "Rare",
    color: "text-ruby"
  },
  {
    name: "Alexandrite",
    type: "alexandrite",
    image: alexandriteImage,
    caratRange: "0.75 - 5.00 ct",
    origin: "Ratnapura, Sri Lanka",
    description: "Color Change",
    color: "text-emerald"
  },
  {
    name: "Cat's Eye",
    type: "chrysoberyl",
    image: catsEyeImage,
    caratRange: "3.00 - 12.00 ct",
    origin: "Ratnapura, Sri Lanka",
    description: "Certified",
    color: "text-gold-dark"
  },
  {
    name: "Star Sapphire",
    type: "sapphire",
    image: starSapphireImage,
    caratRange: "5.00 - 25.00 ct",
    origin: "Ratnapura, Sri Lanka",
    description: "Asterism",
    color: "text-sapphire"
  },
  {
    name: "Ruby",
    type: "ruby",
    image: rubyImage,
    caratRange: "1.50 - 10.00 ct",
    origin: "Ratnapura, Sri Lanka",
    description: "Natural",
    color: "text-ruby"
  },
  {
    name: "Spinel",
    type: "spinel",
    image: spinelImage,
    caratRange: "2.00 - 8.00 ct",
    origin: "Ratnapura, Sri Lanka",
    description: "Certified",
    color: "text-ruby"
  },
  {
    name: "Tourmaline",
    type: "tourmaline",
    image: tourmalineImage,
    caratRange: "1.00 - 6.00 ct",
    origin: "Ratnapura, Sri Lanka",
    description: "Quality",
    color: "text-emerald"
  }
];

export default function CeylonGemsCabinet() {
  return (
    <section id="ceylon-gems" className="pt-20 pb-0 bg-pearl">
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
      </div>
    </section>
  );
}