import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown, Upload } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ObjectUploader } from "@/components/ObjectUploader";
import type { UploadResult } from "@uppy/core";
import { useToast } from "@/hooks/use-toast";
import moonstoneHeroImage from "@assets/ceylon_moonstone_menu_1755998782078.webp";
// Using available moonstone image for different varieties until specific images are provided
import moonstoneOvalImage from "@assets/ChatGPT Image Sep 10, 2025, 02_37_52 PM_1757495336776.webp";
import moonstoneCabochonImage from "@assets/ChatGPT Image Sep 10, 2025, 02_40_00 PM_1757495443255.webp";
import moonstoneRoundImage from "@assets/ChatGPT Image Sep 10, 2025, 02_42_13 PM_1757495580584.webp";
import moonstonePearImage from "@assets/ChatGPT Image Sep 10, 2025, 02_43_52 PM_1757495690474.webp";
import moonstoneCushionImage from "@assets/ChatGPT Image Sep 10, 2025, 02_47_45 PM_1757495964900.webp";

// Featured Moonstone Gallery Images (using same until specific gallery images are provided)
import blueMoonstoneImage from "@assets/ChatGPT Image Sep 10, 2025, 03_05_34 PM_1757497035949.webp";
import peachMoonstoneImage from "@assets/ceylon_moonstone_menu_1755998782078.webp";
import grayMoonstoneImage from "@assets/ChatGPT Image Sep 10, 2025, 03_34_46 PM_1757498759003.webp";
import whiteMoonstoneImage from "@assets/ceylon_moonstone_menu_1755998782078.webp";
import rainbowMoonstoneImage from "@assets/ChatGPT Image Sep 10, 2025, 03_37_17 PM_1757498891437.webp";

// Sample Ceylon Moonstone variants
const ceylonMoonstones = [
  { id: 1, name: "Ceylon Blue Moonstone - 2.45 cts", carat: "2.45", image: blueMoonstoneImage, price: "$2,875.50" },
  { id: 2, name: "Ceylon White Moonstone - 3.78 cts", carat: "3.78", image: whiteMoonstoneImage, price: "$1,950.75" },
  { id: 3, name: "Ceylon Peach Moonstone - 1.96 cts", carat: "1.96", image: peachMoonstoneImage, price: "$1,425.00" },
  { id: 4, name: "Ceylon Gray Moonstone - 4.12 cts", carat: "4.12", image: grayMoonstoneImage, price: "$2,200.25" },
  { id: 5, name: "Ceylon Rainbow Moonstone - 2.89 cts", carat: "2.89", image: rainbowMoonstoneImage, price: "Ask for Price" },
  { id: 6, name: "Ceylon Blue Moonstone - 5.23 cts", carat: "5.23", image: blueMoonstoneImage, price: "Ask for Price" },
  { id: 7, name: "Ceylon White Moonstone - 1.67 cts", carat: "1.67", image: whiteMoonstoneImage, price: "$1,785.90" },
  { id: 8, name: "Ceylon Peach Moonstone - 3.34 cts", carat: "3.34", image: peachMoonstoneImage, price: "Ask for Price" },
];

