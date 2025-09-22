import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown, Upload } from "lucide-react";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ObjectUploader } from "@/components/ObjectUploader";
import type { UploadResult } from "@uppy/core";
import { useToast } from "@/hooks/use-toast";

// Diopside images - using existing diopside image for hero and placeholders for others
import ceylonDiopsideImage from "@assets/ChatGPT Image Aug 25, 2025, 11_45_55 AM_1756102588132.png";

// Sample Ceylon Diopside variants
const ceylonDiopsides = [
  { id: 1, name: "Ceylon Diopside - 2.35 cts", carat: "2.35", image: ceylonDiopsideImage, price: "$2,850.75", quality: "Premium Grade" },
  { id: 2, name: "Ceylon Diopside - 3.68 cts", carat: "3.68", image: ceylonDiopsideImage, price: "$4,280.90", quality: "Investment Grade" },
  { id: 3, name: "Ceylon Diopside - 1.94 cts", carat: "1.94", image: ceylonDiopsideImage, price: "$3,125.50", quality: "Collector Grade" },
  { id: 4, name: "Ceylon Diopside - 4.85 cts", carat: "4.85", image: ceylonDiopsideImage, price: "$5,950.25", quality: "Museum Quality" },
  { id: 5, name: "Ceylon Diopside - 2.76 cts", carat: "2.76", image: ceylonDiopsideImage, price: "$3,690.40", quality: "Premium Grade" },
  { id: 6, name: "Ceylon Diopside - 5.43 cts", carat: "5.43", image: ceylonDiopsideImage, price: "$6,850.60", quality: "Investment Grade" },
  { id: 7, name: "Ceylon Diopside - 1.68 cts", carat: "1.68", image: ceylonDiopsideImage, price: "$2,420.85", quality: "Collector Grade" },
  { id: 8, name: "Ceylon Diopside - 6.27 cts", carat: "6.27", image: ceylonDiopsideImage, price: "$7,875.90", quality: "Museum Quality" },
];

