import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import type { Bracelet } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Heart, Share2, ShoppingCart, Eye, Zap, Award, CheckCircle } from "lucide-react";
import { ProductImageMagnifier } from "@/components/ProductImageMagnifier";
import { useLocation } from "@/contexts/LocationContext";

export default function BraceletDetailPage() {
  const [match, params] = useRoute('/jewelry/bracelets/:slug');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const { showPrices } = useLocation();
  const slug = params?.slug;

  // Fetch bracelets data
  const { data: bracelets = [], isLoading, error } = useQuery<Bracelet[]>({
    queryKey: ['/images/jewelry/bracelets/bracelets.json'],
  });

  // Find the specific bracelet
  const bracelet = bracelets.find(b => b.slug === slug);

  // Update document title when bracelet is found
  useEffect(() => {
    if (bracelet) {
      document.title = `${bracelet.name} | Ceylon Bracelet Collection`;
    }
  }, [bracelet]);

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
    } else if (metalLower.includes('silver')) {
      return 'text-gray-500 bg-gray-50';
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
    } else if (gemLower.includes('diamond')) {
      return 'text-gray-600 bg-gray-50';
    } else if (gemLower.includes('mixed')) {
      return 'text-purple-600 bg-purple-50';
    } else if (gemLower.includes('tanzanite')) {
      return 'text-indigo-600 bg-indigo-50';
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
              <Skeleton className="aspect-square w-full rounded-lg mb-4" />
              <div className="flex gap-2">
                {Array.from({ length: 3 }).map((_, i) => (
                  <Skeleton key={i} className="w-20 h-20 rounded-lg" />
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <Skeleton className="h-8 w-3/4 mb-2" />
                <Skeleton className="h-6 w-1/2" />
              </div>
              <div className="flex gap-2">
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-6 w-24" />
              </div>
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-10 w-40" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Error loading bracelet</h1>
          <p className="text-gray-600 mb-4">Please try refreshing the page or contact support.</p>
          <Link href="/jewelry/bracelets">
            <Button>Back to Bracelets</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Not found state
  if (!bracelet) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Bracelet not found</h1>
          <p className="text-gray-600 mb-4">The bracelet you're looking for doesn't exist.</p>
          <Link href="/jewelry/bracelets">
            <Button>Browse Bracelets</Button>
          </Link>
        </div>
      </div>
    );
  }

  const convertedPrice = Math.round(bracelet.price / 300); // LKR to USD conversion

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link href="/jewelry/bracelets">
          <Button variant="ghost" className="mb-8 p-0 h-auto font-normal text-gray-600 hover:text-gray-900">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Bracelets
          </Button>
        </Link>

        {/* Product Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Images */}
          <div>
            {/* Main Image with Magnifier */}
            <div className="aspect-square bg-gray-50 rounded-lg mb-4">
              <ProductImageMagnifier
                src={bracelet.images[selectedImageIndex] || bracelet.thumbnail}
                alt={bracelet.name}
                className="aspect-square rounded-lg"
              />
            </div>
            
            {/* Thumbnail Images */}
            {bracelet.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {bracelet.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImageIndex === index 
                        ? 'border-gray-900' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    data-testid={`bracelet-thumbnail-${index}`}
                  >
                    <img 
                      src={image}
                      alt={`${bracelet.name} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            {/* Title and Price */}
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2" data-testid="bracelet-title">
                {bracelet.name}
              </h1>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-2xl font-bold text-gray-900" data-testid="bracelet-price">
                  ${convertedPrice.toLocaleString()}
                </span>
                <span className="text-lg text-gray-500" data-testid="bracelet-price-lkr">
                  {formatPrice(bracelet.price, bracelet.currency)}
                </span>
              </div>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              <Badge variant="secondary" className={getMetalColorClass(bracelet.metal)}>
                {bracelet.metal}
              </Badge>
              <Badge variant="secondary" className={getGemColorClass(bracelet.primaryGem)}>
                {bracelet.primaryGem}
              </Badge>
              <Badge variant="secondary" className="text-purple-700 bg-purple-50">
                {bracelet.style}
              </Badge>
              {bracelet.isFeatured && (
                <Badge className="bg-gold text-white">
                  <Award className="h-3 w-3 mr-1" />
                  Featured
                </Badge>
              )}
              {bracelet.inStock ? (
                <Badge variant="secondary" className="text-green-700 bg-green-50">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  In Stock
                </Badge>
              ) : (
                <Badge variant="secondary" className="text-red-700 bg-red-50">
                  Out of Stock
                </Badge>
              )}
            </div>

            {/* Description */}
            <div className="mb-8">
              <p className="text-gray-700 leading-relaxed" data-testid="bracelet-description">
                {bracelet.description}
              </p>
            </div>

            {/* Product Details */}
            <Card className="mb-8">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Details</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Metal:</span>
                    <span className="font-medium">{bracelet.metal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Primary Gem:</span>
                    <span className="font-medium">{bracelet.primaryGem}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Style:</span>
                    <span className="font-medium">{bracelet.style}</span>
                  </div>
                  {bracelet.details?.gemWeightCt && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Gem Weight:</span>
                      <span className="font-medium">{bracelet.details.gemWeightCt} ct</span>
                    </div>
                  )}
                  {bracelet.details?.length && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Length:</span>
                      <span className="font-medium">{bracelet.details.length}</span>
                    </div>
                  )}
                  {bracelet.details?.width && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Width:</span>
                      <span className="font-medium">{bracelet.details.width}</span>
                    </div>
                  )}
                  {bracelet.sku && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">SKU:</span>
                      <span className="font-medium font-mono text-sm">{bracelet.sku}</span>
                    </div>
                  )}
                  {bracelet.details?.certificate && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Certificate:</span>
                      <span className="font-medium">{bracelet.details.certificate}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="flex-1 bg-charcoal hover:bg-charcoal/90"
                disabled={!bracelet.inStock}
                data-testid="bracelet-add-to-cart"
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                {bracelet.inStock ? 'Add to Cart' : 'Out of Stock'}
              </Button>
              <Button variant="outline" size="lg">
                <Heart className="h-5 w-5 mr-2" />
                Save
              </Button>
              <Button variant="outline" size="lg">
                <Share2 className="h-5 w-5 mr-2" />
                Share
              </Button>
            </div>

            {/* Additional Information */}
            <div className="mt-8 space-y-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4" />
                <span>Authentic Ceylon gemstones</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4" />
                <span>Handcrafted by master jewelers</span>
              </div>
              <div className="flex items-center gap-2">
                <Eye className="h-4 w-4" />
                <span>Certificate of authenticity included</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
