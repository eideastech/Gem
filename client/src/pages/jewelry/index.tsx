import { Link } from "wouter";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Card, CardContent } from "@/components/ui/card";

export default function JewelryPage() {
  // Jewelry categories with their images and descriptions
  const jewelryCategories = [
    {
      name: "Rings",
      href: "/jewelry/rings",
      image: "/images/jewelry/rings/blue-sapphire-solitaire.png",
      description: "Exquisite rings featuring Ceylon gemstones in elegant settings",
      count: "30+ designs"
    },
    {
      name: "Earrings", 
      href: "/jewelry/earrings",
      image: "/images/jewelry/earrings/blue-sapphire-stud.png",
      description: "Stunning earrings from classic studs to dramatic drops",
      count: "25+ designs"
    },
    {
      name: "Pendants",
      href: "/jewelry/pendants", 
      image: "/images/jewelry/pendants/sapphire-pendant.png",
      description: "Elegant pendants and necklaces with precious gemstones",
      count: "20+ designs"
    },
    {
      name: "Bracelets",
      href: "/jewelry/bracelets",
      image: "/images/jewelry/bracelets/elegant_diamond_tenn_91f53b33.jpg", 
      description: "Luxury bracelets including tennis and gemstone designs",
      count: "10+ designs"
    },
    {
      name: "Golden Rings",
      href: "/jewelry/golden-rings",
      image: "/images/jewelry/golden-rings/Emerald_ring_yellow_gold_0deaa2ac.png",
      description: "Premium golden rings in yellow, rose, and white gold settings",
      count: "10+ designs"
    },
    {
      name: "Golden Pendants",
      href: "/jewelry/golden-pendants",
      image: "/images/jewelry/golden-pendants/professional_golden__6e080a57.jpg",
      description: "Exquisite golden pendants featuring rare gemstones in premium gold settings",
      count: "10+ designs"
    },
    {
      name: "Golden Earrings",
      href: "/jewelry/golden-earrings", 
      image: "/images/jewelry/golden-earrings/luxury_golden_earrin_9b93bfa3.jpg",
      description: "Luxury golden earrings from refined studs to dramatic drops with genuine gemstones",
      count: "10+ designs"
    },
    {
      name: "Silver Rings",
      href: "/jewelry/silver-rings",
      image: "/images/jewelry/silver-rings/sterling_silver_ring_4deb4d33.jpg",
      description: "Sterling silver rings with natural gemstones designed for effortless style with real materials and refined detail",
      count: "18+ designs"
    },
    {
      name: "Silver Earrings",
      href: "/jewelry/silver-earrings",
      image: "/images/jewelry/silver-earrings/sterling_silver_amethyst_earrings_f8d18865.jpg",
      description: "Sterling silver earrings set with vibrant gemstones. Classic studs and modern drops for timeless wearability",
      count: "15+ designs"
    },
    {
      name: "Silver Pendants",
      href: "/jewelry/silver-pendants",
      image: "/images/jewelry/silver-pendants/sterling_silver_amet_8ff96308.jpg",
      description: "Explore silver pendants featuring natural gemstones. From minimal everyday necklaces to eye-catching accents",
      count: "19+ designs"
    },
    {
      name: "Silver Bracelets",
      href: "/silver-bracelet",
      image: "/images/jewelry/silver-bracelets/sterling_silver_bracelet_with_sapphire_chain_01a8c0a1.jpg",
      description: "Elegant silver bracelets with genuine gemstones. Contemporary designs crafted in sterling silver with authentic stones",
      count: "42+ designs"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header with Breadcrumbs */}
      <div className="bg-white dark:bg-gray-800 border-b">
        <div className="container mx-auto px-4 py-4">
          <Breadcrumbs 
            items={[
              { label: "Home", href: "/" },
              { label: "Jewelry" }
            ]} 
          />
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4" data-testid="jewelry-page-title">
            Jewelry Collection
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Discover our exquisite collection of handcrafted jewelry featuring authentic Ceylon gemstones. 
            Each piece is meticulously designed to showcase the natural beauty and brilliance of our precious stones.
          </p>
        </div>

        {/* Jewelry Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {jewelryCategories.map((category) => (
            <Link key={category.name} href={category.href} className="group">
              <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl group-hover:scale-105">
                <div className="aspect-square overflow-hidden bg-white">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    data-testid={`jewelry-category-${category.name.toLowerCase().replace(/\s+/g, '-')}`}
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {category.name}
                    </h3>
                    <span className="text-sm text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                      {category.count}
                    </span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                    {category.description}
                  </p>
                  <div className="mt-4 flex items-center text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300">
                    <span className="text-sm font-medium">Explore Collection</span>
                    <svg className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Additional Information */}
        <div className="mt-16 text-center">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-8 max-w-4xl mx-auto">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Why Choose Ceylon Crown Jewels?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-gray-600 dark:text-gray-300">
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white mb-2">Authentic Ceylon Gems</h3>
                <p>Direct sourcing from Sri Lanka's legendary gemstone mines, ensuring authenticity and quality.</p>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white mb-2">Expert Craftsmanship</h3>
                <p>Each piece is handcrafted by skilled artisans using traditional techniques and modern precision.</p>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white mb-2">Investment Value</h3>
                <p>Our gemstones are carefully selected for their rarity and investment potential.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}