export default function CeylonDiopside() {
  const { t } = useTranslation();
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const { toast } = useToast();

  // SEO meta tags
  useEffect(() => {
    document.title = "Ceylon Diopside | Natural Sri Lankan Diopside Gems";
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]') as HTMLMetaElement;
    if (metaDescription) {
      metaDescription.content = "Discover authentic Sri Lankan Diopside, with deep green hues and exceptional brilliance. Rare and elegant gemstone cuts.";
    }

    // Update Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]') as HTMLMetaElement;
    if (ogTitle) {
      ogTitle.content = "Ceylon Diopside | Natural Sri Lankan Diopside Gems";
    }

    const ogDescription = document.querySelector('meta[property="og:description"]') as HTMLMetaElement;
    if (ogDescription) {
      ogDescription.content = "Discover authentic Sri Lankan Diopside, with deep green hues and exceptional brilliance. Rare and elegant gemstone cuts.";
    }

    const ogImage = document.querySelector('meta[property="og:image"]') as HTMLMetaElement;
    if (ogImage) {
      ogImage.content = "/images/gems/diopside/diopside-hero.jpg";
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
      <div className="bg-green-50 border-b border-green-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center space-x-2 text-sm text-green-900">
            <Link href="/" className="text-green-900 hover:text-green-600 transition-colors">Home</Link>
            <span className="text-green-400">›</span>
            <span className="text-green-900 hover:text-green-600 transition-colors cursor-pointer">Ceylon Gemstones</span>
            <span className="text-green-400">›</span>
            <span className="text-green-900 font-medium">Ceylon Diopside</span>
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
                src={ceylonDiopsideImage} 
                alt="Ceylon Diopside"
                style={{ width: '100%', maxWidth: '500px', borderRadius: '10px', marginBottom: '20px' }}
                data-testid="diopside-hero-image"
              />
              <div className="space-y-4">
                <p className="text-green-700 leading-relaxed text-justify">
                  Ceylon Diopside showcases vibrant emerald-green colors that rival the finest precious gems, displaying exceptional clarity and brilliance that make this calcium magnesium silicate mineral a true treasure among collectors. The stone's intense green saturation combined with excellent transparency creates gems of remarkable beauty.
                </p>
                <p className="text-green-700 leading-relaxed text-justify">
                  Sri Lanka produces some of the world's finest diopside specimens, particularly the chrome-rich variety that displays intense emerald-green coloration. The island's metamorphic rock formations provide ideal conditions for diopside crystallization with superior optical properties and minimal inclusions.
                </p>
                <p className="text-green-700 leading-relaxed text-justify">
                  Traditional mining operations throughout Sri Lanka carefully extract diopside from metamorphic formations using time-honored sustainable methods that respect both the geological environment and the cultural significance of this remarkable mineral for future generations.
                </p>
              </div>
            </div>

            {/* Right Column: Title and Description */}
            <div className="lg:w-1/2">
              <h2 className="sosna-education-title text-3xl md:text-4xl lg:text-5xl font-bold text-green-900 mb-3" data-testid="diopside-title">
                Ceylon Diopside – Natural
              </h2>
              <h4 className="sosna-education-subtitle text-lg md:text-xl font-semibold text-green-700 mb-6" data-testid="diopside-subtitle">
                Natural Sri Lankan Diopside gemstones, admired for their deep forest-green tones, brilliance, and exceptional transparency
              </h4>
              <div className="sosna-education-content space-y-4">
                <p className="text-green-700 leading-relaxed text-justify">
                  Each Ceylon Diopside undergoes meticulous evaluation by certified gemologists who assess color intensity, clarity, transparency levels, and carat weight. Only stones meeting the highest standards receive certification, ensuring authenticity and collector-grade quality for discerning enthusiasts seeking emerald-like beauty.
                </p>
                <p className="text-green-700 leading-relaxed text-justify">
                  The cutting and polishing of Ceylon diopside requires exceptional skill due to its perfect cleavage and moderate hardness properties. Master craftsmen carefully orient each stone to maximize the intense green color while maintaining structural integrity and optimal light reflection.
                </p>
                <p className="text-green-700 leading-relaxed text-justify">
                  European collectors particularly value Ceylon Diopside for its exceptional green color and excellent value compared to emerald. These specimens offer emerald-like beauty with superior clarity and brilliance, making them excellent choices for collectors seeking intense green gemstones.
                </p>
                <p className="text-green-700 leading-relaxed text-justify">
                  The remarkable geological story of Ceylon diopside spans millions of years of metamorphic processes unique to Sri Lanka's terrain, creating gems that showcase both intense forest-green beauty and exceptional transparency that rivals the world's finest green gemstones.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Diopside by Cut Section */}
        <div className="py-0 border-t border-green-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-0 pt-2">
              <h2 className="sosna-education-heading text-2xl md:text-3xl font-bold text-green-900 mb-2">
                Diopside by Cut
              </h2>
            </div>
            
            {/* Single Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src="/attached_assets/Radiant Green Diopside Gemstone_1758526706288.webp"
                  alt="Oval Cut Diopside"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-green-900">Oval Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 01_08_57 PM_1758527681786.webp"
                  alt="Cushion Cut Diopside"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-green-900">Cushion Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 01_16_45 PM_1758527664940.webp"
                  alt="Pear Cut Diopside"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-green-900">Pear Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 01_29_38 PM_1758528175452.webp"
                  alt="Round Cut Diopside"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-green-900">Round Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 01_33_32 PM_1758528365194.webp"
                  alt="Emerald Cut Diopside"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-green-900">Emerald Cut</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Featured Diopside Gallery Section */}
        <div className="py-12 bg-green-50 border-t border-green-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-green-900 mb-2">
                Featured Ceylon Diopsides
              </h2>
              <p className="text-green-600 max-w-2xl mx-auto">
                Discover our exclusive collection of premium Ceylon Diopsides, each showcasing exceptional forest-green brilliance and remarkable transparency
              </p>
            </div>
            
            {/* Simple Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 01_46_14 PM_1758529056076.webp"
                  alt="Forest Green Diopside"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-green-900">Forest Green</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 01_47_58 PM_1758529148254.webp"
                  alt="Chrome Diopside"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-green-900">Chrome Green</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 01_50_56 PM (1)_1758530177731.webp"
                  alt="Emerald Green Diopside"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-green-900">Emerald Green</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 02_33_27 PM_1758531862274.webp"
                  alt="Transparent Diopside"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-green-900">Transparent</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 02_52_18 PM_1758532964195.webp"
                  alt="Premium Diopside"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-green-900">Premium Green</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Filter & Sort Section */}
        <div className="py-8 border-t border-green-100 bg-green-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8">
              <div className="flex items-center space-x-4">
                <h2 className="text-2xl font-bold text-green-900">Ceylon Diopside Collection</h2>
                <span className="text-sm text-green-500">({ceylonDiopsides.length} items)</span>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="flex items-center px-4 py-2 border border-green-300 rounded-md text-sm font-medium text-green-700 bg-white hover:bg-green-100 focus:ring-2 focus:ring-green-500 focus:border-green-500"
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
                  className="border border-green-300 rounded-md px-3 py-2 text-sm font-medium text-green-700 bg-white hover:bg-green-100 focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  data-testid="sort-select"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="carat">Carat Weight</option>
                  <option value="quality">Quality Grade</option>
                </select>
                
                <div className="flex border border-green-300 rounded-md overflow-hidden">
                  <button 
                    onClick={() => setViewMode("grid")}
                    className={`p-2 ${viewMode === "grid" ? "bg-green-500 text-white" : "bg-white text-green-600 hover:bg-green-100"}`}
                    data-testid="view-grid"
                  >
                    <Grid className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={() => setViewMode("list")}
                    className={`p-2 ${viewMode === "list" ? "bg-green-500 text-white" : "bg-white text-green-600 hover:bg-green-100"}`}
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
                    <label className="block text-sm font-medium text-green-700 mb-2">Color Intensity</label>
                    <select className="w-full border border-green-300 rounded-md px-3 py-2 text-sm">
                      <option>All Colors</option>
                      <option>Forest Green</option>
                      <option>Chrome Green</option>
                      <option>Emerald Green</option>
                      <option>Premium Green</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-green-700 mb-2">Carat Weight</label>
                    <select className="w-full border border-green-300 rounded-md px-3 py-2 text-sm">
                      <option>All Sizes</option>
                      <option>Under 2.5 cts</option>
                      <option>2.5-4 cts</option>
                      <option>Over 4 cts</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-green-700 mb-2">Quality Grade</label>
                    <select className="w-full border border-green-300 rounded-md px-3 py-2 text-sm">
                      <option>All Grades</option>
                      <option>Museum Quality</option>
                      <option>Investment Grade</option>
                      <option>Premium Grade</option>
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
              {ceylonDiopsides.map((diopside) => (
                <div key={diopside.id} className={`bg-white border border-green-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 group ${
                  viewMode === "list" ? "flex" : ""
                }`} data-testid={`diopside-card-${diopside.id}`}>
                  <div className={`${viewMode === "list" ? "w-48 h-48" : "aspect-square"} overflow-hidden`}>
                    <img 
                      src={diopside.image} 
                      alt={diopside.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className={`p-4 ${viewMode === "list" ? "flex-1 flex flex-col justify-between" : ""}`}>
                    <div>
                      <h3 className="font-semibold text-green-900 mb-1 text-sm" data-testid={`diopside-name-${diopside.id}`}>
                        {diopside.name}
                      </h3>
                      <p className="text-xs text-green-600 mb-2">{diopside.quality}</p>
                      <div className="text-xs text-green-500 mb-3">
                        <span>Natural Ceylon • {diopside.carat} cts</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-green-900" data-testid={`diopside-price-${diopside.id}`}>
                        {diopside.price}
                      </span>
                      <div className="flex space-x-2">
                        <button className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-xs transition-colors" data-testid={`button-inquire-${diopside.id}`}>
                          Inquire Now
                        </button>
                        <button className="border border-green-600 text-green-600 hover:bg-green-50 px-3 py-1 rounded text-xs transition-colors" data-testid={`button-details-${diopside.id}`}>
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
        <div className="py-8 border-t border-green-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <div className="text-center mb-6">
                <Upload className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-green-900 mb-2">Upload Your Diopside Images</h3>
                <p className="text-green-600">
                  Share your Ceylon Diopside specimens with our community. Upload high-quality images to showcase the emerald-like brilliance and exceptional transparency of your diopside gems.
                </p>
              </div>
              
              <div className="max-w-md mx-auto">
                <ObjectUploader
                  onGetUploadParameters={handleGetUploadParameters}
                  onComplete={handleUploadComplete}
                  buttonClassName="bg-green-600 hover:bg-green-700 text-white"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Diopside Images
                </ObjectUploader>
              </div>
              
              {uploadedImages.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-lg font-medium text-green-900 mb-3">Recently Uploaded</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {uploadedImages.map((imagePath, index) => (
                      <div key={index} className="aspect-square bg-green-100 rounded-lg overflow-hidden">
                        <img 
                          src={imagePath} 
                          alt={`Uploaded diopside ${index + 1}`}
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