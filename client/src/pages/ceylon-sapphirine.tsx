import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown, Upload } from "lucide-react";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ObjectUploader } from "@/components/ObjectUploader";
import type { UploadResult } from "@uppy/core";
import { useToast } from "@/hooks/use-toast";

// Sapphirine hero image
import sapphirineHeroImage from "@assets/ceylon_sapphirine_menu_1755999695511.webp";

// Sapphirine by Cut images (using existing sapphirine image as placeholder until specific images are uploaded)
import sapphirineOvalImage from "@assets/ceylon_sapphirine_menu_1755999695511.webp";
import sapphirineCushionImage from "@assets/ceylon_sapphirine_menu_1755999695511.webp";
import sapphirinePearImage from "@assets/ceylon_sapphirine_menu_1755999695511.webp";
import sapphirineRoundImage from "@assets/ceylon_sapphirine_menu_1755999695511.webp";
import sapphirineEmeraldImage from "@assets/ceylon_sapphirine_menu_1755999695511.webp";

// Featured Sapphirine Gallery Images (using existing sapphirine image as placeholder until specific images are uploaded)
import violetSapphirineImage from "@assets/ceylon_sapphirine_menu_1755999695511.webp";
import blueSapphirineImage from "@assets/ceylon_sapphirine_menu_1755999695511.webp";
import indigoSapphirineImage from "@assets/ceylon_sapphirine_menu_1755999695511.webp";
import lavenderSapphirineImage from "@assets/ceylon_sapphirine_menu_1755999695511.webp";
import deepBlueSapphirineImage from "@assets/ceylon_sapphirine_menu_1755999695511.webp";

// Sample Ceylon Sapphirine variants
const ceylonSapphirines = [
  { id: 1, name: "Ceylon Sapphirine - 1.45 cts", carat: "1.45", image: sapphirineHeroImage, price: "$28,750.00" },
  { id: 2, name: "Ceylon Sapphirine - 2.12 cts", carat: "2.12", image: sapphirineHeroImage, price: "$45,890.00" },
  { id: 3, name: "Ceylon Sapphirine - 0.87 cts", carat: "0.87", image: sapphirineHeroImage, price: "$19,650.00" },
  { id: 4, name: "Ceylon Sapphirine - 1.78 cts", carat: "1.78", image: sapphirineHeroImage, price: "Ask for Price" },
  { id: 5, name: "Ceylon Sapphirine - 2.34 cts", carat: "2.34", image: sapphirineHeroImage, price: "Ask for Price" },
  { id: 6, name: "Ceylon Sapphirine - 1.23 cts", carat: "1.23", image: sapphirineHeroImage, price: "$25,480.00" },
  { id: 7, name: "Ceylon Sapphirine - 0.95 cts", carat: "0.95", image: sapphirineHeroImage, price: "$21,750.00" },
  { id: 8, name: "Ceylon Sapphirine - 1.67 cts", carat: "1.67", image: sapphirineHeroImage, price: "Ask for Price" },
];

