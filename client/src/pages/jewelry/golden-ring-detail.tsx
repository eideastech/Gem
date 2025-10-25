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

export default function GoldenRingDetailPage() {
  const [match, params] = useRoute('/jewelry/golden-rings/:slug');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const slug = params?.slug;
  const { showPrices } = useLocation();

  // Fetch golden rings data
  const { data: rings = [], isLoading, error } = useQuery<Ring[]>({
    queryKey: ['/images/jewelry/golden-rings/golden-rings.json'],
    queryFn: async () => {
      const response = await fetch('/images/jewelry/golden-rings/golden-rings.json');
      if (!response.ok) {
        throw new Error('Failed to fetch golden rings data');
      }
      return response.json();
    },
  });

  // Find the specific ring
  const ring = rings.find(r => r.slug === slug);

  // Update document title when ring is found
  useEffect(() => {
    if (ring) {
      document.title = `${ring.name} | Manidara - Golden Rings Collection`;
    }
  }, [ring]);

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
    } else if (gemLower.includes('padparadscha')) {
      return 'text-orange-600 bg-orange-50';
    } else if (gemLower.includes('citrine')) {
      return 'text-amber-600 bg-amber-50';
    } else if (gemLower.includes('tourmaline')) {
      return 'text-green-600 bg-green-50';
    } else if (gemLower.includes('peridot')) {
      return 'text-lime-600 bg-lime-50';
    } else if (gemLower.includes('diamond')) {
      return 'text-gray-600 bg-gray-50';
    }
    return 'text-gray-700 bg-gray-50';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50" data-testid="loading-skeleton">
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

  if (error || !ring) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4" data-testid="error-title">
            Golden Ring Not Found
          </h1>
          <p className="text-gray-600 mb-8" data-testid="error-message">
            The golden ring you're looking for doesn't exist or may have been moved.
          </p>
          <Link href="/jewelry/golden-rings">
            <Button className="inline-flex items-center" data-testid="back-to-collection">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Golden Rings Collection
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/jewelry/golden-rings">
            <Button variant="ghost" className="mb-4" data-testid="back-button">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Golden Rings
            </Button>
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="aspect-square bg-white rounded-2xl shadow-sm border overflow-hidden">
              <img
                src={ring.images[selectedImageIndex]}
                alt={ring.name}
                className="w-full h-full object-cover"
                data-testid="main-image"
              />
            </div>

            {/* Thumbnail Gallery */}
            {ring.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {ring.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                      index === selectedImageIndex 
                        ? 'border-yellow-600' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    data-testid={`thumbnail-${index}`}
                  >
                    <img
                      src={image}
                      alt={`${ring.name} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Information */}
          <div className="space-y-8">
            {/* Title and Price */}
            <div>
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-900 leading-tight" data-testid="product-title">
                    {ring.name}
                  </h1>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="outline" className={getMetalColorClass(ring.metal)} data-testid="metal-badge">
                      {ring.metal}
                    </Badge>
                    <Badge variant="outline" className={getGemColorClass(ring.primaryGem)} data-testid="gem-badge">
                      {ring.primaryGem}
                    </Badge>
                    <Badge variant="outline" data-testid="style-badge">
                      {ring.style}
                    </Badge>
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <Button variant="outline" size="icon" data-testid="favorite-button">
                    <Heart className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon" data-testid="share-button">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex items-baseline gap-4 mb-6">
                {showPrices && (
                  <span className="text-4xl font-bold text-gray-900" data-testid="product-price">
                    {formatPrice(ring.price, ring.currency)}
                  </span>
                )}
                {ring.inStock ? (
                  <Badge className="bg-green-100 text-green-800 hover:bg-green-100" data-testid="in-stock-badge">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    In Stock
                  </Badge>
                ) : (
                  <Badge variant="secondary" data-testid="out-of-stock-badge">
                    Out of Stock
                  </Badge>
                )}
              </div>
            </div>

            {/* Key Details */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center" data-testid="details-title">
                  <Award className="mr-2 h-5 w-5 text-yellow-600" />
                  Ring Details
                </h3>
                <dl className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="font-medium text-gray-500">SKU</dt>
                    <dd className="text-gray-900" data-testid="product-sku">{ring.sku}</dd>
                  </div>
                  {ring.details?.gemWeightCt && (
                    <div>
                      <dt className="font-medium text-gray-500">Gem Weight</dt>
                      <dd className="text-gray-900" data-testid="gem-weight">{ring.details.gemWeightCt} ct</dd>
                    </div>
                  )}
                  {ring.details?.ringSize && (
                    <div>
                      <dt className="font-medium text-gray-500">Ring Size</dt>
                      <dd className="text-gray-900" data-testid="ring-size">{ring.details.ringSize}</dd>
                    </div>
                  )}
                  {ring.details?.certificate && (
                    <div>
                      <dt className="font-medium text-gray-500">Certificate</dt>
                      <dd className="text-gray-900" data-testid="certificate">{ring.details.certificate}</dd>
                    </div>
                  )}
                </dl>
              </CardContent>
            </Card>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold mb-3" data-testid="description-title">Description</h3>
              <p className="text-gray-700 leading-relaxed" data-testid="description-text">
                {ring.description}
              </p>
            </div>

            {/* Tags */}
            {ring.tags && ring.tags.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold mb-3">Tags</h3>
                <div className="flex flex-wrap gap-2" data-testid="product-tags">
                  {ring.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="capitalize">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4 pt-6 border-t">
              <Button 
                size="lg" 
                className="flex-1 bg-yellow-600 hover:bg-yellow-700 text-white"
                disabled={!ring.inStock}
                data-testid="inquire-button"
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                {ring.inStock ? 'Inquire Now' : 'Out of Stock'}
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="flex-1"
                data-testid="view-details-button"
              >
                <Eye className="mr-2 h-5 w-5" />
                Schedule Viewing
              </Button>
            </div>

            {/* Quick Contact Info */}
            <Card className="bg-yellow-50 border-yellow-200">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                    <Zap className="h-5 w-5 text-yellow-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Expert Consultation Available</p>
                    <p className="text-sm text-gray-600">
                      Get personalized advice from our gemstone specialists
                    </p>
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
