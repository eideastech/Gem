import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown, Package } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { useInventoryWebSocket } from "@/hooks/use-inventory-websocket";
import { Badge } from "@/components/ui/badge";
import type { Gem } from "@shared/schema";
const catsEyeImage = "/images/gems/cats-eye/cats-eye-chrysoberyl.webp";

// Cat's Eye Hue Variations for Slider
import goldenGreenCatsEyeImage from "@assets/golden_green_ceylon_cats_eye_1756876776917.webp";
import honeyYellowCatsEyeImage from "../assets/honey-yellow-cats-eye.webp";
import brownishGreenCatsEyeImage from "../assets/brownish-green-cats-eye.webp";

// Sample Ceylon Cat's Eye variants
const ceylonCatsEyes = [
  { id: 1, name: "Ceylon Cat's Eye - 3.15 cts", carat: "3.15", image: "/images/gems/cats-eye/cats-eye-chrysoberyl.webp", price: "$8,950.00" },
  { id: 2, name: "Ceylon Cat's Eye - 2.84 cts", carat: "2.84", image: "/images/gems/cats-eye/cats-eye-chrysoberyl.webp", price: "$7,200.00" },
  { id: 3, name: "Ceylon Cat's Eye - 5.12 cts", carat: "5.12", image: "/images/gems/cats-eye/cats-eye-chrysoberyl.webp", price: "$15,400.00" },
  { id: 4, name: "Ceylon Cat's Eye - 1.97 cts", carat: "1.97", image: "/images/gems/cats-eye/cats-eye-chrysoberyl.webp", price: "$4,850.00" },
  { id: 5, name: "Ceylon Cat's Eye - 4.23 cts", carat: "4.23", image: "/images/gems/cats-eye/cats-eye-chrysoberyl.webp", price: "Ask for Price" },
  { id: 6, name: "Ceylon Cat's Eye - 6.78 cts", carat: "6.78", image: "/images/gems/cats-eye/cats-eye-chrysoberyl.webp", price: "Ask for Price" },
  { id: 7, name: "Ceylon Cat's Eye - 2.45 cts", carat: "2.45", image: "/images/gems/cats-eye/cats-eye-chrysoberyl.webp", price: "$6,200.00" },
  { id: 8, name: "Ceylon Cat's Eye - 3.89 cts", carat: "3.89", image: "/images/gems/cats-eye/cats-eye-chrysoberyl.webp", price: "Ask for Price" },
];

