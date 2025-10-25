import { useParams } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, Heart, Star, Shield, Truck, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'wouter';
import { useLocation } from "@/contexts/LocationContext";

interface RubyJewelry {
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

export default function RubyJewelryDetailPage() {
  const { slug } = useParams();
  const { showPrices } = useLocation();

  const { data: jewelry = [], isLoading } = useQuery<RubyJewelry[]>({
    queryKey: ['/images/jewelry/ruby-jewelry/ruby-jewelry.json'],
    enabled: true,
  });

  const product = jewelry.find(item => item.slug === slug);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <div className="animate-spin w-8 h-8 border-2 border-red-600 border-t-transparent rounded-full mx-auto"></div>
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
            <p className="text-gray-600 mb-8">The ruby jewelry piece you're looking for doesn't exist.</p>
            <Link href="/ruby-jewelry">
              <Button className="bg-red-600 hover:bg-red-700 text-white">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Ruby Jewelry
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
      <title>{product.name} - Ruby Jewelry | Manidara</title>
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
            <Link href="/ruby-jewelry" className="inline-flex items-center text-red-600 hover:text-red-700">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Ruby Jewelry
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
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              {/* Header */}
              <div>
                {product.isFeatured && (
                  <Badge className="mb-2 bg-red-100 text-red-800">Featured</Badge>
                )}
                <h1 className="text-3xl font-bold text-gray-900 mb-2" data-testid="product-title">
                  {product.name}
                </h1>
                <div className="flex items-center gap-4">
                  {showPrices && (
                    <span className="text-3xl font-bold text-red-600" data-testid="product-price">
                      ${product.price.toLocaleString()}
                    </span>
                  )}
                  {product.inStock ? (
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      In Stock
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="bg-gray-100 text-gray-800">
                      Out of Stock
                    </Badge>
                  )}
                </div>
              </div>

              {/* Description */}
              <div>
                <p className="text-gray-600 leading-relaxed" data-testid="product-description">
                  {product.description}
                </p>
              </div>

              {/* Product Details */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Product Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Metal:</span>
                      <span className="font-medium">{product.metal}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Gemstone:</span>
                      <span className="font-medium">{product.primaryGem}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Type:</span>
                      <span className="font-medium">{product.type}</span>
                    </div>
                    {product.details.caratWeight && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Carat Weight:</span>
                        <span className="font-medium">{product.details.caratWeight}</span>
                      </div>
                    )}
                  </div>
                  <div className="space-y-2">
                    {product.details.cut && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Cut:</span>
                        <span className="font-medium">{product.details.cut}</span>
                      </div>
                    )}
                    {product.details.color && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Color:</span>
                        <span className="font-medium">{product.details.color}</span>
                      </div>
                    )}
                    {product.details.clarity && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Clarity:</span>
                        <span className="font-medium">{product.details.clarity}</span>
                      </div>
                    )}
                    {product.details.origin && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Origin:</span>
                        <span className="font-medium">{product.details.origin}</span>
                      </div>
                    )}
                  </div>
                </div>
                
                {product.details.setting && (
                  <div className="pt-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Setting:</span>
                      <span className="font-medium">{product.details.setting}</span>
                    </div>
                  </div>
                )}
                
                {product.details.length && (
                  <div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Length:</span>
                      <span className="font-medium">{product.details.length}</span>
                    </div>
                  </div>
                )}
                
                {product.details.certification && (
                  <div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Certification:</span>
                      <span className="font-medium">{product.details.certification}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="space-y-4 pt-6">
                <Button 
                  size="lg" 
                  className="w-full bg-red-600 hover:bg-red-700 text-white"
                  disabled={!product.inStock}
                  data-testid="add-to-cart-button"
                >
                  {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </Button>
                
                <div className="flex gap-3">
                  <Button variant="outline" size="lg" className="flex-1">
                    <Heart className="w-4 h-4 mr-2" />
                    Add to Wishlist
                  </Button>
                  <Button variant="outline" size="lg" className="flex-1">
                    <Star className="w-4 h-4 mr-2" />
                    Compare
                  </Button>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="border-t pt-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-red-600" />
                    <span className="text-gray-600">Authenticity Guaranteed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Truck className="w-5 h-5 text-red-600" />
                    <span className="text-gray-600">Free Insured Shipping</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <RotateCcw className="w-5 h-5 text-red-600" />
                    <span className="text-gray-600">30-Day Returns</span>
                  </div>
                </div>
              </div>

              {/* Tags */}
              {product.tags && product.tags.length > 0 && (
                <div className="border-t pt-6">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Tags:</h4>
                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag, index) => (
                      <Badge 
                        key={index} 
                        variant="secondary" 
                        className="bg-red-50 text-red-700 hover:bg-red-100"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
