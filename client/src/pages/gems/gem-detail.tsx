import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Heart, Share2, ShoppingCart, Award, CheckCircle, Shield, Zap } from "lucide-react";
import { useLocation } from "@/contexts/LocationContext";

interface GemProduct {
  id: number;
  slug: string;
  name: string;
  carat: string;
  image: string;
  price: string;
  dimensions?: string;
  origin?: string;
  treatment?: string;
  clarity?: string;
  cut?: string;
  color?: string;
  certificate?: string;
  description?: string;
  images?: string[];
}

const gemTypeRoutes: Record<string, { title: string; jsonPath: string }> = {
  "blue-sapphire": { title: "Ceylon Blue Sapphire", jsonPath: "/images/gems/blue-sapphire/products.json" },
  "ruby": { title: "Ceylon Ruby", jsonPath: "/images/gems/ruby/products.json" },
  "padparadscha": { title: "Padparadscha Sapphire", jsonPath: "/images/gems/padparadscha/products.json" },
  "alexandrite": { title: "Ceylon Alexandrite", jsonPath: "/images/gems/alexandrite/products.json" },
  "cats-eye": { title: "Ceylon Cat's Eye", jsonPath: "/images/gems/cats-eye/products.json" },
  "star-sapphire": { title: "Ceylon Star Sapphire", jsonPath: "/images/gems/star-sapphire/products.json" },
  "star-ruby": { title: "Ceylon Star Ruby", jsonPath: "/images/gems/star-ruby/products.json" },
  "spinel": { title: "Ceylon Spinel", jsonPath: "/images/gems/spinel/products.json" },
  "tourmaline": { title: "Ceylon Tourmaline", jsonPath: "/images/gems/tourmaline/products.json" },
};

