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

export default function GoldenEarringDetailPage() {
  const [match, params] = useRoute('/jewelry/golden-earrings/:slug');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const slug = params?.slug;
  const { showPrices } = useLocation();

  // Fetch golden earrings data
  const { data: earrings = [], isLoading, error } = useQuery<Ring[]>({
    queryKey: ['/images/jewelry/golden-earrings/golden-earrings.json'],
    queryFn: async () => {
      const response = await fetch('/images/jewelry/golden-earrings/golden-earrings.json');
      if (!response.ok) {
        throw new Error('Failed to fetch golden earrings data');
      }
      return response.json();
    },
  });

  // Find the specific earring
  const earring = earrings.find(e => e.slug === slug);

  // Update document title when earring is found
  useEffect(() => {
    if (earring) {
      document.title = `${earring.name} | Manidara - Golden Earrings Collection`;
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
    } else if (gemLower.includes('yellow') || gemLower.includes('citrine')) {
      return 'text-yellow-600 bg-yellow-50';
    } else if (gemLower.includes('purple') || gemLower.includes('amethyst')) {
      return 'text-purple-600 bg-purple-50';
    } else if (gemLower.includes('tanzanite')) {
      return 'text-indigo-600 bg-indigo-50';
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
          <Link href="/jewelry/golden-earrings">
            <Button>Back to Golden Earrings</Button>
          </Link>
        </div>
      </div>
    );
  }

  const displayImages = earring.images && earring.images.length > 0 ? earring.images : [earring.thumbnail];

  return (
    <div className="min-h-screen bg-white">
      {/* Back Button */}
      <div className="bg-gray-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/jewelry/golden-earrings">
            <Button variant="ghost" className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-4 w-4" />
              Back to Golden Earrings
            </Button>
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square bg-gray-50 rounded-lg overflow-hidden">
              <img
                src={displayImages[selectedImageIndex] || earring.thumbnail}
                alt={earring.name}
                className="w-full h-full object-cover"
                data-testid="earring-detail-image"
              />
            </div>
            
            {displayImages.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {displayImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`aspect-square bg-gray-50 rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImageIndex === index ? 'border-blue-500' : 'border-transparent hover:border-gray-300'
                    }`}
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
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2" data-testid="earring-detail-title">
                {earring.name}
              </h1>
              <div className="flex items-center gap-3 mb-4">
                <Badge className={getMetalColorClass(earring.metal)}>
                  {earring.metal}
                </Badge>
                <Badge className={getGemColorClass(earring.primaryGem)}>
                  {earring.primaryGem}
                </Badge>
                <Badge variant="outline">{earring.style}</Badge>
              </div>
              {showPrices && (
                <div className="text-3xl font-bold text-gray-900 mb-4" data-testid="earring-detail-price">
                  {formatPrice(earring.price, earring.currency)}
                </div>
              )}
            </div>

            <p className="text-gray-600 leading-relaxed">{earring.description}</p>

            {/* Stock Status */}
            <div className="flex items-center gap-2">
              {earring.inStock ? (
                <>
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-green-600 font-medium">In Stock</span>
                </>
              ) : (
                <>
                  <Eye className="h-5 w-5 text-red-500" />
                  <span className="text-red-600 font-medium">Out of Stock</span>
                </>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="flex-1 bg-blue-600 hover:bg-blue-700"
                disabled={!earring.inStock}
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                {earring.inStock ? 'Inquire Now' : 'Out of Stock'}
              </Button>
              <Button variant="outline" size="lg" className="flex items-center gap-2">
                <Heart className="h-5 w-5" />
                Save
              </Button>
              <Button variant="outline" size="lg" className="flex items-center gap-2">
                <Share2 className="h-5 w-5" />
                Share
              </Button>
            </div>

            {/* Key Features */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Features</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-blue-500" />
                    <span className="text-gray-700">Authentic Ceylon Gemstone</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-yellow-500" />
                    <span className="text-gray-700">Premium Gold Setting</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-gray-700">Certificate of Authenticity</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Eye className="h-4 w-4 text-purple-500" />
                    <span className="text-gray-700">Investment Grade Quality</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Detailed Specifications */}
        {earring.details && (
          <div className="mt-12">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Detailed Specifications</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {earring.details.gemWeightCt && (
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Gemstone Weight</dt>
                      <dd className="text-base text-gray-900">{earring.details.gemWeightCt} carats</dd>
                    </div>
                  )}
                  {(earring.details as any).cut && (
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Cut</dt>
                      <dd className="text-base text-gray-900">{(earring.details as any).cut}</dd>
                    </div>
                  )}
                  {(earring.details as any).color && (
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Color</dt>
                      <dd className="text-base text-gray-900">{(earring.details as any).color}</dd>
                    </div>
                  )}
                  {(earring.details as any).clarity && (
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Clarity</dt>
                      <dd className="text-base text-gray-900">{(earring.details as any).clarity}</dd>
                    </div>
                  )}
                  {(earring.details as any).origin && (
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Origin</dt>
                      <dd className="text-base text-gray-900">{(earring.details as any).origin}</dd>
                    </div>
                  )}
                  {(earring.details as any).setting && (
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Setting</dt>
                      <dd className="text-base text-gray-900">{(earring.details as any).setting}</dd>
                    </div>
                  )}
                  {(earring.details as any).backType && (
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Back Type</dt>
                      <dd className="text-base text-gray-900">{(earring.details as any).backType}</dd>
                    </div>
                  )}
                  {(earring.details as any).dimensions && (
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Dimensions</dt>
                      <dd className="text-base text-gray-900">{(earring.details as any).dimensions}</dd>
                    </div>
                  )}
                  {(earring.details as any).careInstructions && (
                    <div className="md:col-span-2 lg:col-span-3">
                      <dt className="text-sm font-medium text-gray-500">Care Instructions</dt>
                      <dd className="text-base text-gray-900">{(earring.details as any).careInstructions}</dd>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Tags */}
        {earring.tags && earring.tags.length > 0 && (
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {earring.tags.map((tag, index) => (
                <Badge key={index} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
