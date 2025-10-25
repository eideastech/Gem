import { useState, useEffect, Component } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useRoute, Link } from 'wouter'
import type { Pendant } from '@shared/schema'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import Breadcrumbs from '@/components/Breadcrumbs'
import MinimalProductCard from '@/components/MinimalProductCard'
import { ArrowLeft, Heart, Share2, Shield, Truck, Award } from 'lucide-react'
import { useLocation } from "@/contexts/LocationContext";

// Error Boundary to catch React errors
class ErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(_: Error) {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-white flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Something went wrong</h1>
            <p className="text-gray-600">Please refresh the page to try again.</p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

const gemstoneColors: Record<string, string> = {
  'Amethyst': 'bg-purple-100 text-purple-800',
  'Citrine': 'bg-yellow-100 text-yellow-800',
  'Garnet': 'bg-red-100 text-red-800',
  'Peridot': 'bg-green-100 text-green-800',
  'Sapphire': 'bg-blue-100 text-blue-800',
  'Tourmaline': 'bg-pink-100 text-pink-800',
  'Topaz': 'bg-cyan-100 text-cyan-800'
}

const metalColors: Record<string, string> = {
  'Sterling Silver': 'bg-gray-100 text-gray-800'
}

const formatPrice = (price: number, currency: string) => {
  if (currency === "USD") {
    return `$${price.toLocaleString()}`;
  }
  return `${currency} ${price.toLocaleString()}`;
};

function SilverPendantDetailPageContent() {
  const [, params] = useRoute('/jewelry/silver-pendants/:slug')
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const slug = params?.slug
  const { showPrices } = useLocation();

  const { data: pendants = [], isLoading } = useQuery<Pendant[]>({
    queryKey: ['silver-pendants'],
    queryFn: async () => {
      const response = await fetch('/images/jewelry/silver-pendants/silver-pendants.json')
      if (!response.ok) {
        throw new Error('Failed to load silver pendants')
      }
      return response.json()
    }
  })

  const pendant = pendants.find(r => r.slug === slug)
  const relatedPendants = pendants
    .filter(r => r.slug !== slug && r.primaryGem === pendant?.primaryGem)
    .slice(0, 4)

  // Update page title and meta when pendant loads
  useEffect(() => {
    if (pendant) {
      document.title = `${pendant.name} | Manidara`
      
      // Update meta description
      const metaDescription = document.querySelector('meta[name="description"]') ||
        document.createElement('meta')
      metaDescription.setAttribute('name', 'description')
      metaDescription.setAttribute('content', `${pendant.description} Sterling silver pendant with ${pendant.primaryGem}. ${formatPrice(pendant.price, pendant.currency)}.`)
      if (!document.querySelector('meta[name="description"]')) {
        document.head.appendChild(metaDescription)
      }

      // Update Open Graph tags
      const updateOrCreateOGTag = (property: string, content: string) => {
        let tag = document.querySelector(`meta[property="${property}"]`) as HTMLMetaElement
        if (!tag) {
          tag = document.createElement('meta')
          tag.setAttribute('property', property)
          document.head.appendChild(tag)
        }
        tag.setAttribute('content', content)
      }

      updateOrCreateOGTag('og:title', `${pendant.name} | Manidara`)
      updateOrCreateOGTag('og:description', pendant.description)
      updateOrCreateOGTag('og:image', pendant.thumbnail)
      updateOrCreateOGTag('og:type', 'product')
      updateOrCreateOGTag('product:price:amount', pendant.price.toString())
      updateOrCreateOGTag('product:price:currency', pendant.currency)
    }
  }, [pendant])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b">
          <div className="container mx-auto px-4 py-4">
            <Skeleton className="h-6 w-96" />
          </div>
        </div>
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              <Skeleton className="aspect-square w-full rounded-lg" />
              <div className="flex gap-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="aspect-square w-20 rounded" />
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-6 w-1/4" />
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-40 w-full" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!pendant) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Pendant not found</h2>
          <p className="text-gray-600 mb-4">The pendant you're looking for doesn't exist.</p>
          <Link href="/jewelry/silver-pendants">
            <Button>Back to Silver Pendants</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Breadcrumbs */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <Breadcrumbs 
            items={[
              { label: "Home", href: "/" },
              { label: "Jewelry", href: "/jewelry" },
              { label: "Silver Pendants", href: "/jewelry/silver-pendants" },
              { label: pendant.name }
            ]} 
          />
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link href="/jewelry/silver-pendants">
          <Button variant="ghost" className="mb-6 gap-2" data-testid="back-button">
            <ArrowLeft className="h-4 w-4" />
            Back to Silver Pendants
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square overflow-hidden rounded-lg bg-white shadow-sm">
              <img
                src={pendant.images[selectedImageIndex]}
                alt={pendant.name}
                className="w-full h-full object-cover"
                data-testid="pendant-main-image"
              />
            </div>
            
            {pendant.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {pendant.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`flex-shrink-0 aspect-square w-20 rounded border-2 overflow-hidden transition-colors ${
                      selectedImageIndex === index 
                        ? 'border-gray-900' 
                        : 'border-gray-200 hover:border-gray-400'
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

          {/* Product Information */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2" data-testid="pendant-name">
                {pendant.name}
              </h1>
              {showPrices && (
                <p className="text-2xl font-bold text-gray-900" data-testid="pendant-price">
                  {formatPrice(pendant.price, pendant.currency)}
                </p>
              )}
            </div>

            <div className="flex gap-2">
              <Badge 
                className={gemstoneColors[pendant.primaryGem] || 'bg-gray-100 text-gray-800'}
                data-testid="pendant-gemstone-badge"
              >
                {pendant.primaryGem}
              </Badge>
              <Badge 
                className={metalColors[pendant.metal] || 'bg-gray-100 text-gray-800'}
                data-testid="pendant-metal-badge"
              >
                {pendant.metal}
              </Badge>
              <Badge variant="outline" data-testid="pendant-style-badge">
                {pendant.style}
              </Badge>
              {pendant.inStock && (
                <Badge variant="secondary" className="bg-green-100 text-green-800" data-testid="pendant-stock-badge">
                  In Stock
                </Badge>
              )}
            </div>

            <p className="text-gray-600 leading-relaxed" data-testid="pendant-description">
              {pendant.description}
            </p>

            <Separator />

            {/* Product Details */}
            <div className="space-y-3">
              <h3 className="font-semibold text-gray-900">Specifications</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                {pendant.details?.gemWeightCt && (
                  <div>
                    <span className="text-gray-500">Carat Weight:</span>
                    <span className="ml-2 font-medium" data-testid="pendant-carat-weight">{pendant.details.gemWeightCt} ct</span>
                  </div>
                )}
                {pendant.details?.chainLength && (
                  <div>
                    <span className="text-gray-500">Chain Length:</span>
                    <span className="ml-2 font-medium" data-testid="pendant-chain-length">{pendant.details.chainLength}</span>
                  </div>
                )}
                {pendant.details?.certificate && (
                  <div className="col-span-2">
                    <span className="text-gray-500">Certificate:</span>
                    <span className="ml-2 font-medium" data-testid="pendant-certificate">{pendant.details.certificate}</span>
                  </div>
                )}
                {pendant.sku && (
                  <div>
                    <span className="text-gray-500">SKU:</span>
                    <span className="ml-2 font-medium" data-testid="pendant-sku">{pendant.sku}</span>
                  </div>
                )}
              </div>
            </div>

            <Separator />

            {/* Action Buttons */}
            <div className="space-y-4">
              <Button size="lg" className="w-full" data-testid="inquire-now-button">
                Inquire Now
              </Button>
              
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" size="lg" className="gap-2" data-testid="wishlist-button">
                  <Heart className="h-4 w-4" />
                  Add to Wishlist
                </Button>
                <Button variant="outline" size="lg" className="gap-2" data-testid="share-button">
                  <Share2 className="h-4 w-4" />
                  Share
                </Button>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="border-t pt-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="space-y-2">
                  <Shield className="h-6 w-6 mx-auto text-gray-400" />
                  <div>
                    <div className="font-medium text-sm">Authentic</div>
                    <div className="text-xs text-gray-500">Genuine gems</div>
                  </div>
                </div>
                <div className="space-y-2">
                  <Truck className="h-6 w-6 mx-auto text-gray-400" />
                  <div>
                    <div className="font-medium text-sm">Fast Shipping</div>
                    <div className="text-xs text-gray-500">Worldwide delivery</div>
                  </div>
                </div>
                <div className="space-y-2">
                  <Award className="h-6 w-6 mx-auto text-gray-400" />
                  <div>
                    <div className="font-medium text-sm">Certified</div>
                    <div className="text-xs text-gray-500">Quality assured</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedPendants.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              More {pendant.primaryGem} Pendants
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedPendants.map((relatedPendant) => (
                <MinimalProductCard
                  key={relatedPendant.slug}
                  ring={relatedPendant as any}
                  productType="pendants"
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function SilverPendantDetailPage() {
  return (
    <ErrorBoundary>
      <SilverPendantDetailPageContent />
    </ErrorBoundary>
  )
}
