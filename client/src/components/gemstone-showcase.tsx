import { Link } from "wouter";

const gemstones = [
  {
    name: "BLUE SAPPHIRE",
    category: "Precious Gemstones",
    image: "/attached_assets/royal-blue-sapphire_1759932121600.webp",
    link: "/ceylon-blue-sapphire"
  },
  {
    name: "RUBY",
    category: "Precious Gemstones",
    image: "/attached_assets/Cornflower Blue shppier_1759932121599.webp",
    link: "/ceylon-ruby"
  },
  {
    name: "YELLOW SAPPHIRE",
    category: "Precious Gemstones",
    image: "/attached_assets/08 Yellow sapphire Vintage Earrings - 14K Gold_1760509891394.webp",
    link: "/ceylon-yellow-sapphire"
  },
  {
    name: "PINK SAPPHIRE",
    category: "Precious Gemstones",
    image: "/attached_assets/01 Pink Sapphire Halo Ring - Platinum_1760459959119.webp",
    link: "/ceylon-pink-sapphire"
  },
  {
    name: "WHITE SAPPHIRE",
    category: "Precious Gemstones",
    image: "/attached_assets/01 Ceylon Blue Sapphire Engagement Ring_1760520135499.webp",
    link: "/ceylon-white-sapphire"
  },
  {
    name: "PADPARADSCHA",
    category: "Precious Gemstones",
    image: "/attached_assets/Blue_shppier_1759932121599.webp",
    link: "/ceylon-padparadscha-sapphire"
  },
  {
    name: "STAR SAPPHIRE",
    category: "Precious Gemstones",
    image: "/attached_assets/ceylon_star_sapphire_equal_1755997508717.webp",
    link: "/ceylon-star-sapphire"
  },
  {
    name: "PURPLE SAPPHIRE",
    category: "Precious Gemstones",
    image: "/attached_assets/01 Purple Sapphire Cocktail Ring - Platinum_1760463189897.webp",
    link: "/ceylon-purple-sapphire"
  }
];

export default function GemstoneShowcase() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Ceylon's Crown Jewels
          </h2>
          <p className="text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Discover authentic Sri Lankan gemstones from the legendary "Island of Gems." Each precious stone is carefully sourced from the historic mines of Ratnapura, where nature has crafted these treasures over millions of years. Our Ceylon gems represent the finest examples of natural beauty, perfect for discerning European collectors.
          </p>
        </div>

        {/* Gemstone Grid - 2 rows x 4 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {gemstones.map((gemstone, index) => (
            <Link 
              key={index} 
              href={gemstone.link}
              className="no-underline"
            >
              <div 
                className="bg-white border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer"
                data-testid={`gemstone-card-${gemstone.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {/* Image Container */}
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-50">
                  <img 
                    src={gemstone.image}
                    alt={`${gemstone.name} - Ceylon precious gemstone`}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                
                {/* Content */}
                <div className="p-6 text-center bg-white">
                  <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">
                    {gemstone.category}
                  </p>
                  <h3 className="text-lg font-bold text-gray-900 tracking-wide">
                    {gemstone.name}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
