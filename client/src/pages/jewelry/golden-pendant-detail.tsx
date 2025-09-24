import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation, useRoute } from "wouter";
import type { Ring } from "@shared/schema";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Heart, Share2, ShieldCheck, Truck, RotateCcw } from "lucide-react";

export default function GoldenPendantDetailPage() {
  const [, params] = useRoute("/jewelry/golden-pendants/:slug");
  const [, setLocation] = useLocation();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  // Fetch pendants data
  const { data: pendants = [], isLoading } = useQuery({
    queryKey: ["/images/jewelry/golden-pendants/golden-pendants.json"],
    queryFn: async () => {
      const response = await fetch("/images/jewelry/golden-pendants/golden-pendants.json");
      if (!response.ok) throw new Error("Failed to load pendants");
      return response.json() as Ring[];
    }
  });

  // Find the specific pendant
  const pendant = pendants.find(p => p.slug === params?.slug);

  // Set document title
  useEffect(() => {
    if (pendant) {
      document.title = `${pendant.name} - Golden Pendants | Ceylon Crown Jewels`;
    }
  }, [pendant]);

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Skeleton className="aspect-square w-full rounded-lg" />
            <div className="space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Pendant not found
  if (!pendant) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Pendant Not Found</h1>
          <p className="text-gray-600 mb-6">The pendant you're looking for doesn't exist or has been removed.</p>
          <Button onClick={() => setLocation("/jewelry/golden-pendants")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Golden Pendants
          </Button>
        </div>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const formatPriceLKR = (price: number) => {
    return new Intl.NumberFormat('en-LK', {
      style: 'currency',
      currency: 'LKR'
    }).format(price);
  };

  const getUSDPrice = (pendant: Ring) => {
    return pendant.currency === 'LKR' ? Math.round(pendant.price / 300) : pendant.price;
  };

  const getLKRPrice = (pendant: Ring) => {
    return pendant.currency === 'LKR' ? pendant.price : pendant.price * 300;
  };

  // Use pendant images for gallery
  const images = pendant.images.length > 0 ? pendant.images : [pendant.thumbnail];

  return (
    <div className="min-h-screen bg-white">
      {/* Header with Breadcrumbs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Breadcrumbs 
            items={[
              { label: "Home", href: "/" },
              { label: "Jewelry", href: "/jewelry" },
              { label: "Golden Pendants", href: "/jewelry/golden-pendants" },
              { label: pendant.name }
            ]}
          />
          <div className="mt-4">
            <Button 
              variant="ghost" 
              onClick={() => setLocation("/jewelry/golden-pendants")}
              className="text-sm text-gray-600 hover:text-gray-900 -ml-4"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Golden Pendants
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="aspect-square bg-gray-50 rounded-lg overflow-hidden">
              <img
                src={images[selectedImage]}
                alt={pendant.name}
                className="w-full h-full object-cover"
                data-testid="pendant-detail-image"
              />
            </div>

            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-3 gap-2">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square bg-gray-50 rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? 'border-blue-500' : 'border-transparent'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${pendant.name} view ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Information */}
          <div className="space-y-6">
            {/* Title and Price */}
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <Badge variant="secondary">{pendant.inStock ? 'In Stock' : 'Sold Out'}</Badge>
                <Badge variant="outline">{pendant.primaryGem}</Badge>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4" data-testid="pendant-detail-title">
                {pendant.name}
              </h1>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-gray-900" data-testid="pendant-detail-price">
                  {formatPrice(getUSDPrice(pendant))}
                </div>
                <div className="text-lg text-gray-600">
                  {formatPriceLKR(getLKRPrice(pendant))}
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <p className="text-gray-600 leading-relaxed">
                {pendant.description}
              </p>
            </div>

            <Separator />

            {/* Specifications */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Specifications</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Gemstone:</span>
                    <span className="font-medium">{pendant.primaryGem}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Weight:</span>
                    <span className="font-medium">{pendant.details?.gemWeightCt || 'N/A'} ct</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Cut:</span>
                    <span className="font-medium">{pendant.details?.cut || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Origin:</span>
                    <span className="font-medium">{pendant.details?.origin || 'N/A'}</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Metal:</span>
                    <span className="font-medium">{pendant.metal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Setting:</span>
                    <span className="font-medium">{pendant.details?.setting || pendant.style}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Chain:</span>
                    <span className="font-medium">{pendant.details?.chainIncluded || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Clarity:</span>
                    <span className="font-medium">{pendant.details?.clarity || 'N/A'}</span>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            {/* Quantity and Actions */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <label htmlFor="quantity" className="text-sm font-medium text-gray-700">
                  Quantity:
                </label>
                <select
                  id="quantity"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                  className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {[1, 2, 3, 4, 5].map(num => (
                    <option key={num} value={num}>{num}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button size="lg" className="flex-1" data-testid="button-inquire">
                  Inquire Now
                </Button>
                <Button variant="outline" size="lg" data-testid="button-view-details">
                  <Heart className="h-4 w-4 mr-2" />
                  Add to Wishlist
                </Button>
                <Button variant="outline" size="lg">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>

            <Separator />

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3">
                <ShieldCheck className="h-5 w-5 text-blue-600" />
                <div>
                  <div className="text-sm font-medium">Authentic</div>
                  <div className="text-xs text-gray-500">Certified gemstone</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Truck className="h-5 w-5 text-blue-600" />
                <div>
                  <div className="text-sm font-medium">Free Shipping</div>
                  <div className="text-xs text-gray-500">Worldwide delivery</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <RotateCcw className="h-5 w-5 text-blue-600" />
                <div>
                  <div className="text-sm font-medium">30-Day Returns</div>
                  <div className="text-xs text-gray-500">Satisfaction guaranteed</div>
                </div>
              </div>
            </div>

            {/* Care Instructions */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Care Instructions</h4>
              <p className="text-sm text-gray-600">
                {pendant.details?.careInstructions || 'Handle with care and store properly'}
              </p>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">About This Pendant</h2>
            <div className="prose max-w-none text-gray-600">
              <p className="mb-4">
                This exceptional {pendant.primaryGem.toLowerCase()} pendant represents the pinnacle of fine jewelry craftsmanship. 
                Featuring a magnificent {pendant.details?.gemWeightCt || 'premium'}-carat {pendant.primaryGem.toLowerCase()} set in premium {pendant.metal.toLowerCase()}, 
                this piece showcases the natural beauty and brilliance that has made Ceylon gemstones world-renowned.
              </p>
              <p className="mb-4">
                The {pendant.details?.cut?.toLowerCase() || 'precision'} cut maximizes the gemstone's fire and brilliance, while the {pendant.style.toLowerCase()} 
                provides both security and elegance. Each pendant comes with a matching chain crafted from the same precious metal, 
                creating a complete and harmonious piece.
              </p>
              <p>
                Perfect for special occasions or as an investment piece, this pendant combines timeless design with exceptional 
                gemstone quality. The included certificate of authenticity guarantees the provenance and quality of your gemstone.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}