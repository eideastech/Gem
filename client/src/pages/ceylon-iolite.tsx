import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown, Upload } from "lucide-react";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ObjectUploader } from "@/components/ObjectUploader";
import type { UploadResult } from "@uppy/core";
import { useToast } from "@/hooks/use-toast";

// Iolite hero image (using existing iolite image as hero)
import ioliteHeroImage from "@assets/ChatGPT Image Aug 25, 2025, 11_09_32 AM_1756100451429.png";

// Iolite by Cut images (using existing iolite image as placeholder until specific images are uploaded)
import ioliteOvalImage from "@assets/ChatGPT Image Aug 25, 2025, 11_09_32 AM_1756100451429.png";
import ioliteCushionImage from "@assets/ChatGPT Image Aug 25, 2025, 11_09_32 AM_1756100451429.png";
import iolitePearImage from "@assets/ChatGPT Image Aug 25, 2025, 11_09_32 AM_1756100451429.png";
import ioliteRoundImage from "@assets/ChatGPT Image Aug 25, 2025, 11_09_32 AM_1756100451429.png";
import ioliteEmeraldImage from "@assets/ChatGPT Image Aug 25, 2025, 11_09_32 AM_1756100451429.png";

// Featured Iolite Gallery Images (using existing iolite image as placeholder until specific images are uploaded)
import violetIoliteImage from "@assets/ChatGPT Image Aug 25, 2025, 11_09_32 AM_1756100451429.png";
import blueIoliteImage from "@assets/ChatGPT Image Aug 25, 2025, 11_09_32 AM_1756100451429.png";
import indigoIoliteImage from "@assets/ChatGPT Image Aug 25, 2025, 11_09_32 AM_1756100451429.png";
import purpleIoliteImage from "@assets/ChatGPT Image Aug 25, 2025, 11_09_32 AM_1756100451429.png";
import deepBlueIoliteImage from "@assets/ChatGPT Image Aug 25, 2025, 11_09_32 AM_1756100451429.png";

// Sample Ceylon Iolite variants
const ceylonIolites = [
  { id: 1, name: "Ceylon Iolite - 2.45 cts", carat: "2.45", image: ioliteHeroImage, price: "$1,245.60" },
  { id: 2, name: "Ceylon Iolite - 3.78 cts", carat: "3.78", image: ioliteHeroImage, price: "$2,189.40" },
  { id: 3, name: "Ceylon Iolite - 1.92 cts", carat: "1.92", image: ioliteHeroImage, price: "$1,087.20" },
  { id: 4, name: "Ceylon Iolite - 4.15 cts", carat: "4.15", image: ioliteHeroImage, price: "$2,456.75" },
  { id: 5, name: "Ceylon Iolite - 2.73 cts", carat: "2.73", image: ioliteHeroImage, price: "Ask for Price" },
  { id: 6, name: "Ceylon Iolite - 5.22 cts", carat: "5.22", image: ioliteHeroImage, price: "Ask for Price" },
  { id: 7, name: "Ceylon Iolite - 1.68 cts", carat: "1.68", image: ioliteHeroImage, price: "$978.45" },
  { id: 8, name: "Ceylon Iolite - 3.34 cts", carat: "3.34", image: ioliteHeroImage, price: "Ask for Price" },
];