export default function CeylonCatsEye() {
  const { t } = useTranslation();
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);

  // Real-time inventory connection
  const { isConnected } = useInventoryWebSocket();

  // Fetch real gem data with inventory
  const { data: allGems = [], isLoading } = useQuery<Gem[]>({
    queryKey: ['/api/gems'],
  });

  // Filter for Cat's Eye gems
  const catsEyeGems = allGems.filter(gem => 
    gem.type.toLowerCase().includes('chrysoberyl') || 
    gem.name.toLowerCase().includes("cat's eye")
  );

  const getStockStatus = (gem: Gem) => {
    const availableStock = gem.stockQuantity - gem.reservedQuantity;
    if (availableStock <= 0) return { label: "Out of Stock", variant: "destructive" as const };
    if (availableStock <= gem.lowStockThreshold) return { label: "Low Stock", variant: "secondary" as const };
    return { label: `${availableStock} Available`, variant: "default" as const };
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb Navigation */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
            <span className="text-gray-400">›</span>
            <span className="hover:text-blue-600 transition-colors cursor-pointer">Ceylon Gemstones</span>
            <span className="text-gray-400">›</span>
            <span className="text-gray-900 font-medium">Ceylon Cat's Eye</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="py-4">
          {/* Top Section: Image Left, Description Right */}
          <div className="flex flex-col lg:flex-row gap-6 items-start">
            {/* Left Column: Image and Description */}
            <div className="lg:w-1/2">
              <img 
                src={catsEyeImage} 
                alt="Ceylon Cat's Eye"
                style={{ width: '100%', maxWidth: '500px', borderRadius: '10px', marginBottom: '20px' }}
              />
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Mined in the gem-rich central and southern provinces of Sri Lanka, these Cat's Eye gems are cut with precision to enhance their striking visual effect. Expert Sri Lankan lapidaries ensure the chatoyancy is sharp, well-centered, and vivid—qualities that define premium Ceylon Cat's Eye stones.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Their high durability and distinct glow make them ideal for rings and amulets. Sri Lanka upholds ethical mining practices and gemstone certification, ensuring authenticity and trust in every stone.
                </p>
              </div>
            </div>

            {/* Right Column: Title and Description */}
            <div className="lg:w-1/2">
              <h2 className="sosna-education-title text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
                Ceylon Cat's Eye – The Mysterious Glow
              </h2>
              <h4 className="sosna-education-subtitle text-lg md:text-xl font-semibold text-gray-700 mb-6">
                Premium quality natural Ceylon Cat's Eye from Sri Lanka
              </h4>
              <div className="sosna-education-content space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Cat's Eye, also known as Chrysoberyl Cat's Eye, is revered for its unique 'chatoyancy'—a silky band of light that glides across the surface of the stone. This mesmerizing visual effect, resembling a feline's eye in low light, makes it one of the most sought-after gemstones for collectors and spiritual enthusiasts alike.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Sri Lanka's Cat's Eye stones are considered among the finest in the world due to their clarity, golden-green tone, and perfect centering of the eye. It is believed to bring protection, good fortune, and ward off negative energies.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The chatoyancy effect in Ceylon Cat's Eye is created by parallel inclusions of fine rutile needles within the chrysoberyl crystal structure. When cut en cabochon, these inclusions reflect light to create the distinctive moving band that gives the stone its mystical appearance.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  European collectors particularly value Ceylon Cat's Eye for its rarity and mystical beauty. These stones have been associated with good fortune and protection throughout history, making them highly sought after for both their aesthetic appeal and cultural significance.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Cat's Eye Hues Section */}
        <div className="py-0 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-0 pt-2">
              <h2 className="sosna-education-heading text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Cat's Eye by Hue
              </h2>
            </div>
            
            {/* Single Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={goldenGreenCatsEyeImage}
                  alt="Golden Green Cat's Eye"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Golden Green</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/images/honey-yellow-cats-eye.webp"
                  alt="Honey Yellow Cat's Eye"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Honey Yellow</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/images/brownish-green-cats-eye-new.webp"
                  alt="Brownish Green Cat's Eye"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Brownish Green</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Featured Cat's Eye Gallery Section */}
        <div className="py-12 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Featured Ceylon Cat's Eyes
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Discover our exquisite collection of premium Ceylon Cat's Eyes, each showcasing exceptional chatoyancy and mystical beauty
              </p>
            </div>
            
            {/* Simple Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src="/images/premium-cats-eye.webp"
                  alt="Premium Cat's Eye"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Premium Cat's Eye</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/images/collectors-cats-eye.webp"
                  alt="Collectors Cat's Eye"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Collectors Cat's Eye</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/images/rare-cats-eye.webp"
                  alt="Rare Cat's Eye"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Rare Cat's Eye</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/images/natural-cats-eye.webp"
                  alt="Natural Cat's Eye"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Natural Cat's Eye</h4>
              </div>

              <div className="text-center">
                <img 
                  src={catsEyeImage}
                  alt="Natural Cat's Eye"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Natural Cat's Eye</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/images/classic-cats-eye.webp"
                  alt="Classic Cat's Eye"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Classic Cat's Eye</h4>
              </div>

            </div>
          </div>
        </div>

        <div className="border-b border-gray-100"></div>

        {/* Filter & Sort Section */}
        <div className="py-6 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 border-b border-gray-100">
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg transition-colors"
            data-testid="filter-toggle"
          >
            <Filter className="h-4 w-4" />
            <span className="font-medium">Filter & Sort</span>
          </button>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700">Sort by</label>
              <div className="relative">
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-white border border-gray-300 rounded-md px-3 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price, low to high</option>
                  <option value="price-high">Price, high to low</option>
                  <option value="carat-low">Carat, low to high</option>
                  <option value="carat-high">Carat, high to low</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            <div className="flex items-center gap-1 border border-gray-300 rounded-md">
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 ${viewMode === "list" ? "bg-blue-500 text-white" : "text-gray-600 hover:text-gray-900"}`}
                data-testid="view-list"
              >
                <List className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 ${viewMode === "grid" ? "bg-blue-500 text-white" : "text-gray-600 hover:text-gray-900"}`}
                data-testid="view-grid"
              >
                <Grid className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Filter Panel (Collapsible) */}
        {showFilters && (
          <div className="py-6 bg-gray-50 rounded-lg my-4 p-4">
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Carat Weight</h4>
                <div className="space-y-1 text-sm">
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />1.0 - 2.0 ct</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />2.0 - 3.0 ct</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />3.0 - 5.0 ct</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />5.0+ ct</label>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Shape</h4>
                <div className="space-y-1 text-sm">
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Oval Cabochon</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Round Cabochon</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Cushion Cabochon</label>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Chatoyancy</h4>
                <div className="space-y-1 text-sm">
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Sharp Eye</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Well-Centered</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Vivid Band</label>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Color</h4>
                <div className="space-y-1 text-sm">
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Golden Green</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Honey Yellow</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Brownish Green</label>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Real-time Connection Status */}
        <div className="py-2 flex justify-end">
          <div className={`flex items-center space-x-2 text-xs ${isConnected ? 'text-green-600' : 'text-gray-400'}`}>
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-gray-400'}`}></div>
            <span>{isConnected ? 'Real-time stock updates enabled' : 'Stock updates offline'}</span>
          </div>
        </div>

        {/* Product Grid - Modern Gem Tiles */}
        <div className="py-6">
          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
              <p className="text-gray-600 mt-2">Loading inventory...</p>
            </div>
          ) : (
            <div className={`grid ${viewMode === "grid" ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5" : "grid-cols-1"} gap-4`}>
              {(catsEyeGems.length > 0 ? catsEyeGems : ceylonCatsEyes).map((gem, index) => {
                // Use real gem data if available, otherwise fall back to sample data
                const isRealGem = catsEyeGems.length > 0;
                const displayGem = isRealGem ? gem as Gem : gem as any;
                const gemId = isRealGem ? displayGem.id : displayGem.id;
                const stockStatus = isRealGem ? getStockStatus(displayGem) : null;
                
                return (
                  <div 
                    key={gemId} 
                    className={`gem-tile ${viewMode === "list" ? "flex" : ""}`}
                    data-testid={`gem-card-${gemId}`}
                  >
                {viewMode === "grid" ? (
                  // Grid View - Large Image Display Layout
                  <>
                    {/* Large Image Section */}
                    <div className="gem-tile-image-container relative">
                      <img 
                        src={isRealGem ? catsEyeImage : displayGem.image} 
                        alt={displayGem.name}
                        className="gem-tile-image"
                      />
                      {stockStatus && (
                        <div className="absolute top-2 right-2">
                          <Badge variant={stockStatus.variant} className="text-xs">
                            {stockStatus.label}
                          </Badge>
                        </div>
                      )}
                    </div>
                    
                    {/* Typography Below Image */}
                    <div className="p-2">
                      {/* Gem Title */}
                      <h3 className="font-semibold text-gray-900 text-sm mb-2 leading-tight">
                        {isRealGem ? displayGem.name : `Ceylon Cat's Eye - ${displayGem.carat} cts`}
                      </h3>
                      
                      {/* Price */}
                      <div className="mb-2">
                        <span className="text-lg font-bold text-gray-900">
                          {isRealGem && displayGem.price ? `$${parseFloat(displayGem.price).toLocaleString()}` : displayGem.price}
                        </span>
                      </div>
                      
                      {/* Size & Origin */}
                      <div className="space-y-1 mb-3 text-xs text-gray-600">
                        <div>11.90 x 9.70 x 5.00 mm</div>
                        <div>{t('common.natural')} Ceylon</div>
                        {stockStatus && (
                          <div className="flex items-center space-x-1">
                            <Package className="h-3 w-3" />
                            <span>{stockStatus.label}</span>
                          </div>
                        )}
                      </div>
                      
                      {/* Button Bar */}
                      <div className="space-y-2">
                        <button 
                          className={`w-full font-medium py-2 px-3 rounded transition-all duration-200 hover:shadow-md text-xs ${
                            stockStatus?.variant === "destructive" 
                              ? "bg-gray-300 text-gray-500 cursor-not-allowed" 
                              : "bg-blue-600 hover:bg-blue-700 text-white"
                          }`}
                          disabled={stockStatus?.variant === "destructive"}
                          data-testid={`buy-now-${gemId}`}
                        >
                          {stockStatus?.variant === "destructive" ? "Out of Stock" : t('common.buyNow')}
                        </button>
                        <button 
                          className={`w-full font-medium py-2 px-3 rounded transition-all duration-200 hover:shadow-sm text-xs border ${
                            stockStatus?.variant === "destructive"
                              ? "bg-gray-100 text-gray-500 border-gray-300 cursor-not-allowed"
                              : "bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-300"
                          }`}
                          disabled={stockStatus?.variant === "destructive"}
                          data-testid={`add-cart-${gemId}`}
                        >
                          {t('common.addToCart')}
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  // List View - Horizontal Layout with Large Image
                  <>
                    <div className="gem-tile-image-container-list relative">
                      <img 
                        src={isRealGem ? catsEyeImage : displayGem.image} 
                        alt={displayGem.name}
                        className="gem-tile-image-list"
                      />
                      {stockStatus && (
                        <div className="absolute top-2 right-2">
                          <Badge variant={stockStatus.variant} className="text-xs">
                            {stockStatus.label}
                          </Badge>
                        </div>
                      )}
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900 text-base mb-2">
                          {isRealGem ? displayGem.name : `Ceylon Cat's Eye - ${displayGem.carat} cts`}
                        </h3>
                        <div className="mb-2">
                          <span className="text-xl font-bold text-gray-900">
                            {isRealGem && displayGem.price ? `$${parseFloat(displayGem.price).toLocaleString()}` : displayGem.price}
                          </span>
                        </div>
                        <div className="space-y-1 mb-3 text-sm text-gray-600">
                          <div>11.90 x 9.70 x 5.00 mm</div>
                          <div>{t('common.natural')} Ceylon</div>
                          {stockStatus && (
                            <div className="flex items-center space-x-1">
                              <Package className="h-3 w-3" />
                              <span>{stockStatus.label}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          className={`flex-1 font-medium py-2 px-4 rounded transition-all duration-200 hover:shadow-md text-sm ${
                            stockStatus?.variant === "destructive"
                              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                              : "bg-blue-600 hover:bg-blue-700 text-white"
                          }`}
                          disabled={stockStatus?.variant === "destructive"}
                          data-testid={`buy-now-${gemId}`}
                        >
                          {stockStatus?.variant === "destructive" ? "Out of Stock" : t('common.buyNow')}
                        </button>
                        <button 
                          className={`flex-1 font-medium py-2 px-4 rounded transition-all duration-200 hover:shadow-sm text-sm border ${
                            stockStatus?.variant === "destructive"
                              ? "bg-gray-100 text-gray-500 border-gray-300 cursor-not-allowed"
                              : "bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-300"
                          }`}
                          disabled={stockStatus?.variant === "destructive"}
                          data-testid={`add-cart-${gemId}`}
                        >
                          {t('common.addToCart')}
                        </button>
                      </div>
                    </div>
                  </>
                )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Load More Button */}
          <button className="w-full mt-8 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-6 rounded-lg transition-colors">
            {t('common.loadMore')}
          </button>
        </div>
      </div>
    </div>
  );
}