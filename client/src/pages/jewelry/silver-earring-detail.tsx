import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import type { Ring } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Heart, Share2, ShoppingCart, Eye, Zap, Award, CheckCircle } from "lucide-react";
import { useLocation } from "@/contexts/LocationContext";

export default function SilverEarringDetailPage() {
  const [match, params] = useRoute('/jewelry/silver-earrings/:slug');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const slug = params?.slug;
  const { showPrices } = useLocation();

  // Fetch silver earrings data
  const { data: earrings = [], isLoading, error } = useQuery<Ring[]>({
    queryKey: ['/images/jewelry/silver-earrings/silver-earrings.json'],
    queryFn: async () => {
      const response = await fetch('/images/jewelry/silver-earrings/silver-earrings.json');
      if (!response.ok) {
        throw new Error('Failed to fetch silver earrings data');
      }
      return response.json();
    },
  });

  // Find the specific earring
  const earring = earrings.find(e => e.slug === slug);

  // Update document title and meta tags when earring is found
  useEffect(() => {
    if (earring) {
      document.title = `${earring.name} | Manidara - Silver Earrings Collection`;
      
      // Update meta description
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute("content", earring.description);
      }

      // Update Open Graph tags
      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) {
        ogTitle.setAttribute("content", `${earring.name} | Manidara`);
      }

      const ogDescription = document.querySelector('meta[property="og:description"]');
      if (ogDescription) {
        ogDescription.setAttribute("content", earring.description);
      }

      const ogImage = document.querySelector('meta[property="og:image"]');
      if (ogImage) {
        ogImage.setAttribute("content", earring.thumbnail);
      }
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
    } else if (metalLower.includes('sterling') || metalLower.includes('silver')) {
      return 'text-slate-600 bg-slate-50';
    }
    return 'text-gray-700 bg-gray-50';
  };

  const getGemColorClass = (gem: string) => {
    const gemLower = gem.toLowerCase();
    if (gemLower.includes('blue') || gemLower.includes('sapphire')) {
      return 'text-blue-600 bg-blue-50';
    } else if (gemLower.includes('ruby') || gemLower.includes('red')) {
      return 'text-red-600 bg-red-50';
    } else if (gemLower.includes('emerald') || gemLower.includes('green') || gemLower.includes('chrome diopside')) {
      return 'text-emerald-600 bg-emerald-50';
    } else if (gemLower.includes('pink')) {
      return 'text-pink-600 bg-pink-50';
    } else if (gemLower.includes('yellow') || gemLower.includes('citrine')) {
      return 'text-yellow-600 bg-yellow-50';
    } else if (gemLower.includes('purple') || gemLower.includes('amethyst')) {
      return 'text-purple-600 bg-purple-50';
    } else if (gemLower.includes('tanzanite')) {
      return 'text-indigo-600 bg-indigo-50';
    } else if (gemLower.includes('topaz')) {
      return 'text-cyan-600 bg-cyan-50';
    } else if (gemLower.includes('garnet')) {
      return 'text-red-700 bg-red-100';
    } else if (gemLower.includes('spinel')) {
      return 'text-gray-800 bg-gray-100';
    }
    return 'text-gray-700 bg-gray-50';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Skeleton className="aspect-square rounded-lg" />
            <div className="space-y-6">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-12 w-1/3" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !earring) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Earring not found</h1>
          <p className="text-gray-600 mb-4">The earring you're looking for doesn't exist.</p>
          <Link href="/jewelry/silver-earrings">
            <Button>Back to Silver Earrings</Button>
          </Link>
        </div>
      </div>
    );
  }

  const displayImages = earring.images && earring.images.length > 0 ? earring.images : [earring.thumbnail];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Navigation */}
        <div className="mb-8">
          <Link href="/jewelry/silver-earrings">
            <Button variant="ghost" className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
              <ArrowLeft className="w-4 h-4" />
              Back to Silver Earrings
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-6">
            {/* Main Image */}
            <div className="aspect-square bg-white rounded-lg overflow-hidden border">
              <img
                src={displayImages[selectedImageIndex]}
                alt={earring.name}
                className="w-full h-full object-cover"
                data-testid="earring-main-image"
              />
            </div>

            {/* Thumbnail Images */}
            {displayImages.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {displayImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`aspect-square bg-white rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImageIndex === index ? 'border-blue-500' : 'border-gray-200 hover:border-gray-300'
                    }`}
                    data-testid={`earring-thumbnail-${index}`}
                  >
                    <img
                      src={image}
                      alt={`${earring.name} - Image ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Information */}
          <div className="space-y-8">
            {/* Header */}
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4" data-testid="earring-name">
                {earring.name}
              </h1>
              <div className="flex items-center gap-4 mb-6">
                {showPrices && (
                  <span className="text-3xl font-bold text-gray-900" data-testid="earring-price">
                    {formatPrice(earring.price, earring.currency)}
                  </span>
                )}
                <div className="flex items-center gap-2">
                  {earring.inStock ? (
                    <Badge variant="secondary" className="bg-green-50 text-green-700 border-green-200">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      In Stock
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="bg-red-50 text-red-700 border-red-200">
                      Out of Stock
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <p className="text-gray-600 leading-relaxed" data-testid="earring-description">
                {earring.description}
              </p>
            </div>

            {/* Key Features */}
            <div className="grid grid-cols-2 gap-4">
              <div className={`p-3 rounded-lg border ${getMetalColorClass(earring.metal)}`}>
                <div className="text-sm font-medium mb-1">Metal</div>
                <div className="text-sm">{earring.metal}</div>
              </div>
              <div className={`p-3 rounded-lg border ${getGemColorClass(earring.primaryGem)}`}>
                <div className="text-sm font-medium mb-1">Gemstone</div>
                <div className="text-sm">{earring.primaryGem}</div>
              </div>
              <div className="p-3 rounded-lg border bg-gray-50 text-gray-700">
                <div className="text-sm font-medium mb-1">Style</div>
                <div className="text-sm">{earring.style}</div>
              </div>
              {(earring.details as any)?.caratWeight && (
                <div className="p-3 rounded-lg border bg-gray-50 text-gray-700">
                  <div className="text-sm font-medium mb-1">Carat Weight</div>
                  <div className="text-sm">{(earring.details as any).caratWeight}</div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              <div className="flex gap-4">
                <Button
                  size="lg"
                  className="flex-1 bg-blue-600 hover:bg-blue-700"
                  disabled={!earring.inStock}
                  data-testid="inquire-now-button"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Inquire Now
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="px-6"
                  data-testid="wishlist-button"
                >
                  <Heart className="w-4 h-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="px-6"
                  data-testid="share-button"
                >
                  <Share2 className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Product Details */}
            {earring.details && (
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Specifications</h3>
                  <div className="grid grid-cols-1 gap-3">
                    {(earring.details as any)?.weight && (
                      <div className="flex justify-between py-1 border-b border-gray-100">
                        <span className="text-gray-600">Weight</span>
                        <span className="font-medium">{(earring.details as any).weight}</span>
                      </div>
                    )}
                    {(earring.details as any)?.dimensions && (
                      <div className="flex justify-between py-1 border-b border-gray-100">
                        <span className="text-gray-600">Dimensions</span>
                        <span className="font-medium">{(earring.details as any).dimensions}</span>
                      </div>
                    )}
                    {(earring.details as any)?.setting && (
                      <div className="flex justify-between py-1 border-b border-gray-100">
                        <span className="text-gray-600">Setting</span>
                        <span className="font-medium">{(earring.details as any).setting}</span>
                      </div>
                    )}
                    {(earring.details as any)?.backing && (
                      <div className="flex justify-between py-1 border-b border-gray-100">
                        <span className="text-gray-600">Backing</span>
                        <span className="font-medium">{(earring.details as any).backing}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t">
              <div className="text-center">
                <Award className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <div className="text-sm font-medium text-gray-900">Authentic</div>
                <div className="text-xs text-gray-600">Ceylon Gemstones</div>
              </div>
              <div className="text-center">
                <Zap className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <div className="text-sm font-medium text-gray-900">Fast Shipping</div>
                <div className="text-xs text-gray-600">Worldwide</div>
              </div>
              <div className="text-center">
                <CheckCircle className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <div className="text-sm font-medium text-gray-900">Certified</div>
                <div className="text-xs text-gray-600">Quality Assured</div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Related Silver Earrings</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {earrings
              .filter(e => e.slug !== earring.slug && e.primaryGem === earring.primaryGem)
              .slice(0, 4)
              .map((relatedEarring) => (
                <Link
                  key={relatedEarring.slug}
                  href={`/jewelry/silver-earrings/${relatedEarring.slug}`}
                  className="group"
                >
                  <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                    <div className="aspect-square overflow-hidden bg-gray-50">
                      <img
                        src={relatedEarring.thumbnail}
                        alt={relatedEarring.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-medium text-gray-900 mb-1 line-clamp-2 text-sm">
                        {relatedEarring.name}
                      </h3>
                      <p className="text-gray-600 font-semibold">
                        {formatPrice(relatedEarring.price, relatedEarring.currency)}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
