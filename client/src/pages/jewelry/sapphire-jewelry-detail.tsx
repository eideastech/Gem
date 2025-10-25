import { useParams } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, Heart, Star, Shield, Truck, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'wouter';
import { useLocation } from "@/contexts/LocationContext";

interface SapphireJewelry {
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

export default function SapphireJewelryDetailPage() {
  const { slug } = useParams();
  const { showPrices } = useLocation();

  const { data: jewelry = [], isLoading } = useQuery<SapphireJewelry[]>({
    queryKey: ['/images/jewelry/sapphire/sapphire-jewelry.json'],
    enabled: true,
  });

  const product = jewelry.find(item => item.slug === slug);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <div className="animate-spin w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full mx-auto"></div>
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
            <p className="text-gray-600 mb-8">The sapphire jewelry piece you're looking for doesn't exist.</p>
            <Link href="/sapphire-jewelry">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Sapphire Jewelry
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
      <title>{product.name} - Sapphire Jewelry | Manidara</title>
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
            <Link href="/sapphire-jewelry" className="inline-flex items-center text-blue-600 hover:text-blue-700">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Sapphire Jewelry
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
              {/* Product Name and Price */}
              <div>
                <h1 className="text-3xl font-bold text-blue-900 mb-2" data-testid="product-title">
                  {product.name}
                </h1>
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">(12 reviews)</span>
                </div>
                {showPrices && (
                  <p className="text-3xl font-bold text-blue-900" data-testid="product-price">
                    ${product.price.toLocaleString()}
                  </p>
                )}
              </div>

              {/* Stock Status */}
              <div className="flex items-center gap-2">
                {product.inStock ? (
                  <>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-green-700 font-medium">In Stock</span>
                  </>
                ) : (
                  <>
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span className="text-red-700 font-medium">Out of Stock</span>
                  </>
                )}
              </div>

              {/* Product Description */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
                <p className="text-gray-600 leading-relaxed">{product.description}</p>
              </div>

              {/* Specifications */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Specifications</h3>
                <div className="bg-blue-50 rounded-lg p-4 space-y-3">
                  <div className="flex justify-between border-b border-blue-100 pb-2">
                    <span className="text-gray-600">Gemstone:</span>
                    <span className="font-medium text-blue-900">{product.primaryGem}</span>
                  </div>
                  <div className="flex justify-between border-b border-blue-100 pb-2">
                    <span className="text-gray-600">Carat Weight:</span>
                    <span className="font-medium text-blue-900">{product.details.caratWeight}</span>
                  </div>
                  <div className="flex justify-between border-b border-blue-100 pb-2">
                    <span className="text-gray-600">Cut:</span>
                    <span className="font-medium text-blue-900">{product.details.cut}</span>
                  </div>
                  <div className="flex justify-between border-b border-blue-100 pb-2">
                    <span className="text-gray-600">Color:</span>
                    <span className="font-medium text-blue-900">{product.details.color}</span>
                  </div>
                  <div className="flex justify-between border-b border-blue-100 pb-2">
                    <span className="text-gray-600">Clarity:</span>
                    <span className="font-medium text-blue-900">{product.details.clarity}</span>
                  </div>
                  <div className="flex justify-between border-b border-blue-100 pb-2">
                    <span className="text-gray-600">Origin:</span>
                    <span className="font-medium text-blue-900">{product.details.origin}</span>
                  </div>
                  <div className="flex justify-between border-b border-blue-100 pb-2">
                    <span className="text-gray-600">Metal:</span>
                    <span className="font-medium text-blue-900">{product.metal}</span>
                  </div>
                  {product.details.setting && (
                    <div className="flex justify-between border-b border-blue-100 pb-2">
                      <span className="text-gray-600">Setting:</span>
                      <span className="font-medium text-blue-900">{product.details.setting}</span>
                    </div>
                  )}
                  {product.details.certification && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Certification:</span>
                      <span className="font-medium text-blue-900">{product.details.certification}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Tags */}
              {product.tags && product.tags.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Features</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" className="bg-blue-100 text-blue-800">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="space-y-4">
                <Button 
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-lg"
                  disabled={!product.inStock}
                  data-testid="add-to-cart-button"
                >
                  {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </Button>
                
                <div className="flex gap-3">
                  <Button variant="outline" className="flex-1 text-blue-600 border-blue-600 hover:bg-blue-50">
                    <Heart className="w-4 h-4 mr-2" />
                    Add to Wishlist
                  </Button>
                  <Button variant="outline" className="flex-1 text-blue-600 border-blue-600 hover:bg-blue-50">
                    Request Information
                  </Button>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
                <div className="text-center">
                  <Shield className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                  <p className="text-xs text-gray-600">Authentic Guarantee</p>
                </div>
                <div className="text-center">
                  <Truck className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                  <p className="text-xs text-gray-600">Free Shipping</p>
                </div>
                <div className="text-center">
                  <RotateCcw className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                  <p className="text-xs text-gray-600">30-Day Returns</p>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="mt-16 border-t border-gray-200 pt-16">
            <div className="max-w-4xl">
              <h2 className="text-2xl font-bold text-blue-900 mb-6">About This Sapphire</h2>
              <div className="prose prose-blue max-w-none">
                <p className="text-gray-600 leading-relaxed mb-4">
                  This exquisite {product.name.toLowerCase()} represents the pinnacle of sapphire jewelry craftsmanship. 
                  Featuring a premium {product.details.caratWeight} {product.primaryGem.toLowerCase()} sourced from {product.details.origin}, 
                  this piece showcases the natural beauty and brilliance that makes sapphires one of the most coveted gemstones in the world.
                </p>
                <p className="text-gray-600 leading-relaxed mb-4">
                  The {product.details.cut.toLowerCase()} cut maximizes the stone's fire and brilliance, while the {product.metal.toLowerCase()} setting 
                  provides both security and elegance. Each sapphire in our collection is carefully selected for its exceptional color, 
                  clarity, and overall beauty.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {product.details.certification && `This piece comes with ${product.details.certification} certification, `}
                  ensuring authenticity and quality. Perfect for special occasions or as an investment piece, 
                  this sapphire jewelry will be treasured for generations to come.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
