import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown, Upload } from "lucide-react";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ObjectUploader } from "@/components/ObjectUploader";
import type { UploadResult } from "@uppy/core";
import { useToast } from "@/hooks/use-toast";

// Zircon images - using existing zircon image for hero and individual product images
import ceylonZirconImage from "@assets/ceylon_zircon_menu_1755999968402.webp";

// Sample Ceylon Zircon variants
const ceylonZircons = [
  { id: 1, name: "Ceylon Blue Zircon - 3.15 cts", carat: "3.15", image: "/images/gems/zircon/blue-zircon-3.15.webp", price: "$4,725.50", quality: "Investment Grade" },
  { id: 2, name: "Ceylon Colorless Zircon - 2.87 cts", carat: "2.87", image: "/images/gems/zircon/colorless-zircon-2.87.webp", price: "$3,892.15", quality: "Museum Quality" },
  { id: 3, name: "Ceylon Golden Zircon - 4.23 cts", carat: "4.23", image: "/images/gems/zircon/golden-zircon-4.23.webp", price: "$5,245.75", quality: "Collector Grade" },
  { id: 4, name: "Ceylon Blue Zircon - 1.98 cts", carat: "1.98", image: "/images/gems/zircon/blue-zircon-1.98.webp", price: "$2,156.30", quality: "Investment Grade" },
  { id: 5, name: "Ceylon Yellow Zircon - 3.45 cts", carat: "3.45", image: "/images/gems/zircon/yellow-zircon-3.45.webp", price: "$4,180.25", quality: "Museum Quality" },
  { id: 6, name: "Ceylon Colorless Zircon - 5.12 cts", carat: "5.12", image: "/images/gems/zircon/colorless-zircon-5.12.webp", price: "$6,890.40", quality: "Investment Grade" },
  { id: 7, name: "Ceylon Brown Zircon - 2.76 cts", carat: "2.76", image: "/images/gems/zircon/brown-zircon-2.76.webp", price: "$3,245.80", quality: "Collector Grade" },
  { id: 8, name: "Ceylon Blue Zircon - 4.87 cts", carat: "4.87", image: "/images/gems/zircon/blue-zircon-4.87.webp", price: "$7,125.90", quality: "Museum Quality" },
];