export default function CeylonIolite() {
  const { t } = useTranslation();
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const { toast } = useToast();

  // SEO Meta tags
  useEffect(() => {
    document.title = "Ceylon Iolite | Natural Sri Lankan Iolite Gems";
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Explore authentic Sri Lankan Iolite with violet-blue brilliance and exceptional clarity—curated cuts, verified origin.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Explore authentic Sri Lankan Iolite with violet-blue brilliance and exceptional clarity—curated cuts, verified origin.';
      document.head.appendChild(meta);
    }

    // Update Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', 'Ceylon Iolite | Natural Sri Lankan Iolite Gems');
    }

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute('content', 'Explore authentic Sri Lankan Iolite with violet-blue brilliance and exceptional clarity—curated cuts, verified origin.');
    }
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
            <Link href="/" className="hover:text-indigo-600 transition-colors">Home</Link>
            <span className="text-gray-400">›</span>
            <span className="hover:text-indigo-600 transition-colors cursor-pointer">Ceylon Gemstones</span>
            <span className="text-gray-400">›</span>
            <span className="text-gray-900 font-medium">Ceylon Iolite</span>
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
                src={ioliteHeroImage} 
                alt="Ceylon Iolite"
                style={{ width: '100%', maxWidth: '500px', borderRadius: '10px', marginBottom: '20px' }}
              />
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  The island nation of Sri Lanka, historically known as Ceylon, produces some of the world's finest iolite specimens with exceptional pleochroic properties. This fascinating gemstone displays different colors when viewed from different angles, showcasing violet-blue, light yellow, and colorless hues in a single stone.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Iolite possesses a unique crystal structure that creates remarkable pleochroism and brilliant clarity. Unlike iolites from other regions, Ceylon stones exhibit superior transparency and intense color differentiation, making them highly prized by collectors who appreciate exceptional optical phenomena.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The mining process in Sri Lanka follows sustainable practices passed down through generations. Local miners carefully extract these precious gems from metamorphic rock formations, ensuring minimal environmental impact while preserving the natural ecosystem of the gem-bearing regions.
                </p>
              </div>
            </div>

            {/* Right Column: Title and Description */}
            <div className="lg:w-1/2">
              <h2 className="sosna-education-title text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
                Ceylon Iolite – Natural
              </h2>
              <h4 className="sosna-education-subtitle text-lg md:text-xl font-semibold text-gray-700 mb-6">
                Premium quality natural Ceylon Iolite with violet-blue pleochroism from Sri Lanka
              </h4>
              <div className="sosna-education-content space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Each Ceylon Iolite undergoes meticulous evaluation by certified gemologists who assess color intensity, pleochroic strength, clarity, cut precision, and carat weight. Only stones meeting the highest standards receive certification, ensuring authenticity and exceptional quality for discerning collectors.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The cutting and polishing of Ceylon iolites requires exceptional skill and precision. Master craftsmen in Sri Lanka employ specialized techniques to properly orient each stone's optical axis, maximizing the desirable violet-blue color while minimizing less attractive pleochroic directions.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  European markets particularly value Ceylon Iolite for its unique optical properties and excellent value proposition. Often called "water sapphire" for its blue coloration, iolite offers distinctive visual characteristics and represents an excellent investment opportunity with strong collector appeal.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The natural formation process of Ceylon iolites occurs in high-grade metamorphic rocks deep within the Earth's crust, creating their distinctive pleochroic properties through specific aluminum, magnesium, and iron silicate compositions. This geological heritage makes each stone truly unique in its optical behavior.
                </p>
              </div>
            </div>
          </div>

        </div>


        {/* Iolite Types Section */}
        <div className="py-0 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-0 pt-2">
              <h2 className="sosna-education-heading text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Iolite by Cut
              </h2>
            </div>
            
            {/* Single Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={ioliteOvalImage}
                  alt="Ceylon Iolite Oval Cut"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Oval Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src={ioliteCushionImage}
                  alt="Ceylon Iolite Cushion Cut"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Cushion Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src={iolitePearImage}
                  alt="Ceylon Iolite Pear Cut"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Pear Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src={ioliteRoundImage}
                  alt="Ceylon Iolite Round Cut"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Round Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src={ioliteEmeraldImage}
                  alt="Ceylon Iolite Emerald Cut"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Emerald Cut</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Featured Iolite Gallery Section */}
        <div className="py-12 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Featured Ceylon Iolites
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Discover our exquisite collection of premium Ceylon Iolites, each showcasing remarkable pleochroism and violet-blue brilliance
              </p>
            </div>
            
            {/* Simple Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={violetIoliteImage}
                  alt="Violet Iolite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Violet Iolite</h4>
              </div>

              <div className="text-center">
                <img 
                  src={blueIoliteImage}
                  alt="Blue Iolite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Blue Iolite</h4>
              </div>

              <div className="text-center">
                <img 
                  src={indigoIoliteImage}
                  alt="Indigo Iolite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Indigo Iolite</h4>
              </div>

              <div className="text-center">
                <img 
                  src={purpleIoliteImage}
                  alt="Purple Iolite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Purple Iolite</h4>
              </div>

              <div className="text-center">
                <img 
                  src={deepBlueIoliteImage}
                  alt="Deep Blue Iolite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Deep Blue Iolite</h4>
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
                  className="appearance-none bg-white border border-gray-300 rounded-md px-3 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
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
                className={`p-2 ${viewMode === "list" ? "bg-indigo-500 text-white" : "text-gray-600 hover:text-gray-900"}`}
                data-testid="view-list"
              >
                <List className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 ${viewMode === "grid" ? "bg-indigo-500 text-white" : "text-gray-600 hover:text-gray-900"}`}
                data-testid="view-grid"
              >
                <Grid className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Filter Panel (Collapsible) */}
        {showFilters && (
          <div className="py-6 bg-indigo-50 rounded-lg my-4 p-4">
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
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Loop Clean</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Eye Clean</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Minor Inclusions</label>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Treatment</h4>
                <div className="space-y-1 text-sm">
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Untreated</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Heat Enhanced</label>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Product Grid - Modern Gem Tiles */}
        <div className="py-6">
          <div className={`grid ${viewMode === "grid" ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5" : "grid-cols-1"} gap-4`}>
            {ceylonIolites.map((iolite) => (
              <div 
                key={iolite.id} 
                className={`gem-tile ${viewMode === "list" ? "flex" : ""}`}
                data-testid={`gem-card-${iolite.id}`}
              >
                {viewMode === "grid" ? (
                  // Grid View - Large Image Display Layout
                  <>
                    {/* Large Image Section */}
                    <div className="gem-tile-image-container">
                      <img 
                        src={iolite.image} 
                        alt={iolite.name}
                        className="gem-tile-image"
                      />
                    </div>
                    
                    {/* Typography Below Image */}
                    <div className="p-2">
                      {/* Gem Title */}
                      <h3 className="font-semibold text-gray-900 text-sm mb-2 leading-tight">
                        Ceylon Iolite - {iolite.carat} cts
                      </h3>
                      
                      {/* Price */}
                      <div className="mb-2">
                        <span className="text-lg font-bold text-gray-900">
                          ${(Math.random() * 3000 + 800).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                        </span>
                      </div>
                      
                      {/* Size & Origin */}
                      <div className="space-y-1 mb-3 text-xs text-gray-600">
                        <div>10.20 x 8.50 x 4.80 mm</div>
                        <div>{t('common.untreated')} Ceylon</div>
                      </div>
                      
                      {/* Button Bar */}
                      <div className="space-y-2">
                        <button 
                          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-3 rounded transition-all duration-200 hover:shadow-md text-xs"
                          data-testid={`buy-now-${iolite.id}`}
                        >
                          {t('common.buyNow')}
                        </button>
                        <button 
                          className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-3 rounded transition-all duration-200 hover:shadow-sm text-xs border border-gray-300"
                          data-testid={`add-cart-${iolite.id}`}
                        >
                          {t('common.addToCart')}
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  // List View - Horizontal Layout
                  <div className="flex gap-4">
                    <div className="w-24 h-24 flex-shrink-0">
                      <img 
                        src={iolite.image} 
                        alt={iolite.name}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>
                    <div className="flex-grow">
                      <h3 className="font-semibold text-gray-900 text-lg mb-1">
                        Ceylon Iolite - {iolite.carat} cts
                      </h3>
                      <div className="text-gray-600 text-sm mb-2">
                        10.20 x 8.50 x 4.80 mm • {t('common.untreated')} Ceylon
                      </div>
                      <div className="text-xl font-bold text-gray-900 mb-3">
                        ${(Math.random() * 3000 + 800).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                      </div>
                      <div className="flex gap-2">
                        <button 
                          className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded transition-colors text-sm"
                          data-testid={`buy-now-${iolite.id}`}
                        >
                          {t('common.buyNow')}
                        </button>
                        <button 
                          className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded transition-colors text-sm border border-gray-300"
                          data-testid={`add-cart-${iolite.id}`}
                        >
                          {t('common.addToCart')}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Image Upload Section */}
        <div className="border-t border-gray-100 py-8">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Upload Your Ceylon Iolite Images</h3>
            <p className="text-gray-600 mb-6">Share your Ceylon Iolite collection with our community</p>
            <div className="bg-indigo-50 p-6 rounded-lg border border-indigo-200">
              <ObjectUploader
                onGetUploadParameters={handleGetUploadParameters}
                onComplete={handleUploadComplete}
                maxFileSize={10 * 1024 * 1024} // 10MB
                maxNumberOfFiles={5}
                buttonClassName="bg-indigo-600 hover:bg-indigo-700 text-white"
              >
                <Upload className="h-4 w-4 mr-2" />
                Upload Ceylon Iolite Images
              </ObjectUploader>
              <p className="text-sm text-gray-600 mt-2">Upload up to 5 images (max 10MB each). Accepted formats: JPG, PNG, WebP</p>
            </div>
            
            {/* Display uploaded images */}
            {uploadedImages.length > 0 && (
              <div className="mt-8">
                <h4 className="text-md font-semibold text-gray-900 mb-4">Recently Uploaded Images</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  {uploadedImages.map((imagePath, index) => (
                    <div key={index} className="aspect-square">
                      <img 
                        src={imagePath} 
                        alt={`Uploaded iolite ${index + 1}`}
                        className="w-full h-full object-cover rounded-lg shadow-sm"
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