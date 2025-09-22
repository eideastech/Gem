import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown, Upload } from "lucide-react";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ObjectUploader } from "@/components/ObjectUploader";
import type { UploadResult } from "@uppy/core";
import { useToast } from "@/hooks/use-toast";

// Kornerupine images - using existing kornerupine image for hero and placeholders for others
import ceylonKornerupineImage from "@assets/ceylon_kornerupine_menu_resized_1756000267995.webp";

// Sample Ceylon Kornerupine variants
const ceylonKornerupines = [
  { id: 1, name: "Ceylon Green Kornerupine - 1.85 cts", carat: "1.85", image: "/attached_assets/ChatGPT Image Sep 22, 2025, 07_58_49 PM_1758551379003.webp", price: "$18,650.00", quality: "Museum Quality" },
  { id: 2, name: "Ceylon Yellowish-Green Kornerupine - 1.42 cts", carat: "1.42", image: ceylonKornerupineImage, price: "$22,890.50", quality: "Museum Quality" },
  { id: 3, name: "Ceylon Brown-Green Kornerupine - 2.15 cts", carat: "2.15", image: ceylonKornerupineImage, price: "$31,750.25", quality: "Investment Grade" },
  { id: 4, name: "Ceylon Pleochroic Kornerupine - 1.67 cts", carat: "1.67", image: ceylonKornerupineImage, price: "$25,480.75", quality: "Museum Quality" },
  { id: 5, name: "Ceylon Collector Kornerupine - 2.94 cts", carat: "2.94", image: ceylonKornerupineImage, price: "$45,125.90", quality: "Investment Grade" },
  { id: 6, name: "Ceylon Rare Kornerupine - 1.23 cts", carat: "1.23", image: ceylonKornerupineImage, price: "$19,680.40", quality: "Collector Grade" },
  { id: 7, name: "Ceylon Vivid Kornerupine - 1.78 cts", carat: "1.78", image: ceylonKornerupineImage, price: "$28,950.60", quality: "Museum Quality" },
  { id: 8, name: "Ceylon Exhibition Kornerupine - 3.21 cts", carat: "3.21", image: ceylonKornerupineImage, price: "$52,890.75", quality: "Investment Grade" },
];

