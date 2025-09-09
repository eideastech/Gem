import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown, Upload } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ObjectUploader } from "@/components/ObjectUploader";
import type { UploadResult } from "@uppy/core";
import { useToast } from "@/hooks/use-toast";
import garnetHeroImage from "@assets/ceylon_garnet_menu_1755998665738.webp";

// Placeholder garnet images - using the same image for consistency until specific garnet images are provided
import almandineGarnetImage from "@assets/ChatGPT Image Sep 9, 2025, 01_22_24 PM_1757404416225.webp";
import spessartiteGarnetImage from "@assets/ChatGPT Image Sep 9, 2025, 01_30_31 PM_1757404878577.webp";
import pyrapeGarnetImage from "@assets/ChatGPT Image Sep 9, 2025, 01_35_18 PM_1757405165094.webp";
import grossularGarnetImage from "@assets/ChatGPT Image Sep 9, 2025, 01_38_01 PM_1757405460426.webp";
import rhodoliteGarnetImage from "@assets/ChatGPT Image Sep 9, 2025, 05_25_22 PM_1757419002388.webp";
import hessoniteGarnetImage from "@assets/ChatGPT Image Sep 9, 2025, 05_33_36 PM_1757419445936.webp";

// Featured Garnet Gallery Images (using same for now until specific images are provided)
import premiumAlmandineImage from "@assets/ChatGPT Image Sep 9, 2025, 05_36_05 PM_1757419622260.webp";
import classicSpessartiteImage from "@assets/ChatGPT Image Sep 9, 2025, 05_37_47 PM_1757419758237.webp";
import rareRhodoliteImage from "@assets/ChatGPT Image Sep 9, 2025, 05_43_46 PM_1757420050103.webp";
import exceptionalPyropeImage from "@assets/ChatGPT Image Sep 9, 2025, 05_46_56 PM_1757420242605.webp";
import vintageHessoniteImage from "@assets/ChatGPT Image Sep 9, 2025, 05_51_17 PM_1757420519334.webp";

// Sample Ceylon Garnet variants
const ceylonGarnets = [
  { id: 1, name: "Ceylon Almandine Garnet - 3.15 cts", carat: "3.15", image: premiumAlmandineImage, price: "$2,485.67" },
  { id: 2, name: "Ceylon Spessartite Garnet - 2.89 cts", carat: "2.89", image: classicSpessartiteImage, price: "$4,725.88" },
  { id: 3, name: "Ceylon Rhodolite Garnet - 4.12 cts", carat: "4.12", image: rareRhodoliteImage, price: "$3,156.34" },
  { id: 4, name: "Ceylon Pyrope Garnet - 1.95 cts", carat: "1.95", image: exceptionalPyropeImage, price: "$2,875.45" },
  { id: 5, name: "Ceylon Hessonite Garnet - 5.23 cts", carat: "5.23", image: vintageHessoniteImage, price: "Ask for Price" },
  { id: 6, name: "Ceylon Almandine Garnet - 2.67 cts", carat: "2.67", image: premiumAlmandineImage, price: "Ask for Price" },
  { id: 7, name: "Ceylon Spessartite Garnet - 3.78 cts", carat: "3.78", image: classicSpessartiteImage, price: "$6,284.92" },
  { id: 8, name: "Ceylon Rhodolite Garnet - 2.34 cts", carat: "2.34", image: rareRhodoliteImage, price: "Ask for Price" },
];

