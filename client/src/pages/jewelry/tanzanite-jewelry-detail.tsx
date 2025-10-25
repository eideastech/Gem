import { useParams } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, Heart, Star, Shield, Truck, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'wouter';
import { useLocation } from "@/contexts/LocationContext";

interface TanzaniteJewelry {
  slug: string;
  name: string;
  price: number;
  currency: string;
  metal: string;
  primaryGem: string;
  type: string;
  images: string[];
  thumbnail: string;
  description: string;
  details: {
    caratWeight: string;
    cut: string;
    color: string;
    clarity: string;
    origin: string;
    setting?: string;
    length?: string;
    certification?: string;
  };
  tags: string[];
  inStock: boolean;
  isFeatured: boolean;
}

export default function TanzaniteJewelryDetailPage() {
  const { slug } = useParams();
  const { showPrices } = useLocation();

  const { data: jewelry = [], isLoading } = useQuery<TanzaniteJewelry[]>({
    queryKey: ['/images/jewelry/tanzanite/tanzanite-jewelry.json'],
    enabled: true,
  });

  const product = jewelry.find(item => item.slug === slug);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <div className="animate-spin w-8 h-8 border-2 border-purple-600 border-t-transparent rounded-full mx-auto"></div>
            <p className="text-gray-600 mt-4">Loading product details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
            <p className="text-gray-600 mb-8">The tanzanite jewelry piece you're looking for doesn't exist.</p>
            <Link href="/tanzanite-jewelry">
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Tanzanite Jewelry
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* SEO Meta Tags */}
      <title>{product.name} - Tanzanite Jewelry | Manidara</title>
      <meta 
        name="description" 
        content={`${product.description} Featuring ${product.primaryGem} in ${product.metal}. ${product.details.caratWeight} ${product.details.cut} cut. Premium Ceylon jewelry.`} 
      />
      <meta property="og:title" content={`${product.name} | Manidara`} />
      <meta property="og:description" content={product.description} />
      <meta property="og:image" content={product.thumbnail} />
      <meta property="og:type" content="product" />

      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-8">
          {/* Breadcrumb */}
          <div className="mb-8">
            <Link href="/tanzanite-jewelry" className="inline-flex items-center text-purple-600 hover:text-purple-700">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Tanzanite Jewelry
            </Link>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Product Images */}
            <div className="space-y-4">
              <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                <img
                  src={product.images[0] || product.thumbnail}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  data-testid={`product-main-image-${product.slug}`}
                />
              </div>
              
              {/* Additional Images */}
              {product.images && product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {product.images.slice(0, 4).map((image, index) => (
                    <div key={index} className="aspect-square rounded-lg overflow-hidden bg-gray-100 cursor-pointer hover:opacity-80">
                      <img
                        src={image}
                        alt={`${product.name} view ${index + 1}`}
                        className="w-full h-full object-cover"
                        data-testid={`product-thumbnail-${product.slug}-${index}`}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              {/* Product Header */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  {product.isFeatured && (
                    <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                      <Star className="w-3 h-3 mr-1" />
                      Featured
                    </Badge>
                  )}
                  {product.inStock ? (
                    <Badge variant="secondary" className="bg-green-100 text-green-700">
                      In Stock
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="bg-red-100 text-red-700">
                      Out of Stock
                    </Badge>
                  )}
                </div>
                
                <h1 className="text-3xl font-bold text-gray-900 mb-2" data-testid={`product-title-${product.slug}`}>
                  {product.name}
                </h1>
                
                {showPrices && (
                  <div className="text-3xl font-bold text-purple-600 mb-4" data-testid={`product-price-${product.slug}`}>
                    {product.currency === 'USD' ? '$' : product.currency + ' '}
                    {product.price.toLocaleString()}
                  </div>
                )}
              </div>

              {/* Product Description */}
              <div>
                <p className="text-gray-600 text-lg leading-relaxed" data-testid={`product-description-${product.slug}`}>
                  {product.description}
                </p>
              </div>

              {/* Product Details */}
              <div className="bg-purple-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-purple-900 mb-4">Product Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm font-medium text-gray-700">Primary Gem:</span>
                      <span className="ml-2 text-sm text-gray-900" data-testid={`product-gem-${product.slug}`}>
                        {product.primaryGem}
                      </span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Metal:</span>
                      <span className="ml-2 text-sm text-gray-900" data-testid={`product-metal-${product.slug}`}>
                        {product.metal}
                      </span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Type:</span>
                      <span className="ml-2 text-sm text-gray-900" data-testid={`product-type-${product.slug}`}>
                        {product.type}
                      </span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Carat Weight:</span>
                      <span className="ml-2 text-sm text-gray-900" data-testid={`product-carat-${product.slug}`}>
                        {product.details.caratWeight}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm font-medium text-gray-700">Cut:</span>
                      <span className="ml-2 text-sm text-gray-900" data-testid={`product-cut-${product.slug}`}>
                        {product.details.cut}
                      </span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Color:</span>
                      <span className="ml-2 text-sm text-gray-900" data-testid={`product-color-${product.slug}`}>
                        {product.details.color}
                      </span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Clarity:</span>
                      <span className="ml-2 text-sm text-gray-900" data-testid={`product-clarity-${product.slug}`}>
                        {product.details.clarity}
                      </span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Origin:</span>
                      <span className="ml-2 text-sm text-gray-900" data-testid={`product-origin-${product.slug}`}>
                        {product.details.origin}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Additional Details */}
                {(product.details.setting || product.details.certification) && (
                  <div className="mt-4 pt-4 border-t border-purple-200">
                    <div className="space-y-2">
                      {product.details.setting && (
                        <div>
                          <span className="text-sm font-medium text-gray-700">Setting:</span>
                          <span className="ml-2 text-sm text-gray-900" data-testid={`product-setting-${product.slug}`}>
                            {product.details.setting}
                          </span>
                        </div>
                      )}
                      {product.details.certification && (
                        <div>
                          <span className="text-sm font-medium text-gray-700">Certification:</span>
                          <span className="ml-2 text-sm text-gray-900" data-testid={`product-certification-${product.slug}`}>
                            {product.details.certification}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Product Tags */}
              {product.tags && product.tags.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">Tags:</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-purple-600 border-purple-300">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="space-y-4">
                <div className="flex gap-3">
                  <Button 
                    className="flex-1 bg-purple-600 hover:bg-purple-700 text-white"
                    disabled={!product.inStock}
                    data-testid={`add-to-cart-${product.slug}`}
                  >
                    {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </Button>
                  <Button 
                    variant="outline" 
                    size="icon"
                    className="text-purple-600 border-purple-300 hover:bg-purple-50"
                    data-testid={`wishlist-${product.slug}`}
                  >
                    <Heart className="w-4 h-4" />
                  </Button>
                </div>

                <Button 
                  variant="outline" 
                  className="w-full text-purple-600 border-purple-300 hover:bg-purple-50"
                  data-testid={`inquire-now-${product.slug}`}
                >
                  Inquire Now
                </Button>
              </div>

              {/* Service Info */}
              <div className="border-t pt-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Shield className="w-4 h-4 mr-2 text-purple-600" />
                    <span>Authenticity Guaranteed</span>
                  </div>
                  <div className="flex items-center">
                    <Truck className="w-4 h-4 mr-2 text-purple-600" />
                    <span>Free Worldwide Shipping</span>
                  </div>
                  <div className="flex items-center">
                    <RotateCcw className="w-4 h-4 mr-2 text-purple-600" />
                    <span>30-Day Returns</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="mt-16 border-t pt-16">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                About This Tanzanite Jewelry
              </h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-purple-900">Exceptional Tanzanite Quality</h3>
                  <p className="text-gray-600">
                    Our tanzanite jewelry features gemstones exclusively sourced from the Merelani Hills in Tanzania, 
                    the only place on Earth where this extraordinary gem is found. Each tanzanite displays the remarkable 
                    pleochroism that makes this stone so coveted - shifting from blue to purple to burgundy depending on 
                    the viewing angle.
                  </p>
                  <p className="text-gray-600">
                    The rarity of tanzanite, being 1000 times rarer than diamonds, makes each piece a true investment. 
                    Our stones are carefully selected for their exceptional color saturation, clarity, and brilliance.
                  </p>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-purple-900">Craftsmanship Excellence</h3>
                  <p className="text-gray-600">
                    Each piece is meticulously crafted by master jewelers who understand the unique properties of tanzanite. 
                    The settings are designed to maximize the stone's natural beauty while ensuring durability and comfort.
                  </p>
                  <p className="text-gray-600">
                    We use only the finest precious metals and employ traditional techniques combined with modern precision 
                    to create jewelry that will be treasured for generations. Every piece comes with certification of 
                    authenticity and quality.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