export default function CeylonKornerupine() {
  const { t } = useTranslation();
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const { toast } = useToast();

  // SEO meta tags
  useEffect(() => {
    document.title = "Ceylon Kornerupine | Natural Sri Lankan Kornerupine Gems";
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]') as HTMLMetaElement;
    if (metaDescription) {
      metaDescription.content = "Discover authentic Sri Lankan Kornerupine gemstones, with vibrant hues and pleochroic brilliance. Rare, natural gems in curated cuts.";
    }

    // Update Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]') as HTMLMetaElement;
    if (ogTitle) {
      ogTitle.content = "Ceylon Kornerupine | Natural Sri Lankan Kornerupine Gems";
    }

    const ogDescription = document.querySelector('meta[property="og:description"]') as HTMLMetaElement;
    if (ogDescription) {
      ogDescription.content = "Discover authentic Sri Lankan Kornerupine gemstones, with vibrant hues and pleochroic brilliance.";
    }

    const ogImage = document.querySelector('meta[property="og:image"]') as HTMLMetaElement;
    if (ogImage) {
      ogImage.content = "/images/gems/kornerupine/kornerupine-hero.jpg";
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
          <nav className="flex items-center space-x-2 text-sm text-green-900">
            <Link href="/" className="text-green-900 hover:text-green-600 transition-colors">Home</Link>
            <span className="text-gray-400">›</span>
            <span className="text-green-900 hover:text-green-600 transition-colors cursor-pointer">Ceylon Gemstones</span>
            <span className="text-gray-400">›</span>
            <span className="text-green-900 font-medium">Ceylon Kornerupine</span>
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
                src={ceylonKornerupineImage} 
                alt="Ceylon Kornerupine"
                style={{ width: '100%', maxWidth: '500px', borderRadius: '10px', marginBottom: '20px' }}
                data-testid="kornerupine-hero-image"
              />
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Sri Lanka stands as one of the world's only sources for gem-quality kornerupine, making Ceylon specimens among the rarest and most coveted gemstones in existence. These extraordinary magnesium aluminum borosilicate minerals display remarkable pleochroic properties, shifting from vivid green to brown hues depending on viewing angle.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The formation of Ceylon Kornerupine requires extraordinary geological conditions involving boron-rich metamorphic environments that exist in only a few locations worldwide. Sri Lanka's unique geological history created the perfect conditions for these ultra-rare mineral formations over millions of years.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Traditional mining operations in Sri Lanka carefully extract kornerupine from metamorphic deposits using sustainable methods that preserve both the geological environment and the exceptional quality of these rare specimens for scientific study and collecting purposes.
                </p>
              </div>
            </div>

            {/* Right Column: Title and Description */}
            <div className="lg:w-1/2">
              <h2 className="sosna-education-title text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3" data-testid="kornerupine-title">
                Ceylon Kornerupine – Natural
              </h2>
              <h4 className="sosna-education-subtitle text-lg md:text-xl font-semibold text-gray-700 mb-6" data-testid="kornerupine-subtitle">
                Rare Sri Lankan Kornerupine gemstones, valued for their vivid green-to-brown hues and pleochroic brilliance
              </h4>
              <div className="sosna-education-content space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Each Ceylon Kornerupine undergoes meticulous examination by certified gemological institutes who verify authenticity, assess pleochroic properties, and document the specimen's unique characteristics. Only authenticated specimens with documented provenance receive certification for serious collectors.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The cutting and polishing of Ceylon kornerupine demands extraordinary skill due to the mineral's pleochroic nature and extreme rarity. Master lapidaries carefully orient each stone to showcase the most desirable color combination while preserving maximum carat weight from irreplaceable rough material.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  European collectors regard Ceylon Kornerupine as the ultimate expression of gemstone rarity, representing specimens so scarce that individual stones are often featured in major mineralogical museums and advanced private collections worldwide.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The remarkable pleochroism of Ceylon kornerupine creates a visual phenomenon where the gem displays completely different colors from different viewing angles, making each specimen a unique optical masterpiece that captivates gemologists and collectors alike.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Kornerupine by Cut Section */}
        <div className="py-0 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-0 pt-2">
              <h2 className="sosna-education-heading text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Kornerupine by Cut
              </h2>
            </div>
            
            {/* Single Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={ceylonKornerupineImage}
                  alt="Oval Cut Kornerupine"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Oval Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 07_58_49 PM_1758551379003.webp"
                  alt="Cushion Cut Kornerupine"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Cushion Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 08_02_42 PM_1758552089031.webp"
                  alt="Pear Cut Kornerupine"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Pear Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 08_17_28 PM_1758552923747.webp"
                  alt="Round Cut Kornerupine"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Round Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 08_21_23 PM_1758552714182.webp"
                  alt="Emerald Cut Kornerupine"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Emerald Cut</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Featured Kornerupine Gallery Section */}
        <div className="py-12 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Featured Ceylon Kornerupines
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Discover our ultra-rare collection of premium Ceylon Kornerupines, each showcasing extraordinary pleochroic brilliance
              </p>
            </div>
            
            {/* Simple Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src="/attached_assets/Cushion-Cut Green Gemstone Close-Up_1758554261928.webp"
                  alt="Green Kornerupine"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Green Kornerupine</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 09_00_34 PM_1758555082520.webp"
                  alt="Yellowish-Green Kornerupine"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Yellowish-Green</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 09_06_49 PM_1758555465672.webp"
                  alt="Brown-Green Kornerupine"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Brown-Green</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 09_18_26 PM_1758556155236.webp"
                  alt="Pleochroic Kornerupine"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Pleochroic</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 09_21_50 PM_1758556346701.webp"
                  alt="Vivid Kornerupine"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Vivid Kornerupine</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Filter & Sort Section */}
        <div className="py-8 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8">
              <div className="flex items-center space-x-4">
                <h2 className="text-2xl font-bold text-gray-900">Ceylon Kornerupine Collection</h2>
                <span className="text-sm text-gray-500">({ceylonKornerupines.length} items)</span>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:ring-2 focus:ring-green-500 focus:border-green-500"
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
                  className="border border-gray-300 rounded-md px-3 py-2 text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:ring-2 focus:ring-green-500 focus:border-green-500"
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
                    className={`p-2 ${viewMode === "grid" ? "bg-green-500 text-white" : "bg-white text-gray-600 hover:bg-gray-50"}`}
                    data-testid="view-grid"
                  >
                    <Grid className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={() => setViewMode("list")}
                    className={`p-2 ${viewMode === "list" ? "bg-green-500 text-white" : "bg-white text-gray-600 hover:bg-gray-50"}`}
                    data-testid="view-list"
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Collapsible Filter Panel */}
            {showFilters && (
              <div className="mb-8 p-6 bg-green-50 border border-green-200 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Color Variety</label>
                    <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
                      <option>All Colors</option>
                      <option>Green</option>
                      <option>Yellowish-Green</option>
                      <option>Brown-Green</option>
                      <option>Pleochroic</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Carat Weight</label>
                    <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
                      <option>All Sizes</option>
                      <option>Under 2 cts</option>
                      <option>2-3 cts</option>
                      <option>Over 3 cts</option>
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
              {ceylonKornerupines.map((kornerupine) => (
                <div key={kornerupine.id} className={`bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 group ${
                  viewMode === "list" ? "flex" : ""
                }`} data-testid={`kornerupine-card-${kornerupine.id}`}>
                  <div className={`${viewMode === "list" ? "w-48 h-48" : "aspect-square"} overflow-hidden`}>
                    <img 
                      src={kornerupine.image} 
                      alt={kornerupine.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className={`p-4 ${viewMode === "list" ? "flex-1 flex flex-col justify-between" : ""}`}>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1 text-sm" data-testid={`kornerupine-name-${kornerupine.id}`}>
                        {kornerupine.name}
                      </h3>
                      <p className="text-xs text-gray-600 mb-2">{kornerupine.quality}</p>
                      <div className="text-xs text-gray-500 mb-3">
                        <span>Natural Ceylon • {kornerupine.carat} cts</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-gray-900" data-testid={`kornerupine-price-${kornerupine.id}`}>
                        {kornerupine.price}
                      </span>
                      <div className="flex space-x-2">
                        <button className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-xs transition-colors" data-testid={`button-inquire-${kornerupine.id}`}>
                          Inquire Now
                        </button>
                        <button className="border border-green-600 text-green-600 hover:bg-green-50 px-3 py-1 rounded text-xs transition-colors" data-testid={`button-details-${kornerupine.id}`}>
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
            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <div className="text-center mb-6">
                <Upload className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Upload Your Kornerupine Images</h3>
                <p className="text-gray-600">
                  Share your rare Ceylon Kornerupine specimens with our community. Upload high-quality images to showcase the unique pleochroic properties and exceptional rarity of your gems.
                </p>
              </div>
              
              <div className="max-w-md mx-auto">
                <ObjectUploader
                  onGetUploadParameters={handleGetUploadParameters}
                  onComplete={handleUploadComplete}
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Kornerupine Images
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
                          alt={`Uploaded kornerupine ${index + 1}`}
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