import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown, Upload } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ObjectUploader } from "@/components/ObjectUploader";
import type { UploadResult } from "@uppy/core";
import { useToast } from "@/hooks/use-toast";
import peridotHeroImage from "@assets/ceylon_peridot_menu_resized_1755999274851.webp";
// Using available peridot images for different varieties until specific images are provided
import peridotOvalImage from "@assets/12ae4173-bf47-4125-958f-b837ab9d13be_1757522717447.webp";
import peridotCushionImage from "@assets/ChatGPT Image Sep 10, 2025, 10_16_29 PM (1)_1757523072833.webp";
import peridotPearImage from "@assets/ChatGPT Image Sep 10, 2025, 10_19_29 PM_1757523222296.webp";
import peridotRoundImage from "@assets/ChatGPT Image Sep 10, 2025, 10_22_35 PM_1757523285715.webp";
import peridotEmeraldImage from "@assets/ChatGPT Image Sep 10, 2025, 10_28_52 PM_1757523584085.webp";

// Featured Peridot Gallery Images (using same until specific gallery images are provided)
import premiumPeridotImage from "@assets/ChatGPT Image Sep 10, 2025, 10_25_15 PM_1757523382368.webp";
import classicPeridotImage from "@assets/ChatGPT Image Sep 10, 2025, 10_43_29 PM_1757524481410.webp";
import rarePeridotImage from "@assets/ChatGPT Image Sep 10, 2025, 10_47_22 PM_1757524719445.webp";
import exceptionalPeridotImage from "@assets/ChatGPT Image Sep 10, 2025, 10_49_18 PM_1757524806236.webp";
import vintagePeridotImage from "@assets/ChatGPT Image Sep 10, 2025, 10_52_22 PM_1757525015900.webp";

// Sample Ceylon Peridot variants
const ceylonPeridots = [
  { id: 1, name: "Ceylon Peridot - 2.18 cts", carat: "2.18", image: premiumPeridotImage, price: "$1,375.50" },
  { id: 2, name: "Ceylon Peridot - 3.65 cts", carat: "3.65", image: classicPeridotImage, price: "$2,890.75" },
  { id: 3, name: "Ceylon Peridot - 1.92 cts", carat: "1.92", image: rarePeridotImage, price: "$1,125.00" },
  { id: 4, name: "Ceylon Peridot - 4.47 cts", carat: "4.47", image: exceptionalPeridotImage, price: "$3,250.25" },
  { id: 5, name: "Ceylon Peridot - 2.78 cts", carat: "2.78", image: vintagePeridotImage, price: "Ask for Price" },
  { id: 6, name: "Ceylon Peridot - 5.12 cts", carat: "5.12", image: premiumPeridotImage, price: "Ask for Price" },
  { id: 7, name: "Ceylon Peridot - 1.43 cts", carat: "1.43", image: classicPeridotImage, price: "$985.90" },
  { id: 8, name: "Ceylon Peridot - 3.28 cts", carat: "3.28", image: rarePeridotImage, price: "Ask for Price" },
];

