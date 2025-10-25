import { useParams } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, Heart, Star, Shield, Truck, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'wouter';
import { useLocation } from "@/contexts/LocationContext";

interface BrownGemstoneJewelry {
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
    clarity?: string;
    treatment?: string;
    setting?: string;
    chainLength?: string;
    pendantSize?: string;
    bandWidth?: string;
    broochSize?: string;
    braceletLength?: string;
    stoneCount?: string;
    earringLength?: string;
    dropLength?: string;
    necklaceLength?: string;
    centerpieceSize?: string;
    clusterDiameter?: string;
    closure?: string;
    beadSize?: string;
    weight?: string;
    origin?: string;
    clasp?: string;
    vintage?: string;
    pleochroism?: string;
    pearlSize?: string;
    pearlType?: string;
    strandLength?: string;
    luster?: string;
    surface?: string;
    backing?: string;
  };
  tags: string[];
  inStock: boolean;
  isFeatured: boolean;
}

export default function BrownGemstoneJewelryDetailPage() {
  const { slug } = useParams();
  const { showPrices } = useLocation();

  const { data: jewelry = [], isLoading } = useQuery<BrownGemstoneJewelry[]>({
    queryKey: ['/images/jewelry/brown-gemstone/brown-gemstone-jewelry.json'],
    enabled: true,
  });

  const product = jewelry.find(item => item.slug === slug);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <div className="animate-spin w-8 h-8 border-2 border-amber-600 border-t-transparent rounded-full mx-auto"></div>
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
            <p className="text-gray-600 mb-8">The brown gemstone jewelry piece you're looking for doesn't exist.</p>
            <Link href="/brown-gemstone-jewelry">
              <Button className="bg-amber-600 hover:bg-amber-700 text-white">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Brown Gemstone Jewelry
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
      <title>{product.name} - Brown Gemstone Jewelry | Manidara</title>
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
            <Link href="/brown-gemstone-jewelry" className="inline-flex items-center text-amber-600 hover:text-amber-700">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Brown Gemstone Jewelry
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
                  data-testid="product-main-image"
                />
              </div>
              {product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {product.images.slice(1, 5).map((image, index) => (
                    <div key={index} className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                      <img
                        src={image}
                        alt={`${product.name} view ${index + 2}`}
                        className="w-full h-full object-cover cursor-pointer hover:opacity-80 transition-opacity"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  {product.isFeatured && (
                    <Badge className="bg-amber-100 text-amber-800 border-amber-200">
                      <Star className="w-3 h-3 mr-1" />
                      Featured
                    </Badge>
                  )}
                  <Badge 
                    variant={product.inStock ? "default" : "secondary"}
                    className={product.inStock ? "bg-green-100 text-green-800 border-green-200" : ""}
                  >
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </Badge>
                </div>
                <h1 className="text-3xl font-bold text-amber-900 mb-2" data-testid="product-title">
                  {product.name}
                </h1>
                {showPrices && (
                  <p className="text-2xl font-semibold text-amber-700" data-testid="product-price">
                    ${product.price.toLocaleString()} {product.currency}
                  </p>
                )}
              </div>

              <div className="prose prose-amber max-w-none">
                <p className="text-gray-700 leading-relaxed" data-testid="product-description">
                  {product.description}
                </p>
              </div>

              {/* Specifications */}
              <div className="border border-amber-200 rounded-lg p-6 bg-amber-50">
                <h3 className="text-lg font-semibold text-amber-900 mb-4">Specifications</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <span className="font-medium text-gray-900">Primary Gem:</span>
                    <span className="ml-2 text-gray-700">{product.primaryGem}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-900">Metal:</span>
                    <span className="ml-2 text-gray-700">{product.metal}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-900">Type:</span>
                    <span className="ml-2 text-gray-700">{product.type}</span>
                  </div>
                  {product.details.caratWeight && (
                    <div>
                      <span className="font-medium text-gray-900">Carat Weight:</span>
                      <span className="ml-2 text-gray-700">{product.details.caratWeight}</span>
                    </div>
                  )}
                  {product.details.cut && (
                    <div>
                      <span className="font-medium text-gray-900">Cut:</span>
                      <span className="ml-2 text-gray-700">{product.details.cut}</span>
                    </div>
                  )}
                  {product.details.clarity && (
                    <div>
                      <span className="font-medium text-gray-900">Clarity:</span>
                      <span className="ml-2 text-gray-700">{product.details.clarity}</span>
                    </div>
                  )}
                  {product.details.treatment && (
                    <div>
                      <span className="font-medium text-gray-900">Treatment:</span>
                      <span className="ml-2 text-gray-700">{product.details.treatment}</span>
                    </div>
                  )}
                  {product.details.setting && (
                    <div>
                      <span className="font-medium text-gray-900">Setting:</span>
                      <span className="ml-2 text-gray-700">{product.details.setting}</span>
                    </div>
                  )}
                  {product.details.chainLength && (
                    <div>
                      <span className="font-medium text-gray-900">Chain Length:</span>
                      <span className="ml-2 text-gray-700">{product.details.chainLength}</span>
                    </div>
                  )}
                  {product.details.braceletLength && (
                    <div>
                      <span className="font-medium text-gray-900">Bracelet Length:</span>
                      <span className="ml-2 text-gray-700">{product.details.braceletLength}</span>
                    </div>
                  )}
                  {product.details.earringLength && (
                    <div>
                      <span className="font-medium text-gray-900">Earring Length:</span>
                      <span className="ml-2 text-gray-700">{product.details.earringLength}</span>
                    </div>
                  )}
                  {product.details.beadSize && (
                    <div>
                      <span className="font-medium text-gray-900">Bead Size:</span>
                      <span className="ml-2 text-gray-700">{product.details.beadSize}</span>
                    </div>
                  )}
                  {product.details.origin && (
                    <div>
                      <span className="font-medium text-gray-900">Origin:</span>
                      <span className="ml-2 text-gray-700">{product.details.origin}</span>
                    </div>
                  )}
                  {product.details.pleochroism && (
                    <div>
                      <span className="font-medium text-gray-900">Pleochroism:</span>
                      <span className="ml-2 text-gray-700">{product.details.pleochroism}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Tags */}
              {product.tags && product.tags.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-2">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag, index) => (
                      <Badge key={index} variant="outline" className="border-amber-200 text-amber-700">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="space-y-4">
                <Button 
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white text-lg py-3"
                  disabled={!product.inStock}
                  data-testid="add-to-cart-button"
                >
                  {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </Button>
                
                <div className="flex gap-3">
                  <Button variant="outline" className="flex-1 border-amber-200 text-amber-700 hover:bg-amber-50">
                    <Heart className="w-4 h-4 mr-2" />
                    Add to Wishlist
                  </Button>
                  <Button variant="outline" className="flex-1 border-amber-200 text-amber-700 hover:bg-amber-50">
                    Request Consultation
                  </Button>
                </div>
              </div>

              {/* Guarantees */}
              <div className="border-t border-amber-200 pt-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Shield className="w-4 h-4 mr-2 text-amber-600" />
                    Authenticity Guaranteed
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Truck className="w-4 h-4 mr-2 text-amber-600" />
                    Free Worldwide Shipping
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <RotateCcw className="w-4 h-4 mr-2 text-amber-600" />
                    30-Day Returns
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
