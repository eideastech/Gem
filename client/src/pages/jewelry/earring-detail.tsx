import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import type { Earring } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Heart, Share2, ShoppingCart, Eye, Zap, Award, CheckCircle } from "lucide-react";
import { ProductImageMagnifier } from "@/components/ProductImageMagnifier";
import { useLocation } from "@/contexts/LocationContext";

export default function EarringDetailPage() {
  const [match, params] = useRoute('/jewelry/earrings/:slug');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const { showPrices } = useLocation();
  const slug = params?.slug;

  // Fetch earrings data
  const { data: earrings = [], isLoading, error } = useQuery<Earring[]>({
    queryKey: ['/images/jewelry/earrings/earrings.json'],
    queryFn: async () => {
      const response = await fetch('/images/jewelry/earrings/earrings.json');
      if (!response.ok) {
        throw new Error('Failed to fetch earrings data');
      }
      return response.json();
    },
  });

  // Find the specific earring
  const earring = earrings.find(e => e.slug === slug);

  // Update document title when earring is found
  useEffect(() => {
    if (earring) {
      document.title = `${earring.name} | Ceylon Earring Collection`;
    }
  }, [earring]);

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
    if (gemLower.includes('blue') || gemLower.includes('sapphire')) {
      return 'text-blue-600 bg-blue-50';
    } else if (gemLower.includes('ruby') || gemLower.includes('red')) {
      return 'text-red-600 bg-red-50';
    } else if (gemLower.includes('emerald') || gemLower.includes('green')) {
      return 'text-emerald-600 bg-emerald-50';
    } else if (gemLower.includes('pink')) {
      return 'text-pink-600 bg-pink-50';
    } else if (gemLower.includes('yellow')) {
      return 'text-yellow-600 bg-yellow-50';
    } else if (gemLower.includes('alexandrite')) {
      return 'text-purple-600 bg-purple-50';
    } else if (gemLower.includes('aquamarine')) {
      return 'text-cyan-600 bg-cyan-50';
    } else if (gemLower.includes('garnet')) {
      return 'text-red-800 bg-red-50';
    } else if (gemLower.includes('white')) {
      return 'text-gray-600 bg-gray-50';
    }
    return 'text-gray-700 bg-gray-50';
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-8">
          <Skeleton className="h-10 w-32 mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <Skeleton className="aspect-square w-full mb-4" />
              <div className="flex gap-2">
                {[...Array(4)].map((_, i) => (
                  <Skeleton key={i} className="w-16 h-16 rounded" />
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-12 w-32" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error || !earring) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Earring Not Found</h2>
          <p className="text-gray-600 mb-6">The earring you're looking for doesn't exist or has been removed.</p>
          <Link href="/jewelry/earrings">
            <Button>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Earrings
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const convertedPrice = Math.round(earring.price / 300); // LKR to USD conversion

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        {/* Back button */}
        <Link href="/jewelry/earrings">
          <Button variant="ghost" className="mb-8" data-testid="back-button">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Earrings
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Section */}
          <div>
            {/* Main Image with Magnifier */}
            <div className="aspect-square bg-gray-50 rounded-lg mb-4">
              <ProductImageMagnifier
                src={earring.images[selectedImageIndex] || earring.thumbnail}
                alt={earring.name}
                className="aspect-square rounded-lg"
              />
            </div>

            {/* Thumbnail Images */}
            {earring.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto" data-testid="thumbnail-gallery">
                {earring.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImageIndex === index 
                        ? 'border-blue-500' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    data-testid={`thumbnail-${index}`}
                  >
                    <img
                      src={image}
                      alt={`${earring.name} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            {/* Title and Price */}
            <div>
              <h1 
                className="text-3xl font-bold text-gray-900 mb-4" 
                data-testid="earring-title"
              >
                {earring.name}
              </h1>
              <div className="flex items-center gap-4 mb-4">
                <span className="text-3xl font-bold text-gray-900" data-testid="earring-price">
                  ${convertedPrice.toLocaleString()}
                </span>
                <span className="text-sm text-gray-500">
                  ({formatPrice(earring.price, earring.currency)})
                </span>
              </div>
              
              {/* Stock Status */}
              <div className="flex items-center gap-2 mb-6">
                {earring.inStock ? (
                  <Badge variant="secondary" className="text-green-700 bg-green-50">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    In Stock
                  </Badge>
                ) : (
                  <Badge variant="destructive">
                    Out of Stock
                  </Badge>
                )}
                {earring.isFeatured && (
                  <Badge variant="secondary" className="text-blue-700 bg-blue-50">
                    <Zap className="h-3 w-3 mr-1" />
                    Featured
                  </Badge>
                )}
              </div>
            </div>

            {/* Product Info */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-gray-700 mb-1">Metal</p>
                <Badge className={getMetalColorClass(earring.metal)}>
                  {earring.metal}
                </Badge>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700 mb-1">Gemstone</p>
                <Badge className={getGemColorClass(earring.primaryGem)}>
                  {earring.primaryGem}
                </Badge>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700 mb-1">Style</p>
                <Badge variant="outline">
                  {earring.style}
                </Badge>
              </div>
              {earring.sku && (
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-1">SKU</p>
                  <p className="text-sm text-gray-600" data-testid="earring-sku">
                    {earring.sku}
                  </p>
                </div>
              )}
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
              <p className="text-gray-600 leading-relaxed">
                {earring.description}
              </p>
            </div>

            {/* Specifications */}
            {earring.details && (
              <Card>
                <CardContent className="pt-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Specifications</h3>
                  <div className="space-y-3">
                    {earring.details.gemWeightCt && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total Carat Weight:</span>
                        <span className="font-medium">{earring.details.gemWeightCt} ct</span>
                      </div>
                    )}
                    {earring.details.earringType && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Closure Type:</span>
                        <span className="font-medium">{earring.details.earringType}</span>
                      </div>
                    )}
                    {earring.details.certificate && (
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Certificate:</span>
                        <div className="flex items-center gap-1">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <span className="font-medium text-green-600">
                            {earring.details.certificate}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Features */}
            {earring.tags && earring.tags.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Features</h3>
                <div className="flex flex-wrap gap-2">
                  {earring.tags.map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="space-y-4">
              <Button 
                size="lg" 
                className="w-full" 
                disabled={!earring.inStock}
                data-testid="add-to-cart-button"
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                {earring.inStock ? 'Add to Cart' : 'Out of Stock'}
              </Button>
              
              <div className="flex gap-3">
                <Button variant="outline" size="sm" className="flex-1">
                  <Heart className="h-4 w-4 mr-2" />
                  Add to Wishlist
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>

              <Button 
                variant="ghost" 
                size="sm" 
                className="w-full text-blue-600 hover:text-blue-700"
              >
                <Eye className="h-4 w-4 mr-2" />
                Request More Information
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="border-t pt-6">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-blue-600" />
                  <span className="text-gray-600">Authentic Ceylon Gems</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-gray-600">Quality Guaranteed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
