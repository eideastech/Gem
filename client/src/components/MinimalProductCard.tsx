import { Link } from "wouter";
import { useState, useRef, useEffect } from "react";
import type { Ring, Earring, Pendant, Bracelet } from "@shared/schema";
import { ImageViewer } from "@/components/ImageViewer";

interface MinimalProductCardProps {
  ring: Ring | Earring | Pendant | Bracelet;
  productType?: 'rings' | 'earrings' | 'pendants' | 'bracelets' | 'golden-rings' | 'golden-pendants' | 'golden-earrings' | 'golden-bracelets' | 'silver-rings' | 'silver-earrings' | 'silver-pendants' | 'silver-bracelets' | 'red-gemstone-jewelry' | 'green-gemstone-jewelry' | 'blue-gemstone-jewelry' | 'pink-gemstone-jewelry' | 'purple-gemstone-jewelry' | 'yellow-gemstone-jewelry' | 'brown-gemstone-jewelry' | 'ruby-jewelry' | 'sapphire-jewelry' | 'tanzanite-jewelry' | 'garnet-jewelry';
}

export default function MinimalProductCard({ ring, productType = 'rings' }: MinimalProductCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showViewer, setShowViewer] = useState(false);
  const [hoveredElement, setHoveredElement] = useState<HTMLElement | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const hoverTimerRef = useRef<NodeJS.Timeout | null>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);

  // Detect mobile devices
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);
  
  const formatPrice = (price: number, currency: string) => {
    // Display price with currency symbol
    if (currency === "USD") {
      return `$${price.toLocaleString()}`;
    }
    return `${currency} ${price.toLocaleString()}`;
  };

  const hasMultipleImages = ring.images && ring.images.length > 1;
  const displayImage = ring.images && ring.images[currentImageIndex] ? ring.images[currentImageIndex] : ring.thumbnail;
  const allImages = ring.images && ring.images.length > 0 ? ring.images : [ring.thumbnail];
  
  // Generate appropriate route and test IDs based on product type
  const baseRoute = `/jewelry/${productType}`;
  const productPrefix = productType === 'earrings' ? 'earring' : productType === 'pendants' ? 'pendant' : productType === 'bracelets' ? 'bracelet' : productType === 'golden-rings' ? 'ring' : productType === 'golden-pendants' ? 'pendant' : productType === 'golden-earrings' ? 'earring' : productType === 'golden-bracelets' ? 'bracelet' : productType === 'silver-rings' ? 'ring' : productType === 'silver-earrings' ? 'earring' : productType === 'silver-pendants' ? 'pendant' : productType === 'silver-bracelets' ? 'bracelet' : productType === 'red-gemstone-jewelry' ? 'jewelry' : productType === 'green-gemstone-jewelry' ? 'jewelry' : productType === 'blue-gemstone-jewelry' ? 'jewelry' : productType === 'pink-gemstone-jewelry' ? 'jewelry' : productType === 'purple-gemstone-jewelry' ? 'jewelry' : productType === 'yellow-gemstone-jewelry' ? 'jewelry' : productType === 'brown-gemstone-jewelry' ? 'jewelry' : productType === 'ruby-jewelry' ? 'jewelry' : productType === 'sapphire-jewelry' ? 'jewelry' : productType === 'tanzanite-jewelry' ? 'jewelry' : productType === 'garnet-jewelry' ? 'jewelry' : 'ring';

  const handleImageHover = (element: HTMLElement) => {
    if (isMobile) return;
    
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
    }
    
    hoverTimerRef.current = setTimeout(() => {
      setShowViewer(true);
      setHoveredElement(element);
    }, 300);
  };

  const handleImageLeave = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
    }
    if (hasMultipleImages) {
      setCurrentImageIndex(0);
    }
  };

  const handleCardClick = (e: React.MouseEvent) => {
    if (isMobile && imageContainerRef.current?.contains(e.target as Node)) {
      e.preventDefault();
      setShowViewer(true);
      setHoveredElement(imageContainerRef.current);
    }
  };

  return (
    <>
    <Link 
      href={`${baseRoute}/${ring.slug}`}
      className="group block"
      data-testid={`${productPrefix}-card-${ring.slug}`}
      onClick={handleCardClick}
    >
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow duration-200">
        {/* Image Container */}
        <div 
          ref={imageContainerRef}
          className="relative aspect-square overflow-hidden bg-gray-50"
          onMouseEnter={(e) => {
            if (hasMultipleImages) {
              setCurrentImageIndex(1);
            }
            handleImageHover(e.currentTarget);
          }}
          onMouseLeave={() => {
            handleImageLeave();
            setShowViewer(false);
            setHoveredElement(null);
          }}
          data-testid={`${productPrefix}-image-container-${ring.slug}`}
        >
          <img 
            src={displayImage}
            alt={(ring as any).altText || ring.name}
            className="w-full h-full object-cover transition-opacity duration-300"
            data-testid={`${productPrefix}-image-${ring.slug}`}
            loading="lazy"
          />
          
          {/* Stock Status - Only show if sold out */}
          {!ring.inStock && (
            <div className="absolute top-2 right-2">
              <span className="bg-gray-800 text-white text-xs font-medium px-2 py-1 rounded">
                Sold out
              </span>
            </div>
          )}
        </div>
        
        {/* Content */}
        <div className="p-3">
          {/* Product Name */}
          <h3 
            className="font-medium text-gray-900 text-sm mb-1 line-clamp-2 group-hover:text-gray-600 transition-colors"
            data-testid={`${productPrefix}-name-${ring.slug}`}
          >
            {ring.name}
          </h3>
          
          {/* Price */}
          <p 
            className="text-lg font-semibold text-gray-900"
            data-testid={`${productPrefix}-price-${ring.slug}`}
          >
            {formatPrice(ring.price, ring.currency)}
          </p>
          
          {/* Metal and Gem Info - Subtle */}
          <div className="mt-1 text-xs text-gray-500">
            {ring.metal} • {ring.primaryGem}
            {ring.details?.gemWeightCt && ` • ${ring.details.gemWeightCt} ct`}
          </div>
        </div>
      </div>
    </Link>

    {/* Image Viewer */}
    {showViewer && hoveredElement && (
      <ImageViewer
        images={allImages}
        initialIndex={currentImageIndex}
        onClose={() => {
          setShowViewer(false);
          setHoveredElement(null);
        }}
        triggerElement={hoveredElement}
        isMobile={isMobile}
      />
    )}
  </>
  );
}