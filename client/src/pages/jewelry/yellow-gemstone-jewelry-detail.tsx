import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Heart, Share2, ShoppingCart, Eye, Zap, Award, CheckCircle } from "lucide-react";
import { useLocation } from "@/contexts/LocationContext";

interface YellowGemstoneJewelry {
  slug: string;
  name: string;
  price: number;
  currency: string;
  metal: string;
  primaryGem: string;
  type: string;
  style: string;
  images: string[];
  thumbnail: string;
  description: string;
  inStock: boolean;
  addedAt: string;
  details: {
    caratWeight: string;
    cut: string;
    metal: string;
    totalDiamonds?: string;
    size?: string;
    chainLength?: string;
    length?: string;
    stoneCount?: string;
    pendantSize?: string;
    beadSize?: string;
    beadCount?: string;
    setting?: string;
    backingType?: string;
    colorGrade?: string;
    clarity?: string;
    origin?: string;
    era?: string;
    design?: string;
    width?: string;
    adjustable?: string;
    diameter?: string;
  };
  tags: string[];
  isFeatured: boolean;
}

export default function YellowGemstoneJewelryDetailPage() {
  const [match, params] = useRoute('/jewelry/yellow-gemstone-jewelry/:slug');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const slug = params?.slug;
  const { showPrices } = useLocation();

  // Fetch yellow gemstone jewelry data
  const { data: jewelry = [], isLoading, error } = useQuery<YellowGemstoneJewelry[]>({
    queryKey: ['/images/jewelry/yellow-gemstone/yellow-gemstone-jewelry.json'],
    queryFn: async () => {
      const response = await fetch('/images/jewelry/yellow-gemstone/yellow-gemstone-jewelry.json');
      if (!response.ok) {
        throw new Error('Failed to fetch yellow gemstone jewelry data');
      }
      return response.json();
    },
  });

  // Find the specific jewelry piece
  const item = jewelry.find(j => j.slug === slug);

  // Update document title when item is found
  useEffect(() => {
    if (item) {
      document.title = `${item.name} | Manidara`;
    }
  }, [item]);

  const formatPrice = (price: number, currency: string) => {
    if (currency === "USD") {
      return `$${price.toLocaleString()}`;
    }
    return `${currency} ${price.toLocaleString()}`;
  };

  const getMetalColorClass = (metal: string) => {
    const metalLower = metal.toLowerCase();
    if (metalLower.includes('rose') || metalLower.includes('pink')) {
      return 'text-rose-600 bg-rose-50';
    } else if (metalLower.includes('yellow')) {
      return 'text-yellow-600 bg-yellow-50';
    } else if (metalLower.includes('white') || metalLower.includes('platinum')) {
      return 'text-gray-600 bg-gray-50';
    }
    return 'text-gray-700 bg-gray-50';
  };

  const getGemColorClass = (gem: string) => {
    const gemLower = gem.toLowerCase();
    if (gemLower.includes('citrine')) {
      return 'text-yellow-600 bg-yellow-50';
    } else if (gemLower.includes('yellow sapphire')) {
      return 'text-yellow-500 bg-yellow-50';
    } else if (gemLower.includes('golden beryl')) {
      return 'text-amber-500 bg-amber-50';
    } else if (gemLower.includes('yellow topaz')) {
      return 'text-yellow-600 bg-yellow-50';
    } else if (gemLower.includes('canary diamond')) {
      return 'text-yellow-400 bg-yellow-50';
    } else if (gemLower.includes('amber')) {
      return 'text-orange-500 bg-orange-50';
    } else if (gemLower.includes('diamond')) {
      return 'text-gray-600 bg-gray-50';
    }
    return 'text-gray-700 bg-gray-50';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image Gallery Skeleton */}
            <div className="space-y-4">
              <Skeleton className="aspect-square w-full rounded-xl" />
              <div className="grid grid-cols-4 gap-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="aspect-square rounded-lg" />
                ))}
              </div>
            </div>
            
            {/* Content Skeleton */}
            <div className="space-y-6">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-12 w-1/3" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6">
            <div className="text-center">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Error Loading Product</h2>
              <p className="text-gray-600 mb-4">We couldn't load the product details. Please try again later.</p>
              <Link href="/yellow-gemstone-jewelry">
                <Button variant="outline">Back to Collection</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6">
            <div className="text-center">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Product Not Found</h2>
              <p className="text-gray-600 mb-4">The requested yellow gemstone jewelry piece could not be found.</p>
              <Link href="/yellow-gemstone-jewelry">
                <Button variant="outline">Back to Collection</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* SEO Meta Tags */}
      <title>{item.name} | Manidara</title>
      <meta name="description" content={item.description} />
      <meta property="og:title" content={`${item.name} | Manidara`} />
      <meta property="og:description" content={item.description} />
      <meta property="og:image" content={item.thumbnail} />
      <meta property="og:type" content="product" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link 
            href="/yellow-gemstone-jewelry" 
            className="inline-flex items-center text-yellow-600 hover:text-yellow-700 transition-colors"
            data-testid="back-to-collection"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Yellow Gemstone Jewelry
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="aspect-square bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100">
              <img
                src={item.images[selectedImageIndex] || item.thumbnail}
                alt={item.name}
                className="w-full h-full object-cover"
                data-testid="main-product-image"
              />
            </div>

            {/* Thumbnail Gallery */}
            {item.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {item.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`aspect-square bg-white rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImageIndex === index 
                        ? 'border-yellow-500 ring-2 ring-yellow-200' 
                        : 'border-gray-200 hover:border-yellow-300'
                    }`}
                    data-testid={`thumbnail-${index}`}
                  >
                    <img
                      src={image}
                      alt={`${item.name} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-8">
            {/* Header */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="secondary" className={getGemColorClass(item.primaryGem)}>
                  {item.primaryGem}
                </Badge>
                <Badge variant="outline" className={getMetalColorClass(item.metal)}>
                  {item.metal}
                </Badge>
                {item.isFeatured && (
                  <Badge className="bg-yellow-500 text-white">
                    <Award className="h-3 w-3 mr-1" />
                    Featured
                  </Badge>
                )}
              </div>
              
              <h1 className="text-3xl font-bold text-gray-900 mb-2" data-testid="product-title">
                {item.name}
              </h1>
              
              <div className="flex items-center gap-4 mb-4">
                {showPrices && (
                  <span className="text-3xl font-bold text-yellow-900" data-testid="product-price">
                    {formatPrice(item.price, item.currency)}
                  </span>
                )}
                {item.inStock ? (
                  <div className="flex items-center text-green-600">
                    <CheckCircle className="h-4 w-4 mr-1" />
                    <span className="text-sm font-medium">In Stock</span>
                  </div>
                ) : (
                  <div className="flex items-center text-red-600">
                    <Eye className="h-4 w-4 mr-1" />
                    <span className="text-sm font-medium">Sold Out</span>
                  </div>
                )}
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">Description</h2>
              <p className="text-gray-700 leading-relaxed" data-testid="product-description">
                {item.description}
              </p>
            </div>

            {/* Specifications */}
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Specifications</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="text-sm font-medium text-gray-500">Carat Weight</span>
                    <p className="text-gray-900">{item.details.caratWeight}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-500">Cut</span>
                    <p className="text-gray-900">{item.details.cut}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-500">Metal</span>
                    <p className="text-gray-900">{item.details.metal}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-500">Type</span>
                    <p className="text-gray-900">{item.type}</p>
                  </div>
                  {item.details.totalDiamonds && (
                    <div>
                      <span className="text-sm font-medium text-gray-500">Total Diamonds</span>
                      <p className="text-gray-900">{item.details.totalDiamonds}</p>
                    </div>
                  )}
                  {item.details.size && (
                    <div>
                      <span className="text-sm font-medium text-gray-500">Size</span>
                      <p className="text-gray-900">{item.details.size}</p>
                    </div>
                  )}
                  {item.details.chainLength && (
                    <div>
                      <span className="text-sm font-medium text-gray-500">Chain Length</span>
                      <p className="text-gray-900">{item.details.chainLength}</p>
                    </div>
                  )}
                  {item.details.length && (
                    <div>
                      <span className="text-sm font-medium text-gray-500">Length</span>
                      <p className="text-gray-900">{item.details.length}</p>
                    </div>
                  )}
                  {item.details.colorGrade && (
                    <div>
                      <span className="text-sm font-medium text-gray-500">Color Grade</span>
                      <p className="text-gray-900">{item.details.colorGrade}</p>
                    </div>
                  )}
                  {item.details.clarity && (
                    <div>
                      <span className="text-sm font-medium text-gray-500">Clarity</span>
                      <p className="text-gray-900">{item.details.clarity}</p>
                    </div>
                  )}
                  {item.details.origin && (
                    <div>
                      <span className="text-sm font-medium text-gray-500">Origin</span>
                      <p className="text-gray-900">{item.details.origin}</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="flex-1 bg-yellow-600 hover:bg-yellow-700 text-white"
                disabled={!item.inStock}
                data-testid="add-to-cart-button"
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                {item.inStock ? 'Add to Cart' : 'Sold Out'}
              </Button>
              
              <div className="flex gap-2">
                <Button variant="outline" size="lg" data-testid="wishlist-button">
                  <Heart className="h-5 w-5" />
                </Button>
                <Button variant="outline" size="lg" data-testid="share-button">
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Features */}
            <Card className="bg-yellow-50 border-yellow-200">
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center">
                    <Zap className="h-5 w-5 text-yellow-600 mr-3" />
                    <div>
                      <p className="font-medium text-yellow-900">Authentic Ceylon Gems</p>
                      <p className="text-sm text-yellow-700">Certified genuine gemstones</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Award className="h-5 w-5 text-yellow-600 mr-3" />
                    <div>
                      <p className="font-medium text-yellow-900">Handcrafted Quality</p>
                      <p className="text-sm text-yellow-700">Expert craftsmanship</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
