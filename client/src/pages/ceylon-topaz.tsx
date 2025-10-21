import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown, Upload } from "lucide-react";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ObjectUploader } from "@/components/ObjectUploader";
import type { UploadResult } from "@uppy/core";
import { useToast } from "@/hooks/use-toast";

// Topaz hero and main images (using existing topaz image as placeholder)
import topazHeroImage from "@assets/ceylon_topaz_menu_resized_1755999404353.webp";

// Topaz by Cut images (using existing topaz image as placeholder until specific images are uploaded)
import topazOvalImage from "@assets/ChatGPT Image Sep 10, 2025, 11_05_04 PM_1757525772509.webp";
import topazCushionImage from "@assets/ChatGPT Image Sep 10, 2025, 11_09_07 PM_1757526010737.webp";
import topazPearImage from "@assets/ChatGPT Image Sep 10, 2025, 11_11_28 PM_1757526137107.webp";
import topazRoundImage from "@assets/ChatGPT Image Sep 10, 2025, 11_13_09 PM_1757526235170.webp";
import topazEmeraldImage from "@assets/ChatGPT Image Sep 10, 2025, 11_16_35 PM_1757526434755.webp";

// Featured Topaz Gallery Images (using existing topaz image as placeholder until specific images are uploaded)
import imperialTopazImage from "@assets/ChatGPT Image Sep 10, 2025, 11_21_18 PM_1757526724912.webp";
import goldenTopazImage from "@assets/2021_10_04_14_38_39_master_768x768_1757527265015.webp";
import blueTopazImage from "@assets/ChatGPT Image Sep 10, 2025, 11_31_56 PM_1757527365786.webp";
import whiteTopazImage from "@assets/ChatGPT Image Sep 10, 2025, 11_34_39 PM_1757527517897.webp";
import mysticTopazImage from "@assets/ChatGPT Image Sep 10, 2025, 11_43_50 PM_1757528282612.webp";

// Ceylon Topaz Collection Images
import topaz1 from "@assets/1 blutopz_1761067621992.webp";
import topaz2 from "@assets/2 topaz_1761067621994.webp";
import topaz3 from "@assets/3 topz_1761067621995.webp";
import topaz4 from "@assets/4 topz_1761067621995.webp";
import topaz5 from "@assets/5 topz_1761067621996.webp";
import topaz6 from "@assets/6 topz_1761067621996.webp";
import topaz7 from "@assets/7 topz_1761067621997.webp";
import topaz8 from "@assets/8 topz_1761067621997.webp";

// Sample Ceylon Topaz variants
const ceylonTopaz = [
  { id: 1, name: "Ceylon Topaz - 3.45 cts", carat: "3.45", image: topaz1, price: "$2,175.80" },
  { id: 2, name: "Ceylon Topaz - 5.12 cts", carat: "5.12", image: topaz2, price: "$4,892.40" },
  { id: 3, name: "Ceylon Topaz - 2.87 cts", carat: "2.87", image: topaz3, price: "$3,156.90" },
  { id: 4, name: "Ceylon Topaz - 7.23 cts", carat: "7.23", image: topaz4, price: "$6,845.70" },
  { id: 5, name: "Ceylon Topaz - 4.98 cts", carat: "4.98", image: topaz5, price: "Ask for Price" },
  { id: 6, name: "Ceylon Topaz - 6.67 cts", carat: "6.67", image: topaz6, price: "Ask for Price" },
  { id: 7, name: "Ceylon Topaz - 2.55 cts", carat: "2.55", image: topaz7, price: "$4,164.25" },
  { id: 8, name: "Ceylon Topaz - 8.45 cts", carat: "8.45", image: topaz8, price: "Ask for Price" },
];

