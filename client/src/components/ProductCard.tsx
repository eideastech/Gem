import { Link } from "wouter";
import type { Ring } from "@shared/schema";
import { useLocation } from "@/contexts/LocationContext";

interface ProductCardProps {
  ring: Ring;
}

export default function ProductCard({ ring }: ProductCardProps) {
  const { showPrices } = useLocation();
  
  const formatPrice = (price: number, currency: string) => {
    if (currency === "USD") {
      return `$${price.toLocaleString()}`;
    }
    return `${currency} ${price.toLocaleString()}`;
  };

  const getMetalColorClass = (metal: string) => {
    const metalLower = metal.toLowerCase();
    if (metalLower.includes('rose') || metalLower.includes('pink')) {
      return 'text-rose-600';
    } else if (metalLower.includes('yellow')) {
      return 'text-yellow-600';
    } else if (metalLower.includes('white') || metalLower.includes('platinum')) {
      return 'text-gray-600';
    }
    return 'text-gray-700';
  };

  const getGemColorClass = (gem: string) => {
    const gemLower = gem.toLowerCase();
    if (gemLower.includes('blue') || gemLower.includes('sapphire')) {
      return 'text-blue-600';
    } else if (gemLower.includes('ruby') || gemLower.includes('red')) {
      return 'text-red-600';
    } else if (gemLower.includes('emerald') || gemLower.includes('green')) {
      return 'text-emerald-600';
    } else if (gemLower.includes('pink')) {
      return 'text-pink-600';
    } else if (gemLower.includes('yellow')) {
      return 'text-yellow-600';
    } else if (gemLower.includes('alexandrite')) {
      return 'text-purple-600';
    }
    return 'text-gray-700';
  };

  return (
    <Link 
      href={`/jewelry/rings/${ring.slug}`}
      className="block group"
      data-testid={`ring-card-${ring.slug}`}
    >
      <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden border border-gray-100">
        {/* Image Container */}
        <div className="relative overflow-hidden">
          <div className="aspect-square overflow-hidden">
            <img 
              src={ring.thumbnail}
              alt={ring.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              data-testid={`ring-image-${ring.slug}`}
              loading="lazy"
            />
          </div>
          
          {/* Featured Badge */}
          {ring.isFeatured && (
            <div className="absolute top-3 left-3">
              <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white text-xs font-semibold px-2 py-1 rounded-full shadow-lg">
                Featured
              </span>
            </div>
          )}
          
          {/* Stock Status */}
          {!ring.inStock && (
            <div className="absolute top-3 right-3">
              <span className="bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full shadow-lg">
                Sold Out
              </span>
            </div>
          )}
        </div>
        
        {/* Content */}
        <div className="p-4">
          {/* Ring Name */}
          <h3 
            className="font-semibold text-gray-900 text-lg mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors"
            data-testid={`ring-name-${ring.slug}`}
          >
            {ring.name}
          </h3>
          
          {/* Metal and Gem Info */}
          <div className="flex flex-wrap gap-2 mb-3">
            <span className={`text-sm font-medium ${getMetalColorClass(ring.metal)}`}>
              {ring.metal}
            </span>
            <span className="text-gray-400">•</span>
            <span className={`text-sm font-medium ${getGemColorClass(ring.primaryGem)}`}>
              {ring.primaryGem}
            </span>
          </div>
          
          {/* Style */}
          <div className="mb-3">
            <span className="inline-block bg-gray-100 text-gray-700 text-xs font-medium px-2 py-1 rounded-full">
              {ring.style}
            </span>
          </div>
          
          {/* Price - Hidden for Sri Lanka */}
          {showPrices && (
            <div className="flex items-center justify-between">
              <p 
                className="text-xl font-bold text-gray-900"
                data-testid={`ring-price-${ring.slug}`}
              >
                {formatPrice(ring.price, ring.currency)}
              </p>
              
              {ring.details?.gemWeightCt && (
                <span className="text-sm text-gray-500">
                  {ring.details.gemWeightCt} ct
                </span>
              )}
            </div>
          )}
          
          {/* Ring Size if available */}
          {ring.details?.ringSize && (
            <div className="mt-2">
              <span className="text-xs text-gray-500">
                Size: {ring.details.ringSize}
              </span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}