export default function CeylonSapphirine() {
  const { t } = useTranslation();
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const { toast } = useToast();

  // SEO Meta Tags
  useEffect(() => {
    document.title = "Ceylon Sapphirine | Natural Sri Lankan Sapphirine Gems";
    
    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', 'Discover authentic Sri Lankan Sapphirine gems, with violet-blue hues and rare brilliance. Hand-selected, natural stones with trusted origin.');

    // Update Open Graph tags
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement('meta');
      ogTitle.setAttribute('property', 'og:title');
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute('content', 'Ceylon Sapphirine | Natural Sri Lankan Sapphirine Gems');

    let ogDescription = document.querySelector('meta[property="og:description"]');
    if (!ogDescription) {
      ogDescription = document.createElement('meta');
      ogDescription.setAttribute('property', 'og:description');
      document.head.appendChild(ogDescription);
    }
    ogDescription.setAttribute('content', 'Discover authentic Sri Lankan Sapphirine gems, with violet-blue hues and rare brilliance. Hand-selected, natural stones with trusted origin.');

    let ogImage = document.querySelector('meta[property="og:image"]');
    if (!ogImage) {
      ogImage = document.createElement('meta');
      ogImage.setAttribute('property', 'og:image');
      document.head.appendChild(ogImage);
    }
    ogImage.setAttribute('content', '/images/gems/sapphirine/sapphirine-hero.jpg');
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
          description: "Your sapphirine image has been uploaded and is now available in the showcase.",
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
            <Link href="/" className="text-purple-900 hover:text-purple-600 transition-colors">Home</Link>
            <span className="text-gray-400">›</span>
            <span className="text-purple-900 hover:text-purple-600 transition-colors cursor-pointer">Ceylon Gemstones</span>
            <span className="text-gray-400">›</span>
            <span className="text-purple-900 font-medium">Ceylon Sapphirine</span>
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
                src={sapphirineHeroImage} 
                alt="Ceylon Sapphirine"
                style={{ width: '100%', maxWidth: '500px', borderRadius: '10px', marginBottom: '20px' }}
              />
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  The island nation of Sri Lanka, historically known as Ceylon, is one of the very few locations worldwide that produces gem-quality sapphirine. This extraordinarily rare magnesium aluminum silicate mineral represents the pinnacle of gemstone collecting, with specimens so scarce they are considered among Earth's most precious materials.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Sapphirine possesses a unique crystal structure that creates mesmerizing violet-to-blue hues with exceptional brilliance. Unlike any other gemstone, sapphirine exhibits a distinctive optical character that combines deep saturation with remarkable transparency, making it instantly recognizable to connoisseurs.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The formation process of Ceylon sapphirine occurs under extreme metamorphic conditions where specific magnesium and aluminum-rich rocks undergo intense geological transformation. This rare process, combined with Sri Lanka's unique geology, creates the world's finest sapphirine specimens.
                </p>
              </div>
            </div>

            {/* Right Column: Title and Description */}
            <div className="lg:w-1/2">
              <h1 className="sosna-education-title text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
                Ceylon Sapphirine
              </h1>
              <h4 className="sosna-education-subtitle text-lg md:text-xl font-semibold text-gray-700 mb-6">
                Rare Sri Lankan Sapphirine gemstones, known for their unique violet-to-blue hues and exceptional brilliance. Explore hand-selected cuts with guaranteed authenticity.
              </h4>
              <div className="sosna-education-content space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Each Ceylon Sapphirine undergoes the most rigorous evaluation by certified gemologists who specialize in rare minerals. Only specimens meeting museum-quality standards receive authentication, ensuring each stone represents the absolute finest example of this legendary material.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The cutting and polishing of Ceylon sapphirine is performed exclusively by master craftsmen who understand the unique properties of this rare mineral. Every facet is carefully planned to maximize the stone's natural beauty while preserving its precious weight and optical phenomena.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  European collectors consider Ceylon Sapphirine the ultimate acquisition, representing both geological rarity and exceptional beauty. These gems have found homes in the world's most prestigious private collections and renowned natural history museums.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The natural formation of Ceylon sapphirine requires such specific geological conditions that gem-quality material remains extraordinarily scarce. This rarity, combined with its breathtaking beauty, makes each specimen a true treasure of the mineral kingdom.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Sapphirine by Cut Section */}
        <div className="py-0 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-0 pt-2">
              <h2 className="sosna-education-heading text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Sapphirine by Cut
              </h2>
            </div>
            
            {/* Single Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src="/attached_assets/Blue Sapphirine Gemstone Close-up_1758637108647.webp"
                  alt="Ceylon Sapphirine Oval Cut"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Oval Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/Radiant Cushion-Cut Blue Sapphire (1)_1758637974620.webp"
                  alt="Ceylon Sapphirine Cushion Cut"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Cushion Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/Blue Teardrop Gemstone Elegance_1758637171714.webp"
                  alt="Ceylon Sapphirine Pear Cut"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Pear Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/Brilliant Blue Sapphire Close-Up_1758637238472.webp"
                  alt="Ceylon Sapphirine Round Cut"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Round Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/Deep Blue Sapphire Elegance_1758637303326.webp"
                  alt="Ceylon Sapphirine Emerald Cut"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Emerald Cut</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Featured Sapphirine Gallery Section */}
        <div className="py-12 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Featured Ceylon Sapphirines
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Discover our extraordinarily rare collection of Ceylon Sapphirines, each representing museum-quality specimens of this legendary gemstone
              </p>
            </div>
            
            {/* Simple Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src="/attached_assets/Purple Gemstone with Brilliant Facets_1758639666813.webp"
                  alt="Violet Sapphirine"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Violet Sapphirine</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/Faceted Blue Sapphire On White_1758639679672.webp"
                  alt="Blue Sapphirine"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Blue Sapphirine</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/Cushion-Cut Indigo Blue Sapphire (1)_1758639692913.webp"
                  alt="Indigo Sapphirine"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Indigo Sapphirine</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/Lavender Sapphirine Gemstone Close-Up_1758639708875.webp"
                  alt="Lavender Sapphirine"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Lavender Sapphirine</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 23, 2025, 08_26_44 PM_1758639718148.webp"
                  alt="Deep Blue Sapphirine"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Deep Blue Sapphirine</h4>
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
                  className="appearance-none bg-white border border-gray-300 rounded-md px-3 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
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
                className={`p-2 ${viewMode === "list" ? "bg-purple-500 text-white" : "text-gray-600 hover:text-gray-900"}`}
                data-testid="view-list"
              >
                <List className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 ${viewMode === "grid" ? "bg-purple-500 text-white" : "text-gray-600 hover:text-gray-900"}`}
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
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />0.5 - 1.0 ct</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />1.0 - 2.0 ct</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />2.0+ ct</label>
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
                <h4 className="font-medium text-gray-900 mb-2">Quality</h4>
                <div className="space-y-1 text-sm">
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Museum Quality</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Collector Grade</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Investment Grade</label>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Color</h4>
                <div className="space-y-1 text-sm">
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Violet</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Blue</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Indigo</label>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Product Grid - Modern Gem Tiles */}
        <div className="py-6">
          <div className={`grid ${viewMode === "grid" ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5" : "grid-cols-1"} gap-4`}>
            {ceylonSapphirines.map((sapphirine) => (
              <div 
                key={sapphirine.id} 
                className={`gem-tile ${viewMode === "list" ? "flex" : ""}`}
                data-testid={`gem-card-${sapphirine.id}`}
              >
                {viewMode === "grid" ? (
                  // Grid View - Large Image Display Layout
                  <>
                    {/* Large Image Section */}
                    <div className="gem-tile-image-container">
                      <img 
                        src={sapphirine.image} 
                        alt={sapphirine.name}
                        className="gem-tile-image"
                      />
                    </div>
                    
                    {/* Typography Below Image */}
                    <div className="p-2">
                      {/* Gem Title */}
                      <h3 className="font-semibold text-gray-900 text-sm mb-2 leading-tight">
                        Ceylon Sapphirine - {sapphirine.carat} cts
                      </h3>
                      
                      {/* Price */}
                      <div className="mb-2">
                        <span className="text-lg font-bold text-gray-900">
                          {sapphirine.price}
                        </span>
                      </div>
                      
                      {/* Size & Origin */}
                      <div className="space-y-1 mb-3 text-xs text-gray-600">
                        <div>7.90 x 6.20 x 4.10 mm</div>
                        <div>Museum Quality Ceylon</div>
                      </div>
                      
                      {/* Button Bar */}
                      <div className="space-y-2">
                        <button 
                          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-3 rounded transition-all duration-200 hover:shadow-md text-xs"
                          data-testid={`inquire-${sapphirine.id}`}
                        >
                          Inquire Now
                        </button>
                        <button 
                          className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-3 rounded transition-all duration-200 hover:shadow-sm text-xs border border-gray-300"
                          data-testid={`details-${sapphirine.id}`}
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  // List View - Horizontal Layout
                  <div className="flex bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                    <div className="w-32 h-32 flex-shrink-0">
                      <img 
                        src={sapphirine.image} 
                        alt={sapphirine.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 p-4">
                      <h3 className="font-semibold text-gray-900 mb-2">
                        Ceylon Sapphirine - {sapphirine.carat} cts
                      </h3>
                      <div className="text-gray-600 text-sm mb-2">
                        7.90 x 6.20 x 4.10 mm • Museum Quality Ceylon
                      </div>
                      <div className="text-lg font-bold text-gray-900 mb-3">
                        {sapphirine.price}
                      </div>
                      <div className="flex gap-2">
                        <button 
                          className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded text-sm"
                          data-testid={`inquire-${sapphirine.id}`}
                        >
                          Inquire Now
                        </button>
                        <button 
                          className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded text-sm border border-gray-300"
                          data-testid={`details-${sapphirine.id}`}
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Upload Section */}
        <div className="border-t border-gray-100 py-8">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Upload Your Ceylon Sapphirine Images</h3>
            <p className="text-gray-600 mb-6">Share your rare Ceylon Sapphirine collection with our community of collectors</p>
            <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
              <ObjectUploader
                onGetUploadParameters={handleGetUploadParameters}
                onComplete={handleUploadComplete}
                maxFileSize={10 * 1024 * 1024} // 10MB
                maxNumberOfFiles={5}
                buttonClassName="bg-purple-600 hover:bg-purple-700 text-white"
              >
                <Upload className="h-4 w-4 mr-2" />
                Upload Ceylon Sapphirine Images
              </ObjectUploader>
              <p className="text-sm text-gray-600 mt-2">Upload up to 5 images (max 10MB each). Accepted formats: JPG, PNG, WebP</p>
            </div>
            
            {/* Display uploaded images */}
            {uploadedImages.length > 0 && (
              <div className="mt-8">
                <h4 className="text-md font-semibold text-gray-900 mb-4">Your Uploaded Images</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {uploadedImages.map((imagePath, index) => (
                    <div key={index} className="relative">
                      <img 
                        src={`https://storage.googleapis.com/${imagePath}`}
                        alt={`Uploaded sapphirine ${index + 1}`}
                        className="w-full h-32 object-cover rounded-lg border border-gray-200"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}