export default function CeylonTopaz() {
  const { t } = useTranslation();
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const { toast } = useToast();

  // SEO Meta Tags Update
  useEffect(() => {
    // Update document title
    document.title = "Ceylon Topaz | Natural Sri Lankan Topaz Gems - Manidara";
    
    // Update or create meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.getElementsByTagName('head')[0].appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', 'Explore authentic Sri Lankan Topaz, from golden yellow to icy blue, crafted into stunning cuts with natural brilliance. Premium Ceylon topaz specimens for collectors.');

    // Update or create Open Graph tags
    const updateOrCreateOGTag = (property: string, content: string) => {
      let ogTag = document.querySelector(`meta[property="${property}"]`);
      if (!ogTag) {
        ogTag = document.createElement('meta');
        ogTag.setAttribute('property', property);
        document.getElementsByTagName('head')[0].appendChild(ogTag);
      }
      ogTag.setAttribute('content', content);
    };

    updateOrCreateOGTag('og:title', 'Ceylon Topaz | Natural Sri Lankan Topaz Gems');
    updateOrCreateOGTag('og:description', 'Discover our exquisite collection of natural Ceylon Topaz featuring exceptional brilliance and stunning golden to blue hues from Sri Lanka.');
    updateOrCreateOGTag('og:type', 'website');
    updateOrCreateOGTag('og:url', window.location.href);
    updateOrCreateOGTag('og:image', topazHeroImage);

    // Cleanup function to reset title when component unmounts
    return () => {
      document.title = "Manidara";
    };
  }, []);

  // Handle getting upload parameters
  const handleGetUploadParameters = async () => {
    try {
      const response = await fetch("/api/gems/upload", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });
      
      if (!response.ok) {
        throw new Error("Failed to get upload URL");
      }
      
      const data = await response.json();
      return {
        method: "PUT" as const,
        url: data.uploadURL,
      };
    } catch (error) {
      console.error("Error getting upload parameters:", error);
      toast({
        title: "Upload Error",
        description: "Failed to prepare upload. Please try again.",
        variant: "destructive",
      });
      throw error;
    }
  };

  // Handle upload completion
  const handleUploadComplete = async (result: UploadResult<Record<string, unknown>, Record<string, unknown>>) => {
    try {
      if (result.successful && result.successful.length > 0) {
        const uploadedFile = result.successful[0];
        const imageURL = uploadedFile.uploadURL;
        
        // Set image metadata on the server
        const response = await fetch("/api/gems/images", {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ imageURL }),
        });
        
        if (!response.ok) {
          throw new Error("Failed to set image metadata");
        }
        
        const data = await response.json();
        
        // Add to uploaded images list for preview
        setUploadedImages(prev => [...prev, data.objectPath]);
        
        toast({
          title: "Upload Successful",
          description: "Your gem image has been uploaded and is now available in the showcase.",
        });
      }
    } catch (error) {
      console.error("Error handling upload completion:", error);
      toast({
        title: "Upload Error",
        description: "Upload completed but failed to process. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb Navigation */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-amber-600 transition-colors">Home</Link>
            <span className="text-gray-400">›</span>
            <span className="hover:text-amber-600 transition-colors cursor-pointer">Ceylon Gemstones</span>
            <span className="text-gray-400">›</span>
            <span className="text-gray-900 font-medium">Ceylon Topaz</span>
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
                src={topazHeroImage} 
                alt="Ceylon Topaz"
                style={{ width: '100%', maxWidth: '500px', borderRadius: '10px', marginBottom: '20px' }}
              />
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Sri Lanka, the legendary "Island of Gems," has been producing some of the world's finest topaz specimens for over two millennia. These natural geological formations occur in the island's pegmatite deposits and alluvial gravels, creating gems of exceptional clarity and brilliance that rival the finest specimens from any global source.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Topaz displays remarkable optical properties with exceptional refractive index values that create stunning brilliance and fire. The crystal structure of these natural aluminum silicate minerals allows for perfect light transmission, resulting in gems that exhibit extraordinary scintillation and optical performance.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The traditional mining methods employed in Sri Lanka ensure sustainable extraction while preserving the natural environment. Local artisans have perfected techniques passed down through generations, carefully recovering these precious gems from river gravels and hard rock deposits throughout the gem-bearing regions of the island.
                </p>
              </div>
            </div>

            {/* Right Column: Title and Description */}
            <div className="lg:w-1/2">
              <h2 className="sosna-education-title text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
                Ceylon Topaz – Natural
              </h2>
              <h4 className="sosna-education-subtitle text-lg md:text-xl font-semibold text-gray-700 mb-6">
                Premium quality natural Ceylon Topaz from Sri Lanka
              </h4>
              <div className="sosna-education-content space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Each Ceylon Topaz specimen undergoes rigorous quality assessment by certified gemologists who evaluate color intensity, clarity grades, cutting precision, and carat weight. Only stones meeting the most stringent standards receive authentication, ensuring investment-grade quality for discerning collectors and jewelry connoisseurs.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The precision cutting of Ceylon topaz requires exceptional skill and understanding of the crystal's optical properties. Master lapidaries in Sri Lanka utilize time-honored techniques refined over centuries, carefully orienting each stone to maximize its natural brilliance and fire while maintaining structural integrity and optimal light performance.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  European collectors have long recognized Ceylon Topaz for its exceptional value proposition and superior optical characteristics. These gems offer diamond-like brilliance at accessible prices, making them ideal for both fine jewelry applications and investment portfolios seeking diversification into precious gemstone assets.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The geological formation of Ceylon topaz occurs within granitic pegmatites where fluorine-rich hydrothermal solutions crystallize under specific temperature and pressure conditions. This unique formation process creates gems with exceptional clarity, superior hardness, and the brilliant optical properties that distinguish Ceylon topaz in the global marketplace.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Topaz by Cut Section */}
        <div className="py-0 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-0 pt-2">
              <h2 className="sosna-education-heading text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Topaz by Cut
              </h2>
            </div>
            
            {/* Single Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={topazOvalImage}
                  alt="Oval Cut Topaz"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Oval Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src={topazCushionImage}
                  alt="Cushion Cut Topaz"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Cushion Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src={topazPearImage}
                  alt="Pear Cut Topaz"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Pear Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src={topazRoundImage}
                  alt="Round Cut Topaz"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Round Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src={topazEmeraldImage}
                  alt="Emerald Cut Topaz"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Emerald Cut</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Featured Topaz Gallery Section */}
        <div className="py-12 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Featured Ceylon Topaz
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Discover our exquisite collection of premium Ceylon Topaz, each showcasing exceptional brilliance and natural beauty
              </p>
            </div>
            
            {/* Simple Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={imperialTopazImage}
                  alt="Imperial Topaz"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Imperial Topaz</h4>
              </div>

              <div className="text-center">
                <img 
                  src={goldenTopazImage}
                  alt="Golden Topaz"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Golden Topaz</h4>
              </div>

              <div className="text-center">
                <img 
                  src={blueTopazImage}
                  alt="Blue Topaz"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Blue Topaz</h4>
              </div>

              <div className="text-center">
                <img 
                  src={whiteTopazImage}
                  alt="White Topaz"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">White Topaz</h4>
              </div>

              <div className="text-center">
                <img 
                  src={mysticTopazImage}
                  alt="Mystic Topaz"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Mystic Topaz</h4>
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
                  className="appearance-none bg-white border border-gray-300 rounded-md px-3 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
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
                className={`p-2 ${viewMode === "list" ? "bg-amber-500 text-white" : "text-gray-600 hover:text-gray-900"}`}
                data-testid="view-list"
              >
                <List className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 ${viewMode === "grid" ? "bg-amber-500 text-white" : "text-gray-600 hover:text-gray-900"}`}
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
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />1.0 - 3.0 ct</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />3.0 - 5.0 ct</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />5.0 - 8.0 ct</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />8.0+ ct</label>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Shape</h4>
                <div className="space-y-1 text-sm">
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Round</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Oval</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Cushion</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Pear</label>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Color</h4>
                <div className="space-y-1 text-sm">
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Colorless</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Golden</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Blue</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Imperial</label>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Treatment</h4>
                <div className="space-y-1 text-sm">
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Natural</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Enhanced</label>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Product Grid - Modern Gem Tiles */}
        <div className="py-6">
          <div className={`grid ${viewMode === "grid" ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5" : "grid-cols-1"} gap-4`}>
            {ceylonTopaz.map((topaz) => (
              <div 
                key={topaz.id} 
                className={`gem-tile ${viewMode === "list" ? "flex" : ""}`}
                data-testid={`gem-card-${topaz.id}`}
              >
                {viewMode === "grid" ? (
                  // Grid View - Large Image Display Layout
                  <>
                    {/* Large Image Section */}
                    <div className="gem-tile-image-container">
                      <img 
                        src={topaz.image} 
                        alt={topaz.name}
                        className="gem-tile-image"
                      />
                    </div>
                    
                    {/* Typography Below Image */}
                    <div className="p-2">
                      {/* Gem Title */}
                      <h3 className="font-semibold text-gray-900 text-sm mb-2 leading-tight">
                        Ceylon Topaz - {topaz.carat} cts
                      </h3>
                      
                      {/* Price */}
                      <div className="mb-2">
                        <span className="text-lg font-bold text-gray-900">
                          ${(Math.random() * 8000 + 2000).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                        </span>
                      </div>
                      
                      {/* Size & Origin */}
                      <div className="space-y-1 mb-3 text-xs text-gray-600">
                        <div>12.50 x 10.20 x 6.80 mm</div>
                        <div>{t('common.natural')} Ceylon</div>
                      </div>
                      
                      {/* Button Bar */}
                      <div className="space-y-2">
                        <button 
                          className="w-full bg-amber-600 hover:bg-amber-700 text-white font-medium py-2 px-3 rounded transition-all duration-200 hover:shadow-md text-xs"
                          data-testid={`buy-now-${topaz.id}`}
                        >
                          {t('common.buyNow')}
                        </button>
                        <button 
                          className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-3 rounded transition-all duration-200 hover:shadow-sm text-xs border border-gray-300"
                          data-testid={`add-cart-${topaz.id}`}
                        >
                          {t('common.addToCart')}
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  // List View - Horizontal Layout
                  <>
                    <div className="w-32 h-32 flex-shrink-0">
                      <img 
                        src={topaz.image} 
                        alt={topaz.name}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>
                    <div className="flex-1 p-4">
                      <h3 className="font-semibold text-gray-900 text-lg mb-2">
                        Ceylon Topaz - {topaz.carat} cts
                      </h3>
                      <div className="text-sm text-gray-600 mb-2">
                        <div>12.50 x 10.20 x 6.80 mm</div>
                        <div>{t('common.natural')} Ceylon</div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xl font-bold text-gray-900">
                          ${(Math.random() * 8000 + 2000).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                        </span>
                        <div className="flex gap-2">
                          <button className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded text-sm">
                            {t('common.buyNow')}
                          </button>
                          <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded text-sm border border-gray-300">
                            {t('common.addToCart')}
                          </button>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Upload Section */}
        <div className="py-8 border-t border-gray-100">
          <div className="text-center mb-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Upload Your Topaz Images</h3>
            <p className="text-gray-600">Share your Ceylon Topaz specimens with our community</p>
          </div>

          <div className="max-w-2xl mx-auto">
            <ObjectUploader
              onGetUploadParameters={handleGetUploadParameters}
              onComplete={handleUploadComplete}
            >
              <Upload className="h-4 w-4 mr-2" />
              Upload Topaz Images
            </ObjectUploader>
          </div>

          {/* Display uploaded images */}
          {uploadedImages.length > 0 && (
            <div className="mt-8">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Recently Uploaded</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {uploadedImages.map((imagePath, index) => (
                  <div key={index} className="aspect-square">
                    <img
                      src={imagePath}
                      alt={`Uploaded topaz ${index + 1}`}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}