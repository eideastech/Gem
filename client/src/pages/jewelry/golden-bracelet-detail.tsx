import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import type { Bracelet } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Heart, Share2, ShoppingCart, Eye, Zap, Award, CheckCircle } from "lucide-react";
import { useLocation } from "@/contexts/LocationContext";

export default function GoldenBraceletDetailPage() {
  const [match, params] = useRoute('/jewelry/golden-bracelets/:slug');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const slug = params?.slug;
  const { showPrices } = useLocation();

  // Fetch golden bracelets data
  const { data: bracelets = [], isLoading, error } = useQuery<Bracelet[]>({
    queryKey: ['/images/jewelry/golden-bracelets/golden-bracelets.json'],
    queryFn: async () => {
      const response = await fetch('/images/jewelry/golden-bracelets/golden-bracelets.json');
      if (!response.ok) {
        throw new Error('Failed to fetch golden bracelets data');
      }
      return response.json();
    },
  });

  // Find the specific bracelet
  const bracelet = bracelets.find(b => b.slug === slug);

  // Update document title when bracelet is found
  useEffect(() => {
    if (bracelet) {
      document.title = `${bracelet.name} | Manidara - Golden Bracelets Collection`;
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

  if (error || !bracelet) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Bracelet not found</h1>
          <p className="text-gray-600 mb-4">The bracelet you're looking for doesn't exist.</p>
          <Link href="/jewelry/golden-bracelets">
            <Button>Back to Golden Bracelets</Button>
          </Link>
        </div>
      </div>
    );
  }

  const displayImages = bracelet.images && bracelet.images.length > 0 ? bracelet.images : [bracelet.thumbnail];

  return (
    <div className="min-h-screen bg-white">
      {/* Back Button */}
      <div className="bg-gray-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/jewelry/golden-bracelets">
            <Button variant="ghost" className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-4 w-4" />
              Back to Golden Bracelets
            </Button>
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
              <img
                src={displayImages[selectedImageIndex]}
                alt={bracelet.name}
                className="w-full h-full object-cover"
              />
            </div>
            {displayImages.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {displayImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImageIndex === index ? 'border-yellow-600' : 'border-gray-200'
                    }`}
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
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{bracelet.name}</h1>
              <div className="flex items-center gap-2 mb-4">
                {bracelet.inStock ? (
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    In Stock
                  </Badge>
                ) : (
                  <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                    Out of Stock
                  </Badge>
                )}
                {bracelet.isFeatured && (
                  <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                    <Zap className="h-3 w-3 mr-1" />
                    Featured
                  </Badge>
                )}
              </div>
            </div>

            {showPrices && (
              <div className="border-t border-b py-4">
                <p className="text-4xl font-bold text-gray-900">{formatPrice(bracelet.price, bracelet.currency)}</p>
              </div>
            )}

            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Badge className={getMetalColorClass(bracelet.metal)}>
                  {bracelet.metal}
                </Badge>
                <Badge className={getGemColorClass(bracelet.primaryGem)}>
                  {bracelet.primaryGem}
                </Badge>
                <Badge variant="outline">{bracelet.style}</Badge>
              </div>

              <p className="text-gray-600 leading-relaxed">{bracelet.description}</p>

              {bracelet.details && (
                <Card>
                  <CardContent className="p-4 space-y-2">
                    <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                      <Award className="h-4 w-4 text-yellow-600" />
                      Product Details
                    </h3>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      {bracelet.details.gemWeightCt && (
                        <div>
                          <span className="text-gray-500">Total Carat:</span>
                          <p className="font-medium">{bracelet.details.gemWeightCt} ct</p>
                        </div>
                      )}
                      {bracelet.details.length && (
                        <div>
                          <span className="text-gray-500">Length:</span>
                          <p className="font-medium">{bracelet.details.length}</p>
                        </div>
                      )}
                      {bracelet.details.certificate && (
                        <div className="col-span-2">
                          <span className="text-gray-500">Certificate:</span>
                          <p className="font-medium">{bracelet.details.certificate}</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            <div className="flex gap-3">
              <Button className="flex-1 bg-yellow-600 hover:bg-yellow-700 text-white" size="lg">
                <ShoppingCart className="h-5 w-5 mr-2" />
                Add to Cart
              </Button>
              <Button variant="outline" size="lg">
                <Heart className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-sm text-yellow-800">
                <Eye className="h-4 w-4 inline mr-2" />
                {Math.floor(Math.random() * 50) + 10} people are viewing this item
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
