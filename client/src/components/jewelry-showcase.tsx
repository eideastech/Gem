import { Link } from "wouter";

const jewelryCollections = [
  {
    id: "rings-blue-sapphire",
    name: "Blue Sapphire Solitaire Ring",
    type: "Ring",
    image: "/images/jewelry/rings/blue-sapphire-solitaire.png",
    gemstone: "Blue Sapphire",
    metal: "Platinum",
    price: "€5,850",
    link: "/jewelry/rings",
    color: "text-sapphire"
  },
  {
    id: "golden-earrings-luxury",
    name: "Luxury Golden Drop Earrings",
    type: "Earrings",
    image: "/images/jewelry/golden-earrings/luxury_golden_earrin_9b93bfa3.jpg",
    gemstone: "Ceylon Gems",
    metal: "18K Yellow Gold",
    price: "LKR 2,850,000",
    link: "/jewelry/golden-earrings",
    color: "text-gold"
  },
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
    id: "bracelets-diamond-tennis",
    name: "Elegant Diamond Tennis Bracelet",
    type: "Bracelet",
    image: "/images/jewelry/bracelets/elegant_diamond_tenn_91f53b33.jpg",
    gemstone: "Diamonds",
    metal: "18K White Gold",
    price: "€8,950",
    link: "/jewelry/bracelets",
    color: "text-gray-400"
  },
  {
    id: "golden-rings-emerald",
    name: "Emerald Gold Engagement Ring",
    type: "Ring",
    image: "/images/jewelry/golden-rings/Emerald_ring_yellow_gold_0deaa2ac.png",
    gemstone: "Emerald",
    metal: "18K Yellow Gold",
    price: "€4,250",
    link: "/jewelry/golden-rings",
    color: "text-emerald-600"
  },
  {
    id: "silver-earrings-amethyst",
    name: "Sterling Silver Amethyst Earrings",
    type: "Earrings",
    image: "/images/jewelry/silver-earrings/sterling_silver_amethyst_earrings_f8d18865.jpg",
    gemstone: "Amethyst",
    metal: "Sterling Silver",
    price: "$185 USD",
    link: "/jewelry/silver-earrings",
    color: "text-purple-600"
  },
  {
    id: "golden-pendants-luxury",
    name: "Professional Golden Pendant",
    type: "Pendant",
    image: "/images/jewelry/golden-pendants/professional_golden__6e080a57.jpg",
    gemstone: "Rare Ceylon Gem",
    metal: "18K Yellow Gold",
    price: "LKR 1,650,000",
    link: "/jewelry/golden-pendants",
    color: "text-gold"
  },
  {
    id: "silver-rings-gemstone",
    name: "Sterling Silver Gemstone Ring",
    type: "Ring",
    image: "/images/jewelry/silver-rings/sterling_silver_ring_4deb4d33.jpg",
    gemstone: "Natural Gemstone",
    metal: "Sterling Silver",
    price: "$295 USD",
    link: "/jewelry/silver-rings",
    color: "text-sapphire"
  },
  {
    id: "earrings-sapphire-stud",
    name: "Blue Sapphire Stud Earrings",
    type: "Earrings",
    image: "/images/jewelry/earrings/blue-sapphire-stud.png",
    gemstone: "Blue Sapphire",
    metal: "Platinum",
    price: "€3,450",
    link: "/jewelry/earrings",
    color: "text-sapphire"
  },
  {
    id: "pendants-sapphire",
    name: "Ceylon Sapphire Pendant",
    type: "Pendant",
    image: "/images/jewelry/pendants/sapphire-pendant.png",
    gemstone: "Ceylon Sapphire",
    metal: "18K White Gold",
    price: "€2,850",
    link: "/jewelry/pendants",
    color: "text-sapphire"
  },
  {
    id: "silver-bracelets-sapphire",
    name: "Sterling Silver Sapphire Bracelet",
    type: "Bracelet",
    image: "/images/jewelry/silver-bracelets/sterling_silver_bracelet_with_sapphire_chain_01a8c0a1.jpg",
    gemstone: "Blue Sapphire",
    metal: "Sterling Silver",
    price: "$425 USD",
    link: "/silver-bracelet",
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
          
          {/* Jewelry by Type Images */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 max-w-6xl mx-auto my-12">
            <Link href="/jewelry/rings" className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
              <img 
                src="/images/jewelry/rings/blue-sapphire-solitaire.png" 
                alt="Rings" 
                className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-3">
                <span className="text-white font-semibold text-sm">Rings</span>
              </div>
            </Link>
            
            <Link href="/jewelry/earrings" className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
              <img 
                src="/images/jewelry/earrings/blue-sapphire-stud.png" 
                alt="Earrings" 
                className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-3">
                <span className="text-white font-semibold text-sm">Earrings</span>
              </div>
            </Link>
            
            <Link href="/jewelry/pendants" className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
              <img 
                src="/images/jewelry/pendants/sapphire-pendant.png" 
                alt="Pendants" 
                className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-3">
                <span className="text-white font-semibold text-sm">Pendants</span>
              </div>
            </Link>
            
            <Link href="/jewelry/bracelets" className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
              <img 
                src="/images/jewelry/bracelets/elegant_diamond_tenn_91f53b33.jpg" 
                alt="Bracelets" 
                className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-3">
                <span className="text-white font-semibold text-sm">Bracelets</span>
              </div>
            </Link>
            
            <Link href="/jewelry/golden-rings" className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
              <img 
                src="/images/jewelry/golden-rings/Emerald_ring_yellow_gold_0deaa2ac.png" 
                alt="Golden Rings" 
                className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-3">
                <span className="text-white font-semibold text-sm">Golden Rings</span>
              </div>
            </Link>
            
            <Link href="/jewelry/golden-pendants" className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
              <img 
                src="/images/jewelry/golden-pendants/professional_golden__6e080a57.jpg" 
                alt="Golden Pendants" 
                className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-3">
                <span className="text-white font-semibold text-sm">Golden Pendants</span>
              </div>
            </Link>
            
            <Link href="/jewelry/golden-earrings" className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
              <img 
                src="/images/jewelry/golden-earrings/luxury_golden_earrin_9b93bfa3.jpg" 
                alt="Golden Earrings" 
                className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-3">
                <span className="text-white font-semibold text-sm">Golden Earrings</span>
              </div>
            </Link>
            
            <Link href="/jewelry/silver-rings" className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
              <img 
                src="/images/jewelry/silver-rings/sterling_silver_ring_4deb4d33.jpg" 
                alt="Silver Rings" 
                className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-3">
                <span className="text-white font-semibold text-sm">Silver Rings</span>
              </div>
            </Link>
            
            <Link href="/jewelry/silver-earrings" className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
              <img 
                src="/images/jewelry/silver-earrings/sterling_silver_amethyst_earrings_f8d18865.jpg" 
                alt="Silver Earrings" 
                className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-3">
                <span className="text-white font-semibold text-sm">Silver Earrings</span>
              </div>
            </Link>
            
            <Link href="/jewelry/silver-pendants" className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
              <img 
                src="/images/jewelry/silver-pendants/sterling_silver_amet_8ff96308.jpg" 
                alt="Silver Pendants" 
                className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-3">
                <span className="text-white font-semibold text-sm">Silver Pendants</span>
              </div>
            </Link>
            
            <Link href="/silver-bracelet" className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
              <img 
                src="/images/jewelry/silver-bracelets/sterling_silver_bracelet_with_sapphire_chain_01a8c0a1.jpg" 
                alt="Silver Bracelets" 
                className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-3">
                <span className="text-white font-semibold text-sm">Silver Bracelets</span>
              </div>
            </Link>
          </div>
          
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