export default function CeylonPeridot() {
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
          description: "Your peridot image has been uploaded and is now available in the showcase.",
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
            <Link href="/" className="hover:text-lime-600 transition-colors">Home</Link>
            <span className="text-gray-400">›</span>
            <span className="hover:text-lime-600 transition-colors cursor-pointer">Ceylon Gemstones</span>
            <span className="text-gray-400">›</span>
            <span className="text-gray-900 font-medium">Ceylon Peridot</span>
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
                src={peridotHeroImage} 
                alt="Ceylon Peridot"
                style={{ width: '100%', maxWidth: '500px', borderRadius: '10px', marginBottom: '20px' }}
              />
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Sri Lanka's volcanic origins have created ideal conditions for producing the world's finest peridot specimens. These vibrant green olivine gems display an extraordinary clarity and brilliance that sets them apart from peridots found elsewhere, making Ceylon peridots among the most coveted by collectors worldwide.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Peridots possess a distinctive green glow that remains constant under all lighting conditions - a unique characteristic that makes them instantly recognizable. The island's unique geological environment creates peridots with minimal inclusions and exceptional transparency, showcasing the stone's natural beauty.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Traditional extraction methods in Sri Lanka ensure the highest quality specimens while maintaining sustainable practices. Local miners use time-honored techniques to carefully extract these precious gems from igneous rock formations, preserving their natural integrity and optical properties.
                </p>
              </div>
            </div>

            {/* Right Column: Title and Description */}
            <div className="lg:w-1/2">
              <h2 className="sosna-education-title text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
                Ceylon Peridot – Natural
              </h2>
              <h4 className="sosna-education-subtitle text-lg md:text-xl font-semibold text-gray-700 mb-6">
                Natural Sri Lankan Peridot, admired for its vibrant green glow and clarity
              </h4>
              <div className="sosna-education-content space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Each Ceylon Peridot undergoes rigorous evaluation by expert gemologists who assess color intensity, clarity, and optical properties. Only specimens displaying the finest green coloration and exceptional transparency receive certification, ensuring collectors acquire authentic, investment-grade peridots of superior quality.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The cutting of Ceylon peridots requires exceptional skill to maximize their distinctive green color and characteristic velvety luster. Master lapidaries carefully orient each stone to minimize any yellowish undertones while enhancing the gem's natural brilliance and scintillation.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  European markets highly value Ceylon Peridots for their unique properties and exceptional quality. These gems offer a distinctive green color unlike any other gemstone, making them perfect for collectors seeking truly individual and recognizable specimens with strong investment potential.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The formation of Ceylon peridots occurs within igneous rocks where magnesium iron silicate minerals crystallize under extreme temperatures. This unique geological process, spanning millions of years, creates the stone's distinctive crystal structure and vibrant green coloration that makes each specimen truly exceptional.
                </p>
              </div>
            </div>
          </div>

        </div>


        {/* Peridot Types Section */}
        <div className="py-0 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-0 pt-2">
              <h2 className="sosna-education-heading text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Peridot by Cut
              </h2>
            </div>
            
            {/* Single Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={peridotOvalImage}
                  alt="Oval Peridot"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Oval Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src={peridotCushionImage}
                  alt="Cushion Peridot"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Cushion Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src={peridotPearImage}
                  alt="Pear Peridot"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Pear Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src={peridotRoundImage}
                  alt="Round Peridot"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Round Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src={peridotEmeraldImage}
                  alt="Emerald Cut Peridot"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Emerald Cut</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Featured Peridot Gallery Section */}
        <div className="py-12 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Featured Ceylon Peridots
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Explore authentic cuts sourced from trusted origins, showcasing the vibrant green brilliance and exceptional clarity of Ceylon peridots
              </p>
            </div>
            
            {/* Simple Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={premiumPeridotImage}
                  alt="Premium Peridot"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Premium Peridot</h4>
              </div>

              <div className="text-center">
                <img 
                  src={classicPeridotImage}
                  alt="Classic Peridot"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Classic Peridot</h4>
              </div>

              <div className="text-center">
                <img 
                  src={rarePeridotImage}
                  alt="Rare Peridot"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Rare Peridot</h4>
              </div>

              <div className="text-center">
                <img 
                  src={exceptionalPeridotImage}
                  alt="Exceptional Peridot"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Exceptional Peridot</h4>
              </div>

              <div className="text-center">
                <img 
                  src={vintagePeridotImage}
                  alt="Vintage Peridot"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Vintage Peridot</h4>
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
                  className="appearance-none bg-white border border-gray-300 rounded-md px-3 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-lime-500"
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
                className={`p-2 ${viewMode === "list" ? "bg-lime-500 text-white" : "text-gray-600 hover:text-gray-900"}`}
                data-testid="view-list"
              >
                <List className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 ${viewMode === "grid" ? "bg-lime-500 text-white" : "text-gray-600 hover:text-gray-900"}`}
                data-testid="view-grid"
              >
                <Grid className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Filter Panel (Collapsible) */}
        {showFilters && (
          <div className="py-6 bg-lime-50 rounded-lg my-4 p-4">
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
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Round</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Oval</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Cushion</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Pear</label>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Clarity</h4>
                <div className="space-y-1 text-sm">
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Eye Clean</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Minor Inclusions</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Natural</label>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Color Intensity</h4>
                <div className="space-y-1 text-sm">
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Light Green</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Medium Green</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Vivid Green</label>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Product Grid - Modern Gem Tiles */}
        <div className="py-6">
          <div className={`grid ${viewMode === "grid" ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5" : "grid-cols-1"} gap-4`}>
            {ceylonPeridots.map((peridot) => (
              <div 
                key={peridot.id} 
                className={`gem-tile ${viewMode === "list" ? "flex" : ""}`}
                data-testid={`gem-card-${peridot.id}`}
              >
                {viewMode === "grid" ? (
                  // Grid View - Large Image Display Layout
                  <>
                    {/* Large Image Section */}
                    <div className="gem-tile-image-container">
                      <img 
                        src={peridot.image} 
                        alt={peridot.name}
                        className="gem-tile-image"
                      />
                    </div>
                    
                    {/* Typography Below Image */}
                    <div className="p-2">
                      {/* Gem Title */}
                      <h3 className="font-semibold text-gray-900 text-sm mb-2 leading-tight">
                        Ceylon Peridot - {peridot.carat} cts
                      </h3>
                      
                      {/* Price */}
                      <div className="mb-2">
                        <span className="text-lg font-bold text-gray-900">
                          ${(Math.random() * 3500 + 1000).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                        </span>
                      </div>
                      
                      {/* Size & Origin */}
                      <div className="space-y-1 mb-3 text-xs text-gray-600">
                        <div>10.80 x 8.90 x 5.20 mm</div>
                        <div>{t('common.natural')} Ceylon</div>
                      </div>
                      
                      {/* Button Bar */}
                      <div className="space-y-2">
                        <button 
                          className="w-full bg-lime-600 hover:bg-lime-700 text-white font-medium py-2 px-3 rounded transition-all duration-200 hover:shadow-md text-xs"
                          data-testid={`buy-now-${peridot.id}`}
                        >
                          {t('common.buyNow')}
                        </button>
                        <button 
                          className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-3 rounded transition-all duration-200 hover:shadow-sm text-xs border border-gray-300"
                          data-testid={`add-cart-${peridot.id}`}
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
                        src={peridot.image} 
                        alt={peridot.name}
                        className="gem-tile-image-list"
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900 text-base mb-2">
                          Ceylon Peridot - {peridot.carat} cts
                        </h3>
                        <div className="mb-2">
                          <span className="text-xl font-bold text-gray-900">
                            ${(Math.random() * 3500 + 1000).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                          </span>
                        </div>
                        <div className="space-y-1 mb-3 text-sm text-gray-600">
                          <div>10.80 x 8.90 x 5.20 mm</div>
                          <div>{t('common.natural')} Ceylon</div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          className="flex-1 bg-lime-600 hover:bg-lime-700 text-white font-medium py-2 px-4 rounded transition-all duration-200 hover:shadow-md text-sm"
                          data-testid={`buy-now-${peridot.id}`}
                        >
                          {t('common.buyNow')}
                        </button>
                        <button 
                          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded transition-all duration-200 hover:shadow-sm text-sm border border-gray-300"
                          data-testid={`add-cart-${peridot.id}`}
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
          <div className="bg-gradient-to-r from-lime-50 to-lime-100 rounded-lg p-6 mb-8">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Add Your Peridot to the Showcase</h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Upload high-quality images of your Ceylon Peridots to showcase them in our professional gallery. 
                Share your vibrant green gemstones with fellow collectors and enthusiasts.
              </p>
              
              <div className="flex justify-center">
                <ObjectUploader
                  maxNumberOfFiles={1}
                  maxFileSize={10485760} // 10MB
                  onGetUploadParameters={handleGetUploadParameters}
                  onComplete={handleUploadComplete}
                  buttonClassName="bg-lime-600 hover:bg-lime-700 text-white font-medium px-6 py-3 rounded-lg transition-all duration-200 hover:shadow-md flex items-center gap-2"
                >
                  <Upload size={20} />
                  Upload Peridot Image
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
                      alt={`Uploaded peridot ${index + 1}`}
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