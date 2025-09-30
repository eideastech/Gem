import { Link } from "wouter";

const jewelryCollections = [
  {
    id: "silver-pendants-amethyst",
    name: "Sterling Silver Amethyst Pendant",
    type: "Pendant",
    image: "/images/jewelry/silver-pendants/sterling_silver_amet_8ff96308.jpg",
    gemstone: "Amethyst",
    metal: "Sterling Silver",
    price: "$125 USD",
    link: "/jewelry/silver-pendants",
    color: "text-purple-600"
  },
  {
    id: "golden-earrings-emerald",
    name: "18K Golden Emerald Earrings",
    type: "Earrings",
    image: "/images/jewelry/golden-earrings/18k_yellow_gold_emer_bb4bc0f0.jpg",
    gemstone: "Emerald",
    metal: "18K Yellow Gold",
    price: "LKR 1,850,000",
    link: "/jewelry/golden-earrings",
    color: "text-emerald-600"
  },
  {
    id: "silver-pendants-sapphire",
    name: "Sterling Silver Blue Sapphire Pendant",
    type: "Pendant",
    image: "/images/jewelry/silver-pendants/sterling_silver_sapp_c397feb3.jpg",
    gemstone: "Blue Sapphire",
    metal: "Sterling Silver",
    price: "$195 USD",
    link: "/jewelry/silver-pendants",
    color: "text-sapphire"
  },
  {
    id: "golden-earrings-ruby",
    name: "18K Golden Ruby Drop Earrings",
    type: "Earrings",
    image: "/images/jewelry/golden-earrings/18k_yellow_gold_ruby_c62ddf33.jpg",
    gemstone: "Ruby",
    metal: "18K Yellow Gold",
    price: "LKR 2,350,000",
    link: "/jewelry/golden-earrings",
    color: "text-ruby"
  },
  {
    id: "silver-pendants-citrine",
    name: "Sterling Silver Citrine Pendant",
    type: "Pendant",
    image: "/images/jewelry/silver-pendants/sterling_silver_citr_b6cd8752.jpg",
    gemstone: "Citrine",
    metal: "Sterling Silver",
    price: "$85 USD",
    link: "/jewelry/silver-pendants",
    color: "text-yellow-600"
  },
  {
    id: "golden-earrings-tanzanite",
    name: "18K Golden Tanzanite Earrings",
    type: "Earrings",
    image: "/images/jewelry/golden-earrings/18k_yellow_gold_tanz_2dbef0e0.jpg",
    gemstone: "Tanzanite",
    metal: "18K Yellow Gold",
    price: "LKR 3,250,000",
    link: "/jewelry/golden-earrings",
    color: "text-indigo-600"
  },
  {
    id: "silver-pendants-garnet",
    name: "Sterling Silver Garnet Pendant",
    type: "Pendant",
    image: "/images/jewelry/silver-pendants/sterling_silver_garn_77d35c95.jpg",
    gemstone: "Garnet",
    metal: "Sterling Silver",
    price: "$95 USD",
    link: "/jewelry/silver-pendants",
    color: "text-red-700"
  },
  {
    id: "golden-earrings-sapphire",
    name: "18K Golden Blue Sapphire Earrings",
    type: "Earrings",
    image: "/images/jewelry/golden-earrings/18k_yellow_gold_blue_6a7f77b5.jpg",
    gemstone: "Blue Sapphire",
    metal: "18K Yellow Gold",
    price: "LKR 2,850,000",
    link: "/jewelry/golden-earrings",
    color: "text-sapphire"
  }
];

export default function JewelryShowcase() {
  return (
    <section id="jewelry" className="py-24 bg-white relative overflow-hidden">
      {/* Elegant background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(59, 130, 246, 0.3) 1px, transparent 0)',
          backgroundSize: '20px 20px'
        }}></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Decorative border */}
        <div className="w-24 h-1 bg-gradient-to-r from-sapphire via-emerald to-ruby mx-auto mb-8 rounded-full"></div>
        
        <div className="text-center mb-18">
          <h2 className="text-5xl font-serif font-bold text-charcoal mb-4" data-testid="jewelry-showcase-title">
            Discover Our Jewelry Cabinet
          </h2>
          <p className="text-lg text-sapphire font-medium mb-6" data-testid="jewelry-showcase-subtitle">
            Explore our exquisite handcrafted jewelry collection
          </p>
          <p className="text-lg text-navy max-w-4xl mx-auto leading-relaxed" data-testid="jewelry-showcase-description">
            Each piece in our curated jewelry collection showcases the finest Ceylon gemstones set in premium metals. 
            From elegant silver pendants to luxurious golden earrings, every design combines traditional craftsmanship 
            with contemporary elegance, creating timeless pieces that celebrate the beauty of authentic Sri Lankan gems.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {jewelryCollections.map((item) => (
            <Link 
              key={item.id} 
              href={item.link}
              className="jewelry-showcase-tile"
            >
              <div className="bg-gradient-to-br from-white to-ivory rounded-2xl shadow-gem hover:shadow-luxury transition-all duration-500 transform hover:-translate-y-3 overflow-hidden group border border-gold border-opacity-20">
                <div className="relative overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-700"
                    data-testid={`jewelry-image-${item.id}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-3 right-3">
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-emerald text-white shadow-sm">
                      {item.type}
                    </span>
                  </div>
                </div>
                <div className="p-6 bg-gradient-to-b from-transparent to-ivory/30">
                  <h3 className="text-xl font-serif font-bold text-charcoal mb-2 group-hover:text-sapphire transition-colors duration-300" data-testid={`jewelry-name-${item.id}`}>
                    {item.name}
                  </h3>
                  <p className={`${item.color} font-semibold mb-2 text-sm`} data-testid={`jewelry-gemstone-${item.id}`}>
                    {item.gemstone}
                  </p>
                  <p className="text-sm text-navy mb-2" data-testid={`jewelry-metal-${item.id}`}>
                    {item.metal}
                  </p>
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <span className="text-lg font-bold text-emerald" data-testid={`jewelry-price-${item.id}`}>
                      {item.price}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-ivory via-white to-ivory p-8 rounded-2xl shadow-luxury max-w-2xl mx-auto border border-gold border-opacity-20">
            <h3 className="text-2xl font-serif font-bold text-charcoal mb-4">
              Handcrafted Excellence
            </h3>
            <p className="text-navy mb-6 leading-relaxed">
              Our jewelry collection features authentic Ceylon gemstones set in premium metals, 
              combining traditional Sri Lankan craftsmanship with modern design sensibilities.
            </p>
            <Link 
              href="/jewelry" 
              className="inline-block bg-gradient-to-r from-emerald to-sapphire hover:from-emerald hover:to-blue-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-luxury"
              data-testid="explore-jewelry-cta"
            >
              Explore Collections
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