export default function GemDetailPage() {
  const [, params] = useRoute('/gems/:type/:slug');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const gemType = params?.type || "";
  const slug = params?.slug || "";
  const { showPrices } = useLocation();
  
  const gemInfo = gemTypeRoutes[gemType];

  // Fetch gem data
  const { data: gems = [], isLoading, error } = useQuery<GemProduct[]>({
    queryKey: [gemInfo?.jsonPath],
    enabled: !!gemInfo?.jsonPath,
    queryFn: async () => {
      const response = await fetch(gemInfo.jsonPath);
      if (!response.ok) {
        throw new Error('Failed to fetch gem data');
      }
      return response.json();
    },
  });

  // Find the specific gem
  const gem = gems.find(g => g.slug === slug);

  // Update document title when gem is found
  useEffect(() => {
    if (gem && gemInfo) {
      document.title = `${gem.name} | ${gemInfo.title} | Manidara`;
    }
  }, [gem, gemInfo]);

  const formatPrice = (price: string) => {
    if (price.toLowerCase().includes('ask')) {
      return price;
    }
    return price;
  };

  const getGemColorClass = (type: string) => {
    if (type.includes('sapphire') || type.includes('blue')) {
      return 'text-blue-600 bg-blue-50';
    } else if (type.includes('ruby') || type.includes('red')) {
      return 'text-red-600 bg-red-50';
    } else if (type.includes('padparadscha')) {
      return 'text-orange-600 bg-orange-50';
    } else if (type.includes('alexandrite')) {
      return 'text-purple-600 bg-purple-50';
    } else if (type.includes('emerald') || type.includes('green') || type.includes('tourmaline')) {
      return 'text-emerald-600 bg-emerald-50';
    } else if (type.includes('spinel')) {
      return 'text-pink-600 bg-pink-50';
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

  if (error || !gem || !gemInfo) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Gemstone Not Found</h1>
          <p className="text-gray-600 mb-6">
            {error ? 'Error loading gemstone details.' : 'The gemstone you\'re looking for doesn\'t exist.'}
          </p>
          <Link href="/">
            <Button>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const images = gem.images || [gem.image];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Button variant="ghost" className="mb-4" onClick={() => window.history.back()} data-testid="back-button">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Collection
          </Button>
          
          {/* Breadcrumb */}
          <nav className="text-sm text-gray-500" data-testid="breadcrumb">
            <Link href="/" className="hover:text-gray-700">Home</Link>
            {' / '}
            <span className="hover:text-gray-700">Ceylon Gems</span>
            {' / '}
            <span className="text-gray-900">{gem.name}</span>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="aspect-square overflow-hidden rounded-xl bg-white shadow-lg">
              <img
                src={images[selectedImageIndex]}
                alt={gem.name}
                className="w-full h-full object-cover"
                data-testid="gem-main-image"
              />
            </div>
            
            {/* Thumbnail Images */}
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`aspect-square overflow-hidden rounded-lg border-2 transition-all ${
                      selectedImageIndex === index 
                        ? 'border-blue-500 shadow-md' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    data-testid={`gem-thumbnail-${index}`}
                  >
                    <img
                      src={image}
                      alt={`${gem.name} view ${index + 1}`}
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
              <h1 className="text-3xl font-bold text-gray-900 mb-2" data-testid="gem-name">
                {gem.name}
              </h1>
              {showPrices && (
                <p className="text-2xl font-bold text-blue-600" data-testid="gem-price">
                  {formatPrice(gem.price)}
                </p>
              )}
            </div>

            {/* Key Details Badges */}
            <div className="flex flex-wrap gap-2">
              <Badge className={getGemColorClass(gemType)} data-testid="gem-type-badge">
                {gemInfo.title}
              </Badge>
              <Badge variant="outline" data-testid="gem-carat-badge">
                {gem.carat} carats
              </Badge>
              {gem.origin && (
                <Badge variant="outline" data-testid="gem-origin-badge">
                  {gem.origin}
                </Badge>
              )}
              {gem.treatment && (
                <Badge className="bg-green-50 text-green-700" data-testid="gem-treatment-badge">
                  {gem.treatment}
                </Badge>
              )}
            </div>

            {/* Description */}
            {gem.description && (
              <div className="prose max-w-none">
                <p className="text-gray-600 leading-relaxed">{gem.description}</p>
              </div>
            )}

            {/* Specifications */}
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Specifications</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500">Carat Weight</p>
                  <p className="font-medium text-gray-900">{gem.carat} cts</p>
                </div>
                {gem.dimensions && (
                  <div>
                    <p className="text-gray-500">Dimensions</p>
                    <p className="font-medium text-gray-900">{gem.dimensions}</p>
                  </div>
                )}
                {gem.cut && (
                  <div>
                    <p className="text-gray-500">Cut</p>
                    <p className="font-medium text-gray-900">{gem.cut}</p>
                  </div>
                )}
                {gem.color && (
                  <div>
                    <p className="text-gray-500">Color</p>
                    <p className="font-medium text-gray-900">{gem.color}</p>
                  </div>
                )}
                {gem.clarity && (
                  <div>
                    <p className="text-gray-500">Clarity</p>
                    <p className="font-medium text-gray-900">{gem.clarity}</p>
                  </div>
                )}
                {gem.origin && (
                  <div>
                    <p className="text-gray-500">Origin</p>
                    <p className="font-medium text-gray-900">{gem.origin}</p>
                  </div>
                )}
                {gem.treatment && (
                  <div>
                    <p className="text-gray-500">Treatment</p>
                    <p className="font-medium text-gray-900">{gem.treatment}</p>
                  </div>
                )}
                {gem.certificate && (
                  <div>
                    <p className="text-gray-500">Certificate</p>
                    <p className="font-medium text-gray-900">{gem.certificate}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button className="w-full h-12 text-lg" size="lg" data-testid="buy-now-button">
                <ShoppingCart className="h-5 w-5 mr-2" />
                Buy Now
              </Button>
              <Button variant="outline" className="w-full h-12 text-lg" size="lg" data-testid="add-to-cart-button">
                Add to Cart
              </Button>
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" data-testid="add-to-wishlist-button">
                  <Heart className="h-4 w-4 mr-2" />
                  Save
                </Button>
                <Button variant="outline" className="flex-1" data-testid="share-button">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
              <div className="text-center">
                <Award className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <p className="text-xs font-medium text-gray-900">Authentic</p>
                <p className="text-xs text-gray-500">Genuine gems</p>
              </div>
              <div className="text-center">
                <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <p className="text-xs font-medium text-gray-900">Certified</p>
                <p className="text-xs text-gray-500">Quality assured</p>
              </div>
              <div className="text-center">
                <Shield className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <p className="text-xs font-medium text-gray-900">Secure</p>
                <p className="text-xs text-gray-500">Safe payment</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