export default function CeylonGarnet() {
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
            <Link href="/" className="hover:text-rose-600 transition-colors">Home</Link>
            <span className="text-gray-400">›</span>
            <span className="hover:text-rose-600 transition-colors cursor-pointer">Ceylon Gemstones</span>
            <span className="text-gray-400">›</span>
            <span className="text-gray-900 font-medium">Ceylon Garnet</span>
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
                src={garnetHeroImage} 
                alt="Ceylon Garnet"
                style={{ width: '100%', maxWidth: '500px', borderRadius: '10px', marginBottom: '20px' }}
              />
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  The island nation of Sri Lanka, historically known as Ceylon, has been a renowned source of exceptional garnets for over centuries. This tropical paradise sits atop remarkable geological formations that yield garnets of extraordinary beauty and diverse color variations.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Garnets possess unique crystalline structures that create their distinctive brilliance and exceptional fire. Unlike garnets from other regions, Ceylon stones exhibit remarkable clarity and an impressive ability to reflect light, making them highly coveted by collectors and jewelry enthusiasts worldwide.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The mining process in Sri Lanka follows traditional techniques passed down through generations, combined with modern sustainable practices. Local miners carefully extract these precious gems from metamorphic deposits, ensuring minimal environmental impact while preserving the natural ecosystem.
                </p>
              </div>
            </div>

            {/* Right Column: Title and Description */}
            <div className="lg:w-1/2">
              <h2 className="sosna-education-title text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
                Ceylon Garnet – Natural
              </h2>
              <h4 className="sosna-education-subtitle text-lg md:text-xl font-semibold text-gray-700 mb-6">
                Premium quality natural Ceylon Garnet from Sri Lanka
              </h4>
              <div className="sosna-education-content space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Each Ceylon Garnet undergoes meticulous evaluation by certified gemologists who assess color saturation, clarity, cut precision, and carat weight. Only stones meeting the highest standards receive certification, ensuring authenticity and investment-grade quality for discerning collectors.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The cutting and polishing of Ceylon garnets requires exceptional skill and precision. Master craftsmen in Sri Lanka employ traditional techniques refined over centuries, carefully orienting each stone to maximize its natural beauty and optical properties, creating gems that exhibit superior brilliance and fire.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  European markets particularly value Ceylon Garnets for their exceptional quality and affordability. These gems have adorned collections and prestigious jewelry houses across the continent, representing not only exceptional beauty but also excellent value for both collectors and investors.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The natural formation process of Ceylon garnets occurs within metamorphic rocks under specific pressure and temperature conditions, creating their distinctive coloration through various mineral compositions. This geological heritage makes each stone truly unique, with no two garnets sharing identical characteristics.
                </p>
              </div>
            </div>
          </div>

        </div>


        {/* Garnet Types Section */}
        <div className="py-0 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-0 pt-2">
              <h2 className="sosna-education-heading text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Garnet by Type
              </h2>
            </div>
            
            {/* Single Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={almandineGarnetImage}
                  alt="Almandine Garnet"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Almandine Garnet</h4>
              </div>

              <div className="text-center">
                <img 
                  src={spessartiteGarnetImage}
                  alt="Spessartite Garnet"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Spessartite Garnet</h4>
              </div>

              <div className="text-center">
                <img 
                  src={pyrapeGarnetImage}
                  alt="Pyrope Garnet"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Pyrope Garnet</h4>
              </div>

              <div className="text-center">
                <img 
                  src={grossularGarnetImage}
                  alt="Grossular Garnet"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Grossular Garnet</h4>
              </div>

              <div className="text-center">
                <img 
                  src={rhodoliteGarnetImage}
                  alt="Rhodolite Garnet"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Rhodolite Garnet</h4>
              </div>

              <div className="text-center">
                <img 
                  src={hessoniteGarnetImage}
                  alt="Hessonite Garnet"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Hessonite Garnet</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Featured Garnet Gallery Section */}
        <div className="py-12 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Featured Ceylon Garnets
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Discover our exquisite collection of premium Ceylon Garnets, each showcasing unique characteristics and exceptional beauty
              </p>
            </div>
            
            {/* Simple Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={premiumAlmandineImage}
                  alt="Premium Almandine"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Premium Almandine</h4>
              </div>

              <div className="text-center">
                <img 
                  src={classicSpessartiteImage}
                  alt="Classic Spessartite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Classic Spessartite</h4>
              </div>

              <div className="text-center">
                <img 
                  src={rareRhodoliteImage}
                  alt="Rare Rhodolite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Rare Rhodolite</h4>
              </div>

              <div className="text-center">
                <img 
                  src={exceptionalPyropeImage}
                  alt="Exceptional Pyrope"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Exceptional Pyrope</h4>
              </div>

              <div className="text-center">
                <img 
                  src={vintageHessoniteImage}
                  alt="Vintage Hessonite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Vintage Hessonite</h4>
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
                  className="appearance-none bg-white border border-gray-300 rounded-md px-3 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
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
                className={`p-2 ${viewMode === "list" ? "bg-rose-500 text-white" : "text-gray-600 hover:text-gray-900"}`}
                data-testid="view-list"
              >
                <List className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 ${viewMode === "grid" ? "bg-rose-500 text-white" : "text-gray-600 hover:text-gray-900"}`}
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
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Moderate Inclusions</label>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Type</h4>
                <div className="space-y-1 text-sm">
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Almandine</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Spessartite</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Rhodolite</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Pyrope</label>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Product Grid - Modern Gem Tiles */}
        <div className="py-6">
          <div className={`grid ${viewMode === "grid" ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5" : "grid-cols-1"} gap-4`}>
            {ceylonGarnets.map((garnet) => (
              <div 
                key={garnet.id} 
                className={`gem-tile ${viewMode === "list" ? "flex" : ""}`}
                data-testid={`gem-card-${garnet.id}`}
              >
                {viewMode === "grid" ? (
                  // Grid View - Large Image Display Layout
                  <>
                    {/* Large Image Section */}
                    <div className="gem-tile-image-container">
                      <img 
                        src={garnet.image} 
                        alt={garnet.name}
                        className="gem-tile-image"
                      />
                    </div>
                    
                    {/* Typography Below Image */}
                    <div className="p-2">
                      {/* Gem Title */}
                      <h3 className="font-semibold text-gray-900 text-sm mb-2 leading-tight">
                        Ceylon Garnet - {garnet.carat} cts
                      </h3>
                      
                      {/* Price */}
                      <div className="mb-2">
                        <span className="text-lg font-bold text-gray-900">
                          ${(Math.random() * 8000 + 2000).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                        </span>
                      </div>
                      
                      {/* Size & Origin */}
                      <div className="space-y-1 mb-3 text-xs text-gray-600">
                        <div>9.20 x 7.10 x 4.80 mm</div>
                        <div>{t('common.natural')} Ceylon</div>
                      </div>
                      
                      {/* Button Bar */}
                      <div className="space-y-2">
                        <button 
                          className="w-full bg-rose-600 hover:bg-rose-700 text-white font-medium py-2 px-3 rounded transition-all duration-200 hover:shadow-md text-xs"
                          data-testid={`buy-now-${garnet.id}`}
                        >
                          {t('common.buyNow')}
                        </button>
                        <button 
                          className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-3 rounded transition-all duration-200 hover:shadow-sm text-xs border border-gray-300"
                          data-testid={`add-cart-${garnet.id}`}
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
                        src={garnet.image} 
                        alt={garnet.name}
                        className="gem-tile-image-list"
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900 text-base mb-2">
                          Ceylon Garnet - {garnet.carat} cts
                        </h3>
                        <div className="mb-2">
                          <span className="text-xl font-bold text-gray-900">
                            ${(Math.random() * 8000 + 2000).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                          </span>
                        </div>
                        <div className="space-y-1 mb-3 text-sm text-gray-600">
                          <div>9.20 x 7.10 x 4.80 mm</div>
                          <div>{t('common.natural')} Ceylon</div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          className="flex-1 bg-rose-600 hover:bg-rose-700 text-white font-medium py-2 px-4 rounded transition-all duration-200 hover:shadow-md text-sm"
                          data-testid={`buy-now-${garnet.id}`}
                        >
                          {t('common.buyNow')}
                        </button>
                        <button 
                          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded transition-all duration-200 hover:shadow-sm text-sm border border-gray-300"
                          data-testid={`add-cart-${garnet.id}`}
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
          <div className="bg-gradient-to-r from-rose-50 to-rose-100 rounded-lg p-6 mb-8">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Add Your Garnet to the Showcase</h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Upload high-quality images of your Ceylon Garnets to showcase them in our professional gallery. 
                Share your precious gemstones with fellow collectors and enthusiasts.
              </p>
              
              <div className="flex justify-center">
                <ObjectUploader
                  maxNumberOfFiles={1}
                  maxFileSize={10485760} // 10MB
                  onGetUploadParameters={handleGetUploadParameters}
                  onComplete={handleUploadComplete}
                  buttonClassName="bg-rose-600 hover:bg-rose-700 text-white font-medium px-6 py-3 rounded-lg transition-all duration-200 hover:shadow-md flex items-center gap-2"
                >
                  <Upload size={20} />
                  Upload Garnet Image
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
                      alt={`Uploaded garnet ${index + 1}`}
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