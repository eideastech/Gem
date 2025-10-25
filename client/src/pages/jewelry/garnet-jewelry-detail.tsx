import { useParams } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, Heart, Star, Shield, Truck, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'wouter';
import { useLocation } from "@/contexts/LocationContext";

interface GarnetJewelry {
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

export default function GarnetJewelryDetailPage() {
  const { slug } = useParams();
  const { showPrices } = useLocation();

  const { data: jewelry = [], isLoading } = useQuery<GarnetJewelry[]>({
    queryKey: ['/images/jewelry/garnet/garnet-jewelry.json'],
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
            <p className="text-gray-600 mb-8">The garnet jewelry piece you're looking for doesn't exist.</p>
            <Link href="/garnet-jewelry">
              <Button className="bg-red-600 hover:bg-red-700 text-white">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Garnet Jewelry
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
      <title>{product.name} - Garnet Jewelry | Manidara</title>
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
            <Link href="/garnet-jewelry" className="inline-flex items-center text-red-600 hover:text-red-700">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Garnet Jewelry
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
              {/* Header */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  {product.isFeatured && <Badge className="bg-red-100 text-red-700">Featured</Badge>}
                  <Badge variant="outline" className="text-red-600 border-red-200">{product.type}</Badge>
                </div>
                <h1 className="text-3xl font-bold text-red-900 mb-2" data-testid={`product-title-${product.slug}`}>
                  {product.name}
                </h1>
                <div className="flex items-center gap-2">
                  <div className="flex items-center text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">(4.9 · 127 reviews)</span>
                </div>
              </div>

              {/* Price */}
              {showPrices && (
                <div className="border-t border-b border-gray-200 py-6">
                  <div className="text-3xl font-bold text-red-900" data-testid={`product-price-${product.slug}`}>
                    ${product.price.toLocaleString()} {product.currency}
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    Price includes authentication and certification
                  </p>
                </div>
              )}

              {/* Product Details */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-red-900">Specifications</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Primary Gem:</span>
                    <span className="font-medium ml-2 text-red-800">{product.primaryGem}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Metal:</span>
                    <span className="font-medium ml-2 text-red-800">{product.metal}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Carat Weight:</span>
                    <span className="font-medium ml-2 text-red-800">{product.details.caratWeight}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Cut:</span>
                    <span className="font-medium ml-2 text-red-800">{product.details.cut}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Color:</span>
                    <span className="font-medium ml-2 text-red-800">{product.details.color}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Clarity:</span>
                    <span className="font-medium ml-2 text-red-800">{product.details.clarity}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Origin:</span>
                    <span className="font-medium ml-2 text-red-800">{product.details.origin}</span>
                  </div>
                  {product.details.setting && (
                    <div>
                      <span className="text-gray-600">Setting:</span>
                      <span className="font-medium ml-2 text-red-800">{product.details.setting}</span>
                    </div>
                  )}
                  {product.details.certification && (
                    <div className="col-span-2">
                      <span className="text-gray-600">Certification:</span>
                      <span className="font-medium ml-2 text-red-800">{product.details.certification}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Description */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-red-900">Description</h3>
                <p className="text-gray-700 leading-relaxed" data-testid={`product-description-${product.slug}`}>
                  {product.description}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4 pt-6">
                <div className="flex gap-3">
                  <Button 
                    size="lg" 
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                    data-testid={`inquire-button-${product.slug}`}
                  >
                    <Heart className="w-4 h-4 mr-2" />
                    Inquire Now
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="border-red-200 text-red-600 hover:bg-red-50"
                    data-testid={`view-details-button-${product.slug}`}
                  >
                    View Details
                  </Button>
                </div>
                
                <div className="text-sm text-gray-600 space-y-1">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-red-500" />
                    <span>Authenticity guarantee with certification</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-red-500" />
                    <span>Free insured shipping worldwide</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <RotateCcw className="w-4 h-4 text-red-500" />
                    <span>30-day return policy</span>
                  </div>
                </div>
              </div>

              {/* Investment Information */}
              <div className="bg-red-50 rounded-lg p-6 border border-red-100">
                <h3 className="text-lg font-semibold text-red-900 mb-3">Investment Insights</h3>
                <p className="text-sm text-red-800 leading-relaxed">
                  Garnet gemstones, particularly rare varieties like demantoid and tsavorite, represent 
                  exceptional investment opportunities. Their relative scarcity combined with increasing 
                  global demand makes them attractive for collectors seeking portfolio diversification 
                  through tangible luxury assets.
                </p>
              </div>

              {/* Tags */}
              {product.tags && product.tags.length > 0 && (
                <div className="pt-4 border-t border-gray-200">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Tags</h4>
                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag, index) => (
                      <Badge 
                        key={index} 
                        variant="secondary" 
                        className="bg-red-100 text-red-700 hover:bg-red-200"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Additional Product Information */}
          <div className="mt-16 border-t border-gray-200 pt-16">
            <div className="grid md:grid-cols-2 gap-12">
              {/* About Garnet */}
              <div>
                <h2 className="text-2xl font-bold text-red-900 mb-6">About Garnet Gemstones</h2>
                <div className="prose prose-red max-w-none">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Garnet represents one of gemology's most diverse mineral families, comprising over ten distinct 
                    species with colors spanning the entire spectrum. While commonly associated with deep red hues, 
                    garnets actually occur in every color except blue, making them among the most versatile gemstones 
                    in the world.
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    The most prized varieties include the vivid green tsavorite and demantoid garnets, the rare 
                    color-change malaya garnets, and the classic deep red pyrope and almandine varieties. Each 
                    species possesses unique optical properties and origins, creating distinct personalities 
                    within the garnet family.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    Garnets have adorned humanity for over 5,000 years, from ancient Egyptian pharaohs to 
                    modern celebrity red carpets. Their exceptional brilliance, durability (6.5-7.5 on the 
                    Mohs scale), and metaphysical associations with passion and protection make them enduringly 
                    popular for both jewelry and investment.
                  </p>
                </div>
              </div>

              {/* Care Instructions */}
              <div>
                <h2 className="text-2xl font-bold text-red-900 mb-6">Care & Maintenance</h2>
                <div className="space-y-4">
                  <div className="bg-red-50 rounded-lg p-4 border border-red-100">
                    <h3 className="font-semibold text-red-900 mb-2">Daily Care</h3>
                    <p className="text-sm text-red-800">
                      Clean with warm soapy water and a soft brush. Avoid harsh chemicals and ultrasonic 
                      cleaners for fracture-filled garnets.
                    </p>
                  </div>
                  <div className="bg-red-50 rounded-lg p-4 border border-red-100">
                    <h3 className="font-semibold text-red-900 mb-2">Storage</h3>
                    <p className="text-sm text-red-800">
                      Store separately in soft pouches to prevent scratching. Garnets can scratch softer 
                      gemstones and metals.
                    </p>
                  </div>
                  <div className="bg-red-50 rounded-lg p-4 border border-red-100">
                    <h3 className="font-semibold text-red-900 mb-2">Professional Maintenance</h3>
                    <p className="text-sm text-red-800">
                      Annual professional inspection recommended for prong settings. Professional cleaning 
                      every 6-12 months maintains optimal brilliance.
                    </p>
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
