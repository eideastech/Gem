import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Heart, Share2, ShoppingCart, Eye, Zap, Award, CheckCircle } from "lucide-react";
import { useLocation } from "@/contexts/LocationContext";

interface PurpleGemstoneJewelry {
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
  };
  tags: string[];
  isFeatured: boolean;
}

export default function PurpleGemstoneJewelryDetailPage() {
  const [match, params] = useRoute('/jewelry/purple-gemstone-jewelry/:slug');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const slug = params?.slug;
  const { showPrices } = useLocation();

  // Fetch purple gemstone jewelry data
  const { data: jewelry = [], isLoading, error } = useQuery<PurpleGemstoneJewelry[]>({
    queryKey: ['/images/jewelry/purple-gemstone/purple-gemstone-jewelry.json'],
    queryFn: async () => {
      const response = await fetch('/images/jewelry/purple-gemstone/purple-gemstone-jewelry.json');
      if (!response.ok) {
        throw new Error('Failed to fetch purple gemstone jewelry data');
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
    if (gemLower.includes('amethyst')) {
      return 'text-purple-600 bg-purple-50';
    } else if (gemLower.includes('purple sapphire')) {
      return 'text-purple-700 bg-purple-50';
    } else if (gemLower.includes('tanzanite')) {
      return 'text-indigo-600 bg-indigo-50';
    } else if (gemLower.includes('iolite')) {
      return 'text-violet-600 bg-violet-50';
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

  if (error || !item) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Jewelry Not Found</h1>
          <p className="text-gray-600 mb-6">
            {error ? 'Error loading jewelry details.' : 'The jewelry piece you\'re looking for doesn\'t exist.'}
          </p>
          <Link href="/purple-gemstone-jewelry">
            <Button>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Collection
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Link href="/" className="hover:text-gray-700">Home</Link>
            <span>/</span>
            <Link href="/purple-gemstone-jewelry" className="hover:text-gray-700">Purple Gemstone Jewelry</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">{item.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="aspect-square overflow-hidden rounded-xl bg-white shadow-sm border border-gray-200">
              <img
                src={item.images[selectedImageIndex] || item.thumbnail}
                alt={item.name}
                className="w-full h-full object-cover"
                data-testid="jewelry-main-image"
              />
            </div>
            
            {/* Thumbnail Images */}
            {item.images && item.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {item.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`aspect-square overflow-hidden rounded-lg border-2 transition-all ${
                      selectedImageIndex === index 
                        ? 'border-purple-500 shadow-md' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    data-testid={`jewelry-thumbnail-${index}`}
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
                {item.isFeatured && (
                  <Badge variant="secondary" className="text-xs">
                    <Award className="h-3 w-3 mr-1" />
                    Featured
                  </Badge>
                )}
                <Badge 
                  variant="outline" 
                  className={getGemColorClass(item.primaryGem)}
                >
                  {item.primaryGem}
                </Badge>
                <Badge 
                  variant="outline" 
                  className={getMetalColorClass(item.metal)}
                >
                  {item.metal}
                </Badge>
              </div>
              
              <h1 className="text-3xl font-bold text-gray-900 mb-4" data-testid="jewelry-title">
                {item.name}
              </h1>
              
              <div className="flex items-center gap-4 mb-6">
                {showPrices && (
                  <span className="text-3xl font-bold text-gray-900">
                    {formatPrice(item.price, item.currency)}
                  </span>
                )}
                {item.inStock ? (
                  <div className="flex items-center text-green-600">
                    <CheckCircle className="h-5 w-5 mr-1" />
                    <span className="font-medium">In Stock</span>
                  </div>
                ) : (
                  <div className="flex items-center text-red-600">
                    <span className="font-medium">Out of Stock</span>
                  </div>
                )}
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">Description</h2>
              <p className="text-gray-700 leading-relaxed">{item.description}</p>
            </div>

            {/* Specifications */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Specifications</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-500">Gemstone:</span>
                    <p className="text-gray-900">{item.primaryGem} ({item.details.caratWeight})</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-500">Metal:</span>
                    <p className="text-gray-900">{item.metal}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-500">Type:</span>
                    <p className="text-gray-900">{item.type}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-500">Cut:</span>
                    <p className="text-gray-900">{item.details.cut}</p>
                  </div>
                  {item.details.totalDiamonds && (
                    <div>
                      <span className="font-medium text-gray-500">Diamonds:</span>
                      <p className="text-gray-900">{item.details.totalDiamonds}</p>
                    </div>
                  )}
                  {item.details.size && (
                    <div>
                      <span className="font-medium text-gray-500">Size:</span>
                      <p className="text-gray-900">{item.details.size}</p>
                    </div>
                  )}
                  {item.details.chainLength && (
                    <div>
                      <span className="font-medium text-gray-500">Chain Length:</span>
                      <p className="text-gray-900">{item.details.chainLength}</p>
                    </div>
                  )}
                  {item.details.length && (
                    <div>
                      <span className="font-medium text-gray-500">Length:</span>
                      <p className="text-gray-900">{item.details.length}</p>
                    </div>
                  )}
                  {item.details.stoneCount && (
                    <div>
                      <span className="font-medium text-gray-500">Stone Count:</span>
                      <p className="text-gray-900">{item.details.stoneCount}</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="space-y-4">
              <div className="flex space-x-4">
                <Button 
                  size="lg" 
                  className="flex-1 bg-purple-600 hover:bg-purple-700"
                  disabled={!item.inStock}
                  data-testid="add-to-cart-button"
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  {item.inStock ? 'Add to Cart' : 'Out of Stock'}
                </Button>
                <Button variant="outline" size="lg">
                  <Heart className="h-5 w-5" />
                </Button>
                <Button variant="outline" size="lg">
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>
              
              <Button variant="outline" size="lg" className="w-full">
                <Eye className="h-5 w-5 mr-2" />
                Request Certificate
              </Button>
            </div>

            {/* Features */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Why Choose Our Purple Gemstone Jewelry</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-0.5" />
                    <span className="text-gray-700">Authentic Ceylon gemstones with certificates</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-0.5" />
                    <span className="text-gray-700">Expert craftsmanship and premium materials</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-0.5" />
                    <span className="text-gray-700">Investment-quality gemstones</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-0.5" />
                    <span className="text-gray-700">Worldwide shipping and insurance</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Back to Collection */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <Link href="/purple-gemstone-jewelry">
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Purple Gemstone Collection
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