export default function CeylonMoonstone() {
  const { t } = useTranslation();
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const { toast } = useToast();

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
          description: "Your moonstone image has been uploaded and is now available in the showcase.",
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
            <Link href="/" className="hover:text-sky-600 transition-colors">Home</Link>
            <span className="text-gray-400">›</span>
            <span className="hover:text-sky-600 transition-colors cursor-pointer">Ceylon Gemstones</span>
            <span className="text-gray-400">›</span>
            <span className="text-gray-900 font-medium">Ceylon Moonstone</span>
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
                src={moonstoneHeroImage} 
                alt="Ceylon Moonstone"
                style={{ width: '100%', maxWidth: '500px', borderRadius: '10px', marginBottom: '20px' }}
              />
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Sri Lanka, known as the "Island of Gems," produces the world's most coveted moonstones with their mesmerizing adularescence - a mystical blue sheen that dances across the stone's surface like captured moonlight. These feldspar gems have been treasured for over 2,000 years for their ethereal beauty and spiritual significance.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Moonstones exhibit exceptional clarity and intense optical effects that are unmatched globally. The unique pegmatite deposits found in Sri Lanka's central highlands create moonstones with superior adularescent phenomena, where alternating layers of orthoclase and albite feldspar create the stone's characteristic billowy light effect.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Traditional mining techniques in Sri Lanka's moonstone regions follow ancient methods passed down through generations, ensuring sustainable extraction while preserving the delicate geological formations. Local artisans carefully hand-select each stone based on its optical properties and potential for displaying the finest adularescent effects.
                </p>
              </div>
            </div>

            {/* Right Column: Title and Description */}
            <div className="lg:w-1/2">
              <h2 className="sosna-education-title text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
                Ceylon Moonstone – Natural
              </h2>
              <h4 className="sosna-education-subtitle text-lg md:text-xl font-semibold text-gray-700 mb-6">
                Natural Sri Lankan moonstones, prized for their soft blue sheen and mystical glow
              </h4>
              <div className="sosna-education-content space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Each Ceylon Moonstone is carefully evaluated for its adularescent intensity, body color, and clarity by expert gemologists. Only stones displaying the finest optical phenomena and meeting strict quality standards receive certification, ensuring collectors acquire authentic, investment-grade specimens with superior mystical beauty.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The cutting of Ceylon moonstones requires exceptional skill to properly orient the stone and maximize the adularescent effect. Master lapidaries must understand the internal lamellar structure to create cabochons that display the strongest and most centered optical phenomena, bringing out the stone's inner glow.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  European collectors particularly treasure Ceylon Moonstones for their association with intuition, femininity, and lunar energy. These gems have been prized throughout history for their mystical properties and are considered powerful talismans, representing new beginnings and inner growth.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The formation of Ceylon moonstones occurs when feldspar minerals crystallize in alternating microscopic layers deep within pegmatite formations. This unique geological process, taking millions of years, creates the light-scattering internal structure responsible for the stone's enchanting adularescent glow.
                </p>
              </div>
            </div>
          </div>

        </div>


        {/* Moonstone Types Section */}
        <div className="py-0 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-0 pt-2">
              <h2 className="sosna-education-heading text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Moonstone by Cut
              </h2>
            </div>
            
            {/* Single Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={moonstoneOvalImage}
                  alt="Oval Moonstone"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Oval Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src={moonstoneCabochonImage}
                  alt="Cabochon Moonstone"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Cabochon Style</h4>
              </div>

              <div className="text-center">
                <img 
                  src={moonstoneRoundImage}
                  alt="Round Moonstone"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Round Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src={moonstonePearImage}
                  alt="Pear Moonstone"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Pear Shape</h4>
              </div>

              <div className="text-center">
                <img 
                  src={moonstoneCushionImage}
                  alt="Cushion Moonstone"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Cushion Cut</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Featured Moonstone Gallery Section */}
        <div className="py-12 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Featured Ceylon Moonstones
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Explore a curated collection of authentic cuts showcasing the mystical beauty and adularescent glow of Ceylon moonstones
              </p>
            </div>
            
            {/* Simple Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={blueMoonstoneImage}
                  alt="Blue Moonstone"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Blue Moonstone</h4>
              </div>

              <div className="text-center">
                <img 
                  src={whiteMoonstoneImage}
                  alt="White Moonstone"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">White Moonstone</h4>
              </div>

              <div className="text-center">
                <img 
                  src={peachMoonstoneImage}
                  alt="Peach Moonstone"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Peach Moonstone</h4>
              </div>

              <div className="text-center">
                <img 
                  src={grayMoonstoneImage}
                  alt="Gray Moonstone"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Gray Moonstone</h4>
              </div>

              <div className="text-center">
                <img 
                  src={rainbowMoonstoneImage}
                  alt="Rainbow Moonstone"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Rainbow Moonstone</h4>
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
                  className="appearance-none bg-white border border-gray-300 rounded-md px-3 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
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
                className={`p-2 ${viewMode === "list" ? "bg-sky-500 text-white" : "text-gray-600 hover:text-gray-900"}`}
                data-testid="view-list"
              >
                <List className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 ${viewMode === "grid" ? "bg-sky-500 text-white" : "text-gray-600 hover:text-gray-900"}`}
                data-testid="view-grid"
              >
                <Grid className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Filter Panel (Collapsible) */}
        {showFilters && (
          <div className="py-6 bg-sky-50 rounded-lg my-4 p-4">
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
                <h4 className="font-medium text-gray-900 mb-2">Cut Style</h4>
                <div className="space-y-1 text-sm">
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Cabochon</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Oval</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Round</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Cushion</label>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Adularescence</h4>
                <div className="space-y-1 text-sm">
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Strong Blue</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Medium Blue</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />White Flash</label>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Body Color</h4>
                <div className="space-y-1 text-sm">
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Colorless</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Cream</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Gray</label>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Product Grid - Modern Gem Tiles */}
        <div className="py-6">
          <div className={`grid ${viewMode === "grid" ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5" : "grid-cols-1"} gap-4`}>
            {ceylonMoonstones.map((moonstone) => (
              <div 
                key={moonstone.id} 
                className={`gem-tile ${viewMode === "list" ? "flex" : ""}`}
                data-testid={`gem-card-${moonstone.id}`}
              >
                {viewMode === "grid" ? (
                  // Grid View - Large Image Display Layout
                  <>
                    {/* Large Image Section */}
                    <div className="gem-tile-image-container">
                      <img 
                        src={moonstone.image} 
                        alt={moonstone.name}
                        className="gem-tile-image"
                      />
                    </div>
                    
                    {/* Typography Below Image */}
                    <div className="p-2">
                      {/* Gem Title */}
                      <h3 className="font-semibold text-gray-900 text-sm mb-2 leading-tight">
                        Ceylon Moonstone - {moonstone.carat} cts
                      </h3>
                      
                      {/* Price */}
                      <div className="mb-2">
                        <span className="text-lg font-bold text-gray-900">
                          ${(Math.random() * 3000 + 1500).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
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
                          className="w-full bg-sky-600 hover:bg-sky-700 text-white font-medium py-2 px-3 rounded transition-all duration-200 hover:shadow-md text-xs"
                          data-testid={`buy-now-${moonstone.id}`}
                        >
                          {t('common.buyNow')}
                        </button>
                        <button 
                          className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-3 rounded transition-all duration-200 hover:shadow-sm text-xs border border-gray-300"
                          data-testid={`add-cart-${moonstone.id}`}
                        >
                          {t('common.addToCart')}
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  // List View - Horizontal Layout with Large Image
                  <>
                    <div className="gem-tile-image-container-list">
                      <img 
                        src={moonstone.image} 
                        alt={moonstone.name}
                        className="gem-tile-image-list"
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900 text-base mb-2">
                          Ceylon Moonstone - {moonstone.carat} cts
                        </h3>
                        <div className="mb-2">
                          <span className="text-xl font-bold text-gray-900">
                            ${(Math.random() * 3000 + 1500).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                          </span>
                        </div>
                        <div className="space-y-1 mb-3 text-sm text-gray-600">
                          <div>12.50 x 10.20 x 6.80 mm</div>
                          <div>{t('common.natural')} Ceylon</div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          className="flex-1 bg-sky-600 hover:bg-sky-700 text-white font-medium py-2 px-4 rounded transition-all duration-200 hover:shadow-md text-sm"
                          data-testid={`buy-now-${moonstone.id}`}
                        >
                          {t('common.buyNow')}
                        </button>
                        <button 
                          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded transition-all duration-200 hover:shadow-sm text-sm border border-gray-300"
                          data-testid={`add-cart-${moonstone.id}`}
                        >
                          {t('common.addToCart')}
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Gem Image Upload Section */}
        <div className="border-t border-gray-200 mt-12 pt-8">
          <div className="bg-gradient-to-r from-sky-50 to-sky-100 rounded-lg p-6 mb-8">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Add Your Moonstone to the Showcase</h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Upload high-quality images of your Ceylon Moonstones to showcase them in our professional gallery. 
                Share your mystical gemstones with fellow collectors and enthusiasts.
              </p>
              
              <div className="flex justify-center">
                <ObjectUploader
                  maxNumberOfFiles={1}
                  maxFileSize={10485760} // 10MB
                  onGetUploadParameters={handleGetUploadParameters}
                  onComplete={handleUploadComplete}
                  buttonClassName="bg-sky-600 hover:bg-sky-700 text-white font-medium px-6 py-3 rounded-lg transition-all duration-200 hover:shadow-md flex items-center gap-2"
                >
                  <Upload size={20} />
                  Upload Moonstone Image
                </ObjectUploader>
              </div>
              
              <div className="mt-4 text-sm text-gray-500">
                Supported formats: JPG, PNG, WebP • Max size: 10MB
              </div>
            </div>
          </div>

          {/* Uploaded Images Preview */}
          {uploadedImages.length > 0 && (
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Recently Uploaded</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {uploadedImages.map((imagePath, index) => (
                  <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden" data-testid={`uploaded-image-${index}`}>
                    <img 
                      src={imagePath} 
                      alt={`Uploaded moonstone ${index + 1}`}
                      className="w-full h-32 object-cover"
                      onError={(e) => {
                        // Fallback for object storage images
                        e.currentTarget.src = imagePath.startsWith('/objects/') ? imagePath : `/objects/${imagePath}`;
                      }}
                    />
                    <div className="p-2">
                      <p className="text-xs text-gray-600">Recently Added</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Load More Button */}
        <div className="text-center py-8">
          <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium px-6 py-3 rounded-lg transition-colors">
            {t('common.loadMore')}
          </button>
        </div>
      </div>
    </div>
  );
}