import { useState, useEffect } from 'react'
import { useRoute } from 'wouter'
import { useQuery } from '@tanstack/react-query'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { ChevronLeft, ChevronRight, Star, Share2 } from 'lucide-react'
import Breadcrumbs from '@/components/Breadcrumbs'
import MinimalProductCard from '@/components/MinimalProductCard'

interface SilverBracelet {
  slug: string;
  name: string;
  price: number;
  currency: string;
  metal: string;
  primaryGem: string;
  style: string;
  images: string[];
  thumbnail: string;
  description: string;
  sku: string;
  inStock: boolean;
  addedAt: string;
  details: {
    gemWeightCt: number;
    length: string;
    certificate: string;
  };
  tags: string[];
  isFeatured: boolean;
}

export default function SilverBraceletDetail() {
  const [, params] = useRoute('/jewelry/silver-bracelets/:slug')
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [quantity, setQuantity] = useState(1)
  
  const { data: bracelets, isLoading } = useQuery<SilverBracelet[]>({
    queryKey: ['/images/jewelry/silver-bracelets/silver-bracelets.json'],
  })

  const bracelet = bracelets?.find(b => b.slug === params?.slug)
  
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [params?.slug])

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <Skeleton className="aspect-square rounded-lg" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-20 w-full" />
          </div>
        </div>
      </div>
    )
  }

  if (!bracelet) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Bracelet Not Found</h1>
          <p className="text-gray-600 mb-8">The bracelet you're looking for doesn't exist.</p>
          <Button onClick={() => window.history.back()}>
            Go Back
          </Button>
        </div>
      </div>
    )
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % bracelet.images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + bracelet.images.length) % bracelet.images.length)
  }

  const formatPrice = (price: number, currency: string) => {
    if (currency === "USD") {
      return `$${price.toLocaleString()}`;
    }
    return `${currency} ${price.toLocaleString()}`;
  };
      return `$${price.toLocaleString()}`;
    }
    if (currency === "LKR") {
      const usdPrice = Math.round(price / 300);
      return `$${usdPrice.toLocaleString()}`;
    }
    return `${currency} ${price.toLocaleString()}`;
  };

  const relatedBracelets = bracelets?.filter(b => 
    b.slug !== bracelet.slug && 
    (b.primaryGem === bracelet.primaryGem || b.style === bracelet.style)
  ).slice(0, 4) || []

  const breadcrumbItems = [
    { label: 'Jewelry', href: '/jewelry' },
    { label: 'Silver Bracelets', href: '/jewelry/silver-bracelets' },
    { label: bracelet.name, href: `/jewelry/silver-bracelets/${bracelet.slug}` }
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <Breadcrumbs items={breadcrumbItems} />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Images */}
        <div className="space-y-4">
          <div className="relative aspect-square rounded-lg overflow-hidden bg-gray-50">
            <img 
              src={bracelet.images[currentImageIndex]}
              alt={bracelet.name}
              className="w-full h-full object-cover"
              data-testid={`bracelet-image-${bracelet.slug}`}
            />
            
            {bracelet.images.length > 1 && (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/80 backdrop-blur-sm"
                  onClick={prevImage}
                  data-testid="prev-image-button"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/80 backdrop-blur-sm"
                  onClick={nextImage}
                  data-testid="next-image-button"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </>
            )}

            {/* Image indicators */}
            {bracelet.images.length > 1 && (
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {bracelet.images.map((_, index) => (
                  <button
                    key={index}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                    }`}
                    onClick={() => setCurrentImageIndex(index)}
                    data-testid={`image-indicator-${index}`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Thumbnail gallery */}
          {bracelet.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {bracelet.images.map((image, index) => (
                <button
                  key={index}
                  className={`aspect-square rounded-md overflow-hidden border-2 transition-colors ${
                    index === currentImageIndex ? 'border-blue-500' : 'border-gray-200'
                  }`}
                  onClick={() => setCurrentImageIndex(index)}
                  data-testid={`thumbnail-${index}`}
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2" data-testid={`bracelet-name-${bracelet.slug}`}>
              {bracelet.name}
            </h1>
            <div className="flex items-center space-x-4 mb-4">
              <span className="text-2xl font-bold text-blue-600" data-testid={`bracelet-price-${bracelet.slug}`}>
                {formatPrice(bracelet.price, bracelet.currency)}
              </span>
              {!bracelet.inStock && (
                <Badge variant="secondary">Out of Stock</Badge>
              )}
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
            <p className="text-gray-600 leading-relaxed">
              {bracelet.description}
            </p>
          </div>

          <Separator />

          {/* Specifications */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Specifications</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">SKU:</span>
                <span className="ml-2 font-medium">{bracelet.sku}</span>
              </div>
              <div>
                <span className="text-gray-500">Metal:</span>
                <span className="ml-2 font-medium">{bracelet.metal}</span>
              </div>
              <div>
                <span className="text-gray-500">Primary Gem:</span>
                <span className="ml-2 font-medium">{bracelet.primaryGem}</span>
              </div>
              <div>
                <span className="text-gray-500">Style:</span>
                <span className="ml-2 font-medium">{bracelet.style}</span>
              </div>
              <div>
                <span className="text-gray-500">Gem Weight:</span>
                <span className="ml-2 font-medium">{bracelet.details.gemWeightCt} ct</span>
              </div>
              <div>
                <span className="text-gray-500">Length:</span>
                <span className="ml-2 font-medium">{bracelet.details.length}</span>
              </div>
              <div className="col-span-2">
                <span className="text-gray-500">Certificate:</span>
                <span className="ml-2 font-medium">{bracelet.details.certificate}</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Add to Cart */}
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center border rounded-md">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  data-testid="decrease-quantity"
                >
                  -
                </Button>
                <span className="px-4 py-2 min-w-[3rem] text-center" data-testid="quantity-display">
                  {quantity}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setQuantity(quantity + 1)}
                  data-testid="increase-quantity"
                >
                  +
                </Button>
              </div>
            </div>

            <div className="space-y-3">
              <Button 
                className="w-full" 
                size="lg"
                disabled={!bracelet.inStock}
                data-testid="add-to-cart-button"
              >
                {bracelet.inStock ? 'Add to Cart' : 'Out of Stock'}
              </Button>
              <Button variant="outline" className="w-full" size="lg" data-testid="inquire-button">
                Inquire Now
              </Button>
            </div>
          </div>

          <Separator />

          {/* Additional Actions */}
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm" className="flex items-center space-x-2">
              <Share2 className="h-4 w-4" />
              <span>Share</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedBracelets.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">You May Also Like</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedBracelets.map((relatedBracelet) => (
              <MinimalProductCard
                key={relatedBracelet.slug}
                ring={relatedBracelet}
                productType="silver-bracelets"
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