export default function CeylonZircon() {
  const { t } = useTranslation();
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const { toast } = useToast();

  // SEO meta tags
  useEffect(() => {
    document.title = "Ceylon Zircon | Natural Sri Lankan Zircon Gems";
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]') as HTMLMetaElement;
    if (metaDescription) {
      metaDescription.content = "Explore authentic Sri Lankan Zircon gemstones, with natural brilliance and a range of colors from clear to vibrant hues. Hand-selected, natural stones with trusted origin.";
    }

    // Update Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]') as HTMLMetaElement;
    if (ogTitle) {
      ogTitle.content = "Ceylon Zircon | Natural Sri Lankan Zircon Gems";
    }

    const ogDescription = document.querySelector('meta[property="og:description"]') as HTMLMetaElement;
    if (ogDescription) {
      ogDescription.content = "Explore authentic Sri Lankan Zircon gemstones, with natural brilliance and a range of colors from clear to vibrant hues.";
    }

    const ogImage = document.querySelector('meta[property="og:image"]') as HTMLMetaElement;
    if (ogImage) {
      ogImage.content = "/images/gems/zircon/zircon-hero.jpg";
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
            <Link href="/" className="text-cyan-900 hover:text-cyan-600 transition-colors">Home</Link>
            <span className="text-gray-400">›</span>
            <span className="text-cyan-900 hover:text-cyan-600 transition-colors cursor-pointer">Ceylon Gemstones</span>
            <span className="text-gray-400">›</span>
            <span className="text-cyan-900 font-medium">Ceylon Zircon</span>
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
                src={ceylonZirconImage} 
                alt="Ceylon Zircon"
                style={{ width: '100%', maxWidth: '500px', borderRadius: '10px', marginBottom: '20px' }}
                data-testid="zircon-hero-image"
              />
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  The island nation of Sri Lanka has been producing some of the world's finest zircon gemstones for centuries. These ancient crystals, formed billions of years ago, showcase exceptional brilliance and fire that rivals even diamond, combined with a fascinating geological heritage that makes each specimen truly unique.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Zircons possess an exceptionally high refractive index and strong dispersion, creating brilliant fire and scintillation that surpasses most other gemstones. The island's alluvial deposits yield zircons with remarkable clarity and color variety, from crystal-clear colorless stones to vibrant blues, yellows, and golden hues.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The mining process in Sri Lanka follows traditional methods refined over generations, with careful extraction from river gravels and ancient deposits. Local miners employ sustainable practices that preserve the natural environment while uncovering these geological treasures that have waited eons to be discovered.
                </p>
              </div>
            </div>

            {/* Right Column: Title and Description */}
            <div className="lg:w-1/2">
              <h2 className="sosna-education-title text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3" data-testid="zircon-title">
                Ceylon Zircon – Natural
              </h2>
              <h4 className="sosna-education-subtitle text-lg md:text-xl font-semibold text-gray-700 mb-6" data-testid="zircon-subtitle">
                Authentic Sri Lankan Zircon gemstones, admired for their brilliance, durability, and wide color spectrum
              </h4>
              <div className="sosna-education-content space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Each Ceylon Zircon undergoes rigorous evaluation by certified gemologists who assess color, clarity, cut precision, and carat weight. Only specimens meeting exceptional standards receive certification, ensuring authenticity and investment-grade quality for discerning collectors who appreciate zircon's unique properties.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The cutting and polishing of Ceylon zircon requires exceptional expertise due to its high refractive index and dispersion. Master craftsmen carefully orient each stone to maximize its natural brilliance and fire, creating gems that showcase zircon's remarkable optical performance and ancient beauty.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  European collectors increasingly recognize Ceylon Zircon as an exceptional value proposition, offering diamond-like brilliance at accessible prices. These gems provide maximum optical impact while representing sound investment opportunities with strong appreciation potential in the growing collector market.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The natural formation of Ceylon zircon spans billions of years, making these crystals among the oldest materials on Earth. Some specimens contain inclusions that provide insights into our planet's earliest geological processes, making each stone a window into deep time and Earth's ancient history.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Zircon by Cut Section */}
        <div className="py-0 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-0 pt-2">
              <h2 className="sosna-education-heading text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Zircon by Cut
              </h2>
            </div>
            
            {/* Single Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 09_44_30 PM (1)_1758557760410.webp"
                  alt="Oval Cut Zircon"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Oval Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 09_48_41 PM_1758557956366.webp"
                  alt="Cushion Cut Zircon"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Cushion Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/Zircon Image Sep 23, 2025, 10_23_43 AM_1758603299722.webp"
                  alt="Pear Cut Zircon"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Pear Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/Zircon_Roundcut Sep 23, 2025, 10_28_06 AM_1758603625257.webp"
                  alt="Round Cut Zircon"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Round Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/Zircon_EmralCut_Image Sep 23, 2025, 10_31_34 AM_1758603755499.webp"
                  alt="Emerald Cut Zircon"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Emerald Cut</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Featured Zircon Gallery Section */}
        <div className="py-12 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Featured Ceylon Zircons
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Discover our exquisite collection of premium Ceylon Zircons, each showcasing unique colors and exceptional brilliance
              </p>
            </div>
            
            {/* Simple Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src="/attached_assets/Blue Zircon_Image Sep 23, 2025, 10_37_17 AM_1758604108276.webp"
                  alt="Blue Zircon"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Blue Zircon</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/Zircon_colorless_Image Sep 23, 2025, 10_45_10 AM (1)_1758604637442.webp"
                  alt="Colorless Zircon"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Colorless Zircon</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 23, 2025, 10_48_24 AM_1758604835489.webp"
                  alt="Yellow Zircon"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Yellow Zircon</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/GoldenZircon_Image Sep 23, 2025, 10_59_53 AM_1758605479125.webp"
                  alt="Golden Zircon"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Golden Zircon</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/Brown Zircon_1758605533933.webp"
                  alt="Brown Zircon"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Brown Zircon</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Filter & Sort Section */}
        <div className="py-8 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8">
              <div className="flex items-center space-x-4">
                <h2 className="text-2xl font-bold text-gray-900">Ceylon Zircon Collection</h2>
                <span className="text-sm text-gray-500">({ceylonZircons.length} items)</span>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                    data-testid="filter-toggle"
                  >
                    <Filter className="h-4 w-4 mr-2" />
                    Filters
                    <ChevronDown className={`h-4 w-4 ml-2 transform transition-transform ${showFilters ? 'rotate-180' : ''}`} />
                  </button>
                </div>

                <select 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-gray-300 rounded-md px-3 py-2 text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                  data-testid="sort-select"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="carat">Carat Weight</option>
                  <option value="quality">Quality Grade</option>
                </select>
                
                <div className="flex border border-gray-300 rounded-md overflow-hidden">
                  <button 
                    onClick={() => setViewMode("grid")}
                    className={`p-2 ${viewMode === "grid" ? "bg-cyan-500 text-white" : "bg-white text-gray-600 hover:bg-gray-50"}`}
                    data-testid="view-grid"
                  >
                    <Grid className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={() => setViewMode("list")}
                    className={`p-2 ${viewMode === "list" ? "bg-cyan-500 text-white" : "bg-white text-gray-600 hover:bg-gray-50"}`}
                    data-testid="view-list"
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Collapsible Filter Panel */}
            {showFilters && (
              <div className="mb-8 p-6 bg-cyan-50 border border-cyan-200 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Color</label>
                    <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
                      <option>All Colors</option>
                      <option>Blue</option>
                      <option>Colorless</option>
                      <option>Yellow</option>
                      <option>Golden</option>
                      <option>Brown</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Carat Weight</label>
                    <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
                      <option>All Sizes</option>
                      <option>Under 2 cts</option>
                      <option>2-4 cts</option>
                      <option>Over 4 cts</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Quality Grade</label>
                    <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
                      <option>All Grades</option>
                      <option>Museum Quality</option>
                      <option>Investment Grade</option>
                      <option>Collector Grade</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Product Grid */}
            <div className={`grid gap-6 ${
              viewMode === "grid" 
                ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5" 
                : "grid-cols-1"
            }`}>
              {ceylonZircons.map((zircon) => (
                <div key={zircon.id} className={`bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 group ${
                  viewMode === "list" ? "flex" : ""
                }`} data-testid={`zircon-card-${zircon.id}`}>
                  <div className={`${viewMode === "list" ? "w-48 h-48" : "aspect-square"} overflow-hidden`}>
                    <img 
                      src={zircon.image} 
                      alt={zircon.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className={`p-4 ${viewMode === "list" ? "flex-1 flex flex-col justify-between" : ""}`}>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1 text-sm" data-testid={`zircon-name-${zircon.id}`}>
                        {zircon.name}
                      </h3>
                      <p className="text-xs text-gray-600 mb-2">{zircon.quality}</p>
                      <div className="text-xs text-gray-500 mb-3">
                        <span>Natural Ceylon • {zircon.carat} cts</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-gray-900" data-testid={`zircon-price-${zircon.id}`}>
                        {zircon.price}
                      </span>
                      <div className="flex space-x-2">
                        <button className="bg-cyan-600 hover:bg-cyan-700 text-white px-3 py-1 rounded text-xs transition-colors" data-testid={`button-inquire-${zircon.id}`}>
                          Inquire Now
                        </button>
                        <button className="border border-cyan-600 text-cyan-600 hover:bg-cyan-50 px-3 py-1 rounded text-xs transition-colors" data-testid={`button-details-${zircon.id}`}>
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Upload Section */}
        <div className="py-8 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-cyan-50 border border-cyan-200 rounded-lg p-6">
              <div className="text-center mb-6">
                <Upload className="h-12 w-12 text-cyan-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Upload Your Zircon Images</h3>
                <p className="text-gray-600">
                  Share your Ceylon Zircon specimens with our community. Upload high-quality images to showcase the brilliance and fire of your gems.
                </p>
              </div>
              
              <div className="max-w-md mx-auto">
                <ObjectUploader
                  onGetUploadParameters={handleGetUploadParameters}
                  onComplete={handleUploadComplete}
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Zircon Images
                </ObjectUploader>
              </div>
              
              {uploadedImages.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-lg font-medium text-gray-900 mb-3">Recently Uploaded</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {uploadedImages.map((imagePath, index) => (
                      <div key={index} className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                        <img 
                          src={imagePath} 
                          alt={`Uploaded zircon ${index + 1}`}
                          className="w-full h-full object-cover"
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
    </div>
  );
}