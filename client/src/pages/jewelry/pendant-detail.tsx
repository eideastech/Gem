import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import type { Pendant } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Heart, Share2, ShoppingCart, Eye, Zap, Award, CheckCircle } from "lucide-react";

export default function PendantDetailPage() {
  const [match, params] = useRoute('/jewelry/pendants/:slug');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const slug = params?.slug;

  // Fetch pendants data
  const { data: pendants = [], isLoading, error } = useQuery<Pendant[]>({
    queryKey: ['/images/jewelry/pendants/pendants.json'],
    queryFn: async () => {
      const response = await fetch('/images/jewelry/pendants/pendants.json');
      if (!response.ok) {
        throw new Error('Failed to fetch pendants data');
      }
      return response.json();
    },
  });

  // Find the specific pendant
  const pendant = pendants.find(p => p.slug === slug);

  // Update document title when pendant is found
  useEffect(() => {
    if (pendant) {
      document.title = `${pendant.name} | Ceylon Pendant Collection`;
    }
  }, [pendant]);

  const formatPrice = (price: number, currency: string) => {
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
  if (error || !pendant) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Pendant Not Found</h2>
          <p className="text-gray-600 mb-6">The pendant you're looking for doesn't exist or has been removed.</p>
          <Link href="/jewelry/pendants">
            <Button>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Pendants
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const convertedPrice = Math.round(pendant.price / 300); // LKR to USD conversion

  return (
    <div className="min-h-screen bg-white">
      {/* SEO Meta Tags */}
      <title>{pendant.name} | Ceylon Pendant Collection</title>
      <meta name="description" content={pendant.description} />
      <meta property="og:title" content={`${pendant.name} | Ceylon Pendant Collection`} />
      <meta property="og:description" content={pendant.description} />
      <meta property="og:image" content={pendant.thumbnail} />

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link href="/jewelry/pendants">
          <Button variant="ghost" className="mb-8 p-0 h-auto font-normal text-gray-600 hover:text-gray-900">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Pendants Collection
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div>
            <div className="aspect-square mb-4 bg-gray-50 rounded-lg overflow-hidden">
              <img
                src={pendant.images[selectedImageIndex] || pendant.thumbnail}
                alt={pendant.name}
                className="w-full h-full object-cover"
                data-testid="pendant-main-image"
              />
            </div>
            
            {/* Thumbnail Navigation */}
            {pendant.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {pendant.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`flex-shrink-0 w-16 h-16 rounded border-2 overflow-hidden transition-all ${
                      selectedImageIndex === index 
                        ? 'border-blue-500 ring-2 ring-blue-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    data-testid={`pendant-thumbnail-${index}`}
                  >
                    <img
                      src={image}
                      alt={`${pendant.name} view ${index + 1}`}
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
              <h1 className="text-3xl font-bold text-gray-900 mb-2" data-testid="pendant-title">
                {pendant.name}
              </h1>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl font-bold text-gray-900" data-testid="pendant-price">
                  ${convertedPrice.toLocaleString()}
                </span>
                <span className="text-lg text-gray-500">
                  ({formatPrice(pendant.price, pendant.currency)})
                </span>
              </div>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className={getMetalColorClass(pendant.metal)}>
                {pendant.metal}
              </Badge>
              <Badge variant="secondary" className={getGemColorClass(pendant.primaryGem)}>
                {pendant.primaryGem}
              </Badge>
              <Badge variant="secondary" className="text-purple-600 bg-purple-50">
                {pendant.style}
              </Badge>
              {pendant.inStock && (
                <Badge variant="secondary" className="text-green-600 bg-green-50">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  In Stock
                </Badge>
              )}
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
              <p className="text-gray-700 leading-relaxed" data-testid="pendant-description">
                {pendant.description}
              </p>
            </div>

            {/* Product Details */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Details</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">SKU:</span>
                    <span className="font-medium" data-testid="pendant-sku">{pendant.sku}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Metal:</span>
                    <span className="font-medium">{pendant.metal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Primary Gemstone:</span>
                    <span className="font-medium">{pendant.primaryGem}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Style:</span>
                    <span className="font-medium">{pendant.style}</span>
                  </div>
                  {pendant.details?.gemWeightCt && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Gem Weight:</span>
                      <span className="font-medium">{pendant.details.gemWeightCt} ct</span>
                    </div>
                  )}
                  {pendant.details?.chainLength && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Chain Length:</span>
                      <span className="font-medium">{pendant.details.chainLength}</span>
                    </div>
                  )}
                  {pendant.details?.certificate && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Certificate:</span>
                      <span className="font-medium text-green-600">
                        <Award className="h-4 w-4 inline mr-1" />
                        {pendant.details.certificate}
                      </span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="space-y-4">
              <div className="flex gap-3">
                <Button 
                  size="lg" 
                  className="flex-1"
                  data-testid="add-to-cart-button"
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Add to Cart
                </Button>
                <Button variant="outline" size="lg" data-testid="favorite-button">
                  <Heart className="h-5 w-5" />
                </Button>
                <Button variant="outline" size="lg" data-testid="share-button">
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>
              
              <Button 
                variant="outline" 
                size="lg" 
                className="w-full"
                data-testid="request-info-button"
              >
                <Eye className="h-5 w-5 mr-2" />
                Request More Information
              </Button>
            </div>

            {/* Features */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Ceylon Heritage Features</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Zap className="h-5 w-5 text-blue-600" />
                    <span className="text-gray-700">Authentic Ceylon Gemstones</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Award className="h-5 w-5 text-green-600" />
                    <span className="text-gray-700">Professional Certification Available</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-purple-600" />
                    <span className="text-gray-700">Handcrafted by Master Artisans</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Heart className="h-5 w-5 text-red-600" />
                    <span className="text-gray-700">Investment Grade Quality</span>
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