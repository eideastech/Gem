import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import type { Ring } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  ArrowLeft, Heart, Share2, ShoppingCart, Eye, Zap, Award, CheckCircle,
  Star, Truck, Calendar, RefreshCw, Shield, Minus, Plus, Maximize2,
  ChevronLeft, ChevronRight, X
} from "lucide-react";
import { ProductImageMagnifier } from "@/components/ProductImageMagnifier";
import { useLocation } from "@/contexts/LocationContext";
import "@/styles/ring-detail-optimized.css";

export default function RingDetailPage() {
  const [match, params] = useRoute('/jewelry/rings/:slug');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const { showPrices } = useLocation();
  const slug = params?.slug;

  // Check if this is the optimized route variant
  const isOptimizedRoute = slug?.endsWith('-optimized') || false;
  const baseSlug = isOptimizedRoute && slug ? slug.replace('-optimized', '') : slug;

  // Fetch rings data
  const { data: rings = [], isLoading, error } = useQuery<Ring[]>({
    queryKey: ['/images/jewelry/rings/rings.json'],
    queryFn: async () => {
      const response = await fetch('/images/jewelry/rings/rings.json');
      if (!response.ok) {
        throw new Error('Failed to fetch rings data');
      }
      return response.json();
    },
  });

  // Find the specific ring using baseSlug (without -optimized suffix)
  const ring = rings.find(r => r.slug === baseSlug);

  // Update document title and data-page attribute when ring is found
  useEffect(() => {
    if (ring) {
      document.title = `${ring.name} | Ceylon Gemstone Collection`;
      
      // Add data-page attribute for scoped styling
      if (baseSlug === 'cushion-blue-sapphire-solitaire') {
        // Use optimized CSS for both default and -optimized routes
        document.body.setAttribute('data-page', 'ring-detail-optimized');
      }
    }
    
    // Cleanup on unmount
    return () => {
      document.body.removeAttribute('data-page');
    };
  }, [ring, baseSlug]);

  const formatPrice = (price: number, currency: string) => {
    if (currency === "USD") {
      return `$${price.toLocaleString()}`;
    }
    return `${currency} ${price.toLocaleString()}`;
  };

  const handleQuantityChange = (delta: number) => {
    setQuantity(prev => Math.max(1, prev + delta));
  };

  const handleQuantityInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value) || 1;
    setQuantity(Math.max(1, value));
  };

  const openLightbox = () => setIsLightboxOpen(true);
  const closeLightbox = () => setIsLightboxOpen(false);

  const navigateLightbox = (direction: 'prev' | 'next') => {
    if (!ring) return;
    const totalImages = ring.images.length;
    if (direction === 'prev') {
      setSelectedImageIndex((prev) => (prev === 0 ? totalImages - 1 : prev - 1));
    } else {
      setSelectedImageIndex((prev) => (prev === totalImages - 1 ? 0 : prev + 1));
    }
  };

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        navigateLightbox('prev');
      } else if (e.key === 'ArrowRight') {
        navigateLightbox('next');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen, ring]);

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
    }
    return 'text-gray-700 bg-gray-50';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image Gallery Skeleton */}
            <div className="flex flex-col">
              <Skeleton className="aspect-square w-full rounded-xl mb-3" />
              <div className="flex justify-center gap-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="w-20 h-20 rounded-lg flex-shrink-0" />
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
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Ring Not Found</h1>
          <p className="text-gray-600 mb-6">
            {error ? 'Error loading ring details.' : 'The ring you\'re looking for doesn\'t exist.'}
          </p>
          <Link href="/jewelry/rings">
            <Button>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Collection
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <div className={`bg-white border-b ${isOptimizedRoute ? 'ring-detail-nav' : ''}`}>
        <div className={isOptimizedRoute ? 'ring-detail-container' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4'}>
          <Link href="/jewelry/rings">
            <Button variant="ghost" className={isOptimizedRoute ? 'ring-detail-back' : 'mb-4'} data-testid="back-to-collection">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Ring Collection
            </Button>
          </Link>
          
          {/* Breadcrumb */}
          <nav className={isOptimizedRoute ? 'ring-detail-breadcrumb' : 'text-sm text-gray-500'} data-testid="breadcrumb">
            <Link href="/" className="hover:text-gray-700">Home</Link>
            {' / '}
            <Link href="/jewelry/rings" className="hover:text-gray-700">Rings</Link>
            {' / '}
            <span className="text-gray-900">{ring.name}</span>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className={isOptimizedRoute ? 'ring-detail-container ring-detail-main' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'}>
        <div className={isOptimizedRoute ? 'ring-detail-grid' : 'grid grid-cols-1 lg:grid-cols-2 gap-12'}>
          {/* Image Gallery */}
          <div className={isOptimizedRoute ? 'ring-detail-gallery' : 'flex flex-col'}>
            {/* Main Image with Magnifier */}
            <div className={isOptimizedRoute ? 'ring-detail-main-image relative' : 'aspect-square rounded-xl bg-white shadow-lg relative mb-3'}>
              <ProductImageMagnifier
                src={ring.images[selectedImageIndex]}
                alt={ring.name}
                className={isOptimizedRoute ? 'w-full h-full' : 'aspect-square rounded-xl'}
              />
              {/* Fullscreen Button */}
              <button
                onClick={openLightbox}
                className="absolute top-4 left-4 bg-white/80 hover:bg-white text-gray-700 p-2 rounded-lg shadow-md transition-all z-10"
                data-testid="open-lightbox-button"
                title="View fullscreen"
              >
                <Maximize2 className="h-5 w-5" />
              </button>
            </div>
            
            {/* Horizontal Thumbnail Strip (below main image) */}
            {ring.images.length > 1 && (
              <div className={isOptimizedRoute ? 'ring-detail-thumbnails' : 'flex justify-center gap-2'}>
                {ring.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={isOptimizedRoute 
                      ? `ring-detail-thumbnail ${selectedImageIndex === index ? 'active' : ''}`
                      : `w-20 h-20 overflow-hidden rounded-lg border-2 transition-all duration-300 flex-shrink-0 ${
                        selectedImageIndex === index 
                          ? 'border-blue-500 shadow-md scale-105' 
                          : 'border-gray-200 hover:border-gray-400 hover:shadow-sm'
                      }`
                    }
                    data-testid={`ring-thumbnail-${index}`}
                  >
                    <img
                      src={image}
                      alt={`${ring.name} view ${index + 1}`}
                      className="w-full h-full object-cover transition-opacity duration-300 hover:opacity-90"
                      loading={index > 2 ? "lazy" : undefined}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Information */}
          <div className={isOptimizedRoute ? 'ring-detail-info' : 'space-y-6'}>
            {/* Header */}
            <div className={isOptimizedRoute ? 'ring-detail-header' : ''}>
              {ring.isFeatured && (
                <Badge className="mb-2 bg-gradient-to-r from-yellow-400 to-yellow-600">
                  <Award className="h-3 w-3 mr-1" />
                  Featured
                </Badge>
              )}
              <h1 className={isOptimizedRoute ? 'ring-detail-title' : 'text-3xl font-bold text-gray-900 mb-2'} data-testid="ring-title">
                {ring.name}
              </h1>
              
              {/* Star Rating & Reviews (Optimized Route Only) */}
              {isOptimizedRoute && (
                <div className="ring-detail-rating">
                  <div className="ring-detail-stars">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4" fill={i < 4 ? "currentColor" : "none"} />
                    ))}
                  </div>
                  <span className="ring-detail-reviews-link">4.0 (24 reviews)</span>
                </div>
              )}
              
              <p className={isOptimizedRoute ? 'ring-detail-sku' : 'text-lg text-gray-600'} data-testid="ring-sku">
                {ring.sku && `SKU: ${ring.sku}`}
              </p>
            </div>

            {/* Price */}
            <div className={isOptimizedRoute ? 'ring-detail-section' : 'border-t border-gray-200 pt-6'}>
              <p className={isOptimizedRoute ? 'ring-detail-price' : 'text-3xl font-bold text-gray-900'} data-testid="ring-price">
                {showPrices ? formatPrice(ring.price, ring.currency) : 'Price available on request'}
              </p>
              {!ring.inStock && (
                <Badge variant="destructive" className="mt-2">
                  Out of Stock
                </Badge>
              )}
            </div>

            {/* Variant Selection (Optimized Route Only) */}
            {isOptimizedRoute && (
              <div className="ring-detail-variants ring-detail-section">
                <span className="ring-detail-variant-label">Ring Size</span>
                <div className="ring-detail-variant-swatches">
                  {['6', '7', '8', '9'].map((size, index) => (
                    <button
                      key={size}
                      onClick={() => setSelectedVariant(index)}
                      className={`ring-detail-variant-swatch ${selectedVariant === index ? 'selected' : ''}`}
                      style={{ 
                        background: '#f3f4f6',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.875rem',
                        fontWeight: '600'
                      }}
                      data-testid={`variant-size-${size}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Description (DEFAULT ROUTE ONLY - keep in right column) */}
            {!isOptimizedRoute && (
              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-semibold mb-3">Description</h3>
                <p className="text-gray-600 leading-relaxed" data-testid="ring-description">
                  {ring.description}
                </p>
              </div>
            )}

            {/* Specifications (DEFAULT ROUTE ONLY - keep in right column) */}
            {!isOptimizedRoute && (
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Specifications</h3>
                  <div className="space-y-3">
                    {ring.details?.ringSize && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Ring Size:</span>
                        <span className="font-medium">{ring.details.ringSize}</span>
                      </div>
                    )}
                    {ring.details?.certificate && (
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Certificate:</span>
                        <div className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                          <span className="font-medium">{ring.details.certificate}</span>
                        </div>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-gray-600">In Stock:</span>
                      <div className="flex items-center">
                        {ring.inStock ? (
                          <>
                            <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                            <span className="font-medium text-green-600">Available</span>
                          </>
                        ) : (
                          <span className="font-medium text-red-600">Out of Stock</span>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Purchase Panel (Optimized Route) or Action Buttons (Default) */}
            {isOptimizedRoute ? (
              <div className="ring-detail-purchase-panel">
                {/* Quantity Selector */}
                <div className="ring-detail-quantity">
                  <span className="ring-detail-quantity-label">Quantity:</span>
                  <div className="ring-detail-quantity-selector">
                    <button
                      className="ring-detail-quantity-btn"
                      onClick={() => handleQuantityChange(-1)}
                      disabled={quantity <= 1}
                      data-testid="button-quantity-decrease"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={handleQuantityInput}
                      className="ring-detail-quantity-input"
                      min="1"
                      data-testid="input-quantity"
                    />
                    <button
                      className="ring-detail-quantity-btn"
                      onClick={() => handleQuantityChange(1)}
                      data-testid="button-quantity-increase"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Purchase Buttons */}
                <div className="ring-detail-purchase-buttons">
                  <Button 
                    size="lg" 
                    className="w-full"
                    disabled={!ring.inStock}
                    data-testid="add-to-cart-button"
                  >
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    {ring.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline"
                    className="w-full"
                    data-testid="button-buy-now"
                  >
                    Buy Now
                  </Button>
                  <div className="flex gap-2 mt-2">
                    <Button size="lg" variant="outline" className="flex-1" data-testid="add-to-wishlist-button">
                      <Heart className="h-5 w-5" />
                    </Button>
                    <Button size="lg" variant="outline" className="flex-1" data-testid="share-button">
                      <Share2 className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4 pt-6 border-t border-gray-200">
                <div className="flex space-x-4">
                  <Button 
                    size="lg" 
                    className="flex-1"
                    disabled={!ring.inStock}
                    data-testid="add-to-cart-button"
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    {ring.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </Button>
                  <Button variant="outline" size="lg" data-testid="add-to-wishlist-button">
                    <Heart className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="lg" data-testid="share-button">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
                
                <Button variant="ghost" className="w-full" data-testid="contact-for-info">
                  <Eye className="h-4 w-4 mr-2" />
                  Request More Information
                </Button>
              </div>
            )}

            {/* Service Info Grid - 6 items in 2 columns (Optimized Route Only) */}
            {isOptimizedRoute && (
              <div className="ring-detail-services ring-detail-section">
                <div className="ring-detail-service-row">
                  <Truck className="h-4 w-4 ring-detail-service-icon" />
                  <span className="ring-detail-service-text">Free Shipping</span>
                  <span className="ring-detail-service-value">Worldwide</span>
                </div>
                <div className="ring-detail-service-row">
                  <Calendar className="h-4 w-4 ring-detail-service-icon" />
                  <span className="ring-detail-service-text">Delivery</span>
                  <span className="ring-detail-service-value">5-7 Days</span>
                </div>
                <div className="ring-detail-service-row">
                  <RefreshCw className="h-4 w-4 ring-detail-service-icon" />
                  <span className="ring-detail-service-text">Returns</span>
                  <span className="ring-detail-service-value">30 Days</span>
                </div>
                <div className="ring-detail-service-row">
                  <Shield className="h-4 w-4 ring-detail-service-icon" />
                  <span className="ring-detail-service-text">Security</span>
                  <span className="ring-detail-service-value">Verified</span>
                </div>
                <div className="ring-detail-service-row">
                  <Zap className="h-4 w-4 ring-detail-service-icon" />
                  <span className="ring-detail-service-text">Authentic Ceylon Gems</span>
                  <span className="ring-detail-service-value"></span>
                </div>
                <div className="ring-detail-service-row">
                  <CheckCircle className="h-4 w-4 ring-detail-service-icon text-green-500" />
                  <span className="ring-detail-service-text">Quality Guaranteed</span>
                  <span className="ring-detail-service-value"></span>
                </div>
              </div>
            )}

            {/* Trust Signals (Default Route Only) */}
            {!isOptimizedRoute && (
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex items-center space-x-4 text-sm text-blue-800">
                  <div className="flex items-center">
                    <Zap className="h-4 w-4 mr-1" />
                    <span>Authentic Ceylon Gems</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-4 w-4 mr-1" />
                    <span>Quality Guaranteed</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* BELOW THE FOLD - Description, Specifications, Features (Optimized Route Only) */}
        {isOptimizedRoute && (
          <div className="mt-24 space-y-6">
            {/* Description */}
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <h3 className="text-xl font-semibold mb-4">Description</h3>
              <p className="text-gray-700 leading-relaxed" data-testid="ring-description">
                {ring.description}
              </p>
            </div>

            {/* Specifications */}
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <h3 className="text-xl font-semibold mb-4">Specifications</h3>
              <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-sm">
                <div>
                  <span className="text-gray-600">Primary Gem:</span>
                  <div className="font-medium text-gray-900">{ring.primaryGem}</div>
                </div>
                {ring.details?.gemWeightCt && (
                  <div>
                    <span className="text-gray-600">Carat:</span>
                    <div className="font-medium text-gray-900">{ring.details.gemWeightCt} ct</div>
                  </div>
                )}
                <div>
                  <span className="text-gray-600">Metal:</span>
                  <div className="font-medium text-gray-900">{ring.metal}</div>
                </div>
                <div>
                  <span className="text-gray-600">Style:</span>
                  <div className="font-medium text-gray-900">{ring.style}</div>
                </div>
                {ring.details?.ringSize && (
                  <div>
                    <span className="text-gray-600">Ring Size:</span>
                    <div className="font-medium text-gray-900">{ring.details.ringSize}</div>
                  </div>
                )}
                {ring.details?.certificate && (
                  <div>
                    <span className="text-gray-600">Certificate:</span>
                    <div className="font-medium text-gray-900 flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                      {ring.details.certificate}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Features */}
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <h3 className="text-xl font-semibold mb-4">Features</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Hand-selected Ceylon gemstone with exceptional clarity</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Certified authentic by international gemological institute</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Premium {ring.metal} setting with expert craftsmanship</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Investment-grade quality suitable for collection</span>
                </li>
                {ring.details?.gemWeightCt && (
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{ring.details.gemWeightCt} carat total weight</span>
                  </li>
                )}
              </ul>
            </div>
          </div>
        )}

        {/* More Items Section (Optimized Route Only) */}
        {isOptimizedRoute && (
          <div className="ring-detail-more-items">
            <h2 className="ring-detail-more-items-title">More Items You May Like</h2>
            <div className="ring-detail-more-items-grid">
              {rings.slice(0, 8).filter(r => r.slug !== slug).slice(0, 4).map((item) => (
                <Link key={item.slug} href={`/jewelry/rings/${item.slug}`}>
                  <div className="ring-detail-more-item" data-testid={`more-item-${item.slug}`}>
                    <div className="ring-detail-more-item-image">
                      <img
                        src={item.thumbnail}
                        alt={item.name}
                        loading="lazy"
                      />
                    </div>
                    <div className="ring-detail-more-item-info">
                      <div className="ring-detail-more-item-name">{item.name}</div>
                      {showPrices && (
                        <div className="ring-detail-more-item-price">
                          {formatPrice(item.price, item.currency)}
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center"
          onClick={closeLightbox}
          data-testid="lightbox-modal"
        >
          {/* Close Button */}
          <button
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-50"
            onClick={closeLightbox}
            data-testid="lightbox-close"
          >
            <X className="h-8 w-8" />
          </button>

          {/* Previous Arrow */}
          <button
            className="absolute left-4 text-white hover:text-gray-300 transition-colors z-50"
            onClick={(e) => {
              e.stopPropagation();
              navigateLightbox('prev');
            }}
            data-testid="lightbox-prev"
          >
            <ChevronLeft className="h-12 w-12" />
          </button>

          {/* Image Container */}
          <div 
            className="relative max-w-6xl max-h-[90vh] w-full h-full flex items-center justify-center px-16"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={ring.images[selectedImageIndex]}
              alt={`${ring.name} - Image ${selectedImageIndex + 1}`}
              className="max-w-full max-h-full object-contain"
              data-testid="lightbox-image"
            />
            
            {/* Image Counter */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white bg-black bg-opacity-50 px-4 py-2 rounded">
              {selectedImageIndex + 1} / {ring.images.length}
            </div>
          </div>

          {/* Next Arrow */}
          <button
            className="absolute right-4 text-white hover:text-gray-300 transition-colors z-50"
            onClick={(e) => {
              e.stopPropagation();
              navigateLightbox('next');
            }}
            data-testid="lightbox-next"
          >
            <ChevronRight className="h-12 w-12" />
          </button>
        </div>
      )}
    </div>
  );
}
