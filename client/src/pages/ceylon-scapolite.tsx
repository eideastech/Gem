import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown, Upload } from "lucide-react";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ObjectUploader } from "@/components/ObjectUploader";
import type { UploadResult } from "@uppy/core";
import { useToast } from "@/hooks/use-toast";

// Scapolite images - using existing scapolite image for hero and placeholders for others
import ceylonScapoliteImage from "@assets/ceylon_scapolite_menu_1756001363832.webp";

// Sample Ceylon Scapolite variants
const ceylonScapolites = [
  { id: 1, name: "Ceylon Golden Scapolite - 4.25 cts", carat: "4.25", image: ceylonScapoliteImage, price: "$3,575.80", quality: "Museum Quality" },
  { id: 2, name: "Ceylon Violet Scapolite - 3.15 cts", carat: "3.15", image: ceylonScapoliteImage, price: "$4,890.25", quality: "Investment Grade" },
  { id: 3, name: "Ceylon Honey Scapolite - 5.78 cts", carat: "5.78", image: ceylonScapoliteImage, price: "$2,945.60", quality: "Collector Grade" },
  { id: 4, name: "Ceylon Yellow Scapolite - 2.87 cts", carat: "2.87", image: ceylonScapoliteImage, price: "$3,125.40", quality: "Museum Quality" },
  { id: 5, name: "Ceylon Pink Scapolite - 6.42 cts", carat: "6.42", image: ceylonScapoliteImage, price: "$5,680.90", quality: "Investment Grade" },
  { id: 6, name: "Ceylon Colorless Scapolite - 4.95 cts", carat: "4.95", image: ceylonScapoliteImage, price: "$2,450.75", quality: "Collector Grade" },
  { id: 7, name: "Ceylon Golden Scapolite - 3.68 cts", carat: "3.68", image: ceylonScapoliteImage, price: "$4,280.30", quality: "Museum Quality" },
  { id: 8, name: "Ceylon Violet Scapolite - 7.21 cts", carat: "7.21", image: ceylonScapoliteImage, price: "$6,850.45", quality: "Investment Grade" },
];

export default function CeylonScapolite() {
  const { t } = useTranslation();
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const { toast } = useToast();

  // SEO meta tags
  useEffect(() => {
    document.title = "Ceylon Scapolite | Natural Sri Lankan Scapolite Gems";
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]') as HTMLMetaElement;
    if (metaDescription) {
      metaDescription.content = "Explore natural Sri Lankan Scapolite gemstones, known for their golden and violet tones, brilliance, and rarity. Hand-selected, natural stones with trusted origin.";
    }

    // Update Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]') as HTMLMetaElement;
    if (ogTitle) {
      ogTitle.content = "Ceylon Scapolite | Natural Sri Lankan Scapolite Gems";
    }

    const ogDescription = document.querySelector('meta[property="og:description"]') as HTMLMetaElement;
    if (ogDescription) {
      ogDescription.content = "Explore natural Sri Lankan Scapolite gemstones, known for their golden and violet tones, brilliance, and rarity.";
    }

    const ogImage = document.querySelector('meta[property="og:image"]') as HTMLMetaElement;
    if (ogImage) {
      ogImage.content = "/images/gems/scapolite/scapolite-hero.jpg";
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
            <Link href="/" className="text-amber-900 hover:text-amber-600 transition-colors">Home</Link>
            <span className="text-gray-400">›</span>
            <span className="text-amber-900 hover:text-amber-600 transition-colors cursor-pointer">Ceylon Gemstones</span>
            <span className="text-gray-400">›</span>
            <span className="text-amber-900 font-medium">Ceylon Scapolite</span>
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
                src={ceylonScapoliteImage} 
                alt="Ceylon Scapolite"
                style={{ width: '100%', maxWidth: '500px', borderRadius: '10px', marginBottom: '20px' }}
                data-testid="scapolite-hero-image"
              />
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  The island nation of Sri Lanka produces some of the world's most exceptional scapolite gemstones, prized for their remarkable color range and optical clarity. These rare tectosilicate minerals form in metamorphic environments, creating gems with unique characteristics that captivate collectors worldwide.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Scapolites possess distinctive golden, honey, and violet hues that demonstrate exceptional clarity and brilliance. The island's geological conditions create ideal environments for scapolite formation, yielding specimens with minimal inclusions and superior optical properties that showcase the mineral's natural beauty.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The traditional mining methods in Sri Lanka focus on careful extraction from metamorphic rock formations where scapolite crystals develop over millions of years. Local miners employ sustainable techniques that preserve both the gemstone quality and the natural environment of these precious deposits.
                </p>
              </div>
            </div>

            {/* Right Column: Title and Description */}
            <div className="lg:w-1/2">
              <h2 className="sosna-education-title text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3" data-testid="scapolite-title">
                Ceylon Scapolite – Natural
              </h2>
              <h4 className="sosna-education-subtitle text-lg md:text-xl font-semibold text-gray-700 mb-6" data-testid="scapolite-subtitle">
                Natural Sri Lankan Scapolite gemstones, admired for their golden, honey, and violet tones with exceptional clarity
              </h4>
              <div className="sosna-education-content space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Each Ceylon Scapolite undergoes comprehensive evaluation by certified gemologists who assess color intensity, clarity, optical properties, and structural integrity. Only specimens meeting exceptional standards receive certification, ensuring authenticity and collector-grade quality for discerning enthusiasts.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The cutting and polishing of Ceylon scapolite demands specialized knowledge of the mineral's crystal structure and moderate hardness. Master craftsmen carefully orient each stone to maximize color saturation and optical effects while preserving the gem's natural character and durability.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  European collectors recognize Ceylon Scapolite as exceptional examples of rare mineral species, offering both aesthetic beauty and scientific interest. These gems represent unique opportunities to own specimens of uncommon minerals with documented provenance and exceptional quality.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The natural formation of Ceylon scapolite occurs through complex metamorphic processes involving calcium and sodium aluminum silicate minerals. This geological heritage creates gems with distinctive properties, including occasional fluorescence under ultraviolet light, making each specimen truly unique.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Scapolite by Cut Section */}
        <div className="py-0 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-0 pt-2">
              <h2 className="sosna-education-heading text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Scapolite by Cut
              </h2>
            </div>
            
            {/* Single Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src="/attached_assets/Scapolite _ 23, 2025, 11_50_51 AM_1758608532855.webp"
                  alt="Oval Cut Scapolite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Oval Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/Golden-yellow Cushion Cut Gemstone_1758609228508.webp"
                  alt="Cushion Cut Scapolite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Cushion Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/Pale Yellow Pear-Shaped Gemstone_1758609519016.webp"
                  alt="Pear Cut Scapolite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Pear Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/Scapolite _Golden Yellow Gemstone Facets_1758609915058.webp"
                  alt="Round Cut Scapolite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Round Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/Scapolite_Pale Yellow Emerald-Cut Gemstone_1758610128639.webp"
                  alt="Emerald Cut Scapolite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Emerald Cut</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Featured Scapolite Gallery Section */}
        <div className="py-12 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Featured Ceylon Scapolites
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Discover our exquisite collection of premium Ceylon Scapolites, each showcasing unique colors and exceptional clarity
              </p>
            </div>
            
            {/* Simple Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src="/attached_assets/Golden Scapolite Gemstone Close-Up (1)_1758614486496.webp"
                  alt="Golden Scapolite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Golden Scapolite</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/Violet Cushion-Cut Gemstone Close-Up_1758620084407.webp"
                  alt="Violet Scapolite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Violet Scapolite</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/Golden Honey Scapolite Gemstone Close-up_1758620339144.webp"
                  alt="Honey Scapolite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Honey Scapolite</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/Yellow Scapolite_Image Sep 23, 2025, 03_14_51 PM_1758621454550.webp"
                  alt="Yellow Scapolite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Yellow Scapolite</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/Soft Pink Gemstone Elegance_1758621509256.webp"
                  alt="Pink Scapolite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Pink Scapolite</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Filter & Sort Section */}
        <div className="py-8 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8">
              <div className="flex items-center space-x-4">
                <h2 className="text-2xl font-bold text-gray-900">Ceylon Scapolite Collection</h2>
                <span className="text-sm text-gray-500">({ceylonScapolites.length} items)</span>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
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
                  className="border border-gray-300 rounded-md px-3 py-2 text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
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
                    className={`p-2 ${viewMode === "grid" ? "bg-amber-500 text-white" : "bg-white text-gray-600 hover:bg-gray-50"}`}
                    data-testid="view-grid"
                  >
                    <Grid className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={() => setViewMode("list")}
                    className={`p-2 ${viewMode === "list" ? "bg-amber-500 text-white" : "bg-white text-gray-600 hover:bg-gray-50"}`}
                    data-testid="view-list"
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Collapsible Filter Panel */}
            {showFilters && (
              <div className="mb-8 p-6 bg-amber-50 border border-amber-200 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Color</label>
                    <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
                      <option>All Colors</option>
                      <option>Golden</option>
                      <option>Violet</option>
                      <option>Honey</option>
                      <option>Yellow</option>
                      <option>Pink</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Carat Weight</label>
                    <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
                      <option>All Sizes</option>
                      <option>Under 3 cts</option>
                      <option>3-5 cts</option>
                      <option>Over 5 cts</option>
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
              {ceylonScapolites.map((scapolite) => (
                <div key={scapolite.id} className={`bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 group ${
                  viewMode === "list" ? "flex" : ""
                }`} data-testid={`scapolite-card-${scapolite.id}`}>
                  <div className={`${viewMode === "list" ? "w-48 h-48" : "aspect-square"} overflow-hidden`}>
                    <img 
                      src={scapolite.image} 
                      alt={scapolite.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className={`p-4 ${viewMode === "list" ? "flex-1 flex flex-col justify-between" : ""}`}>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1 text-sm" data-testid={`scapolite-name-${scapolite.id}`}>
                        {scapolite.name}
                      </h3>
                      <p className="text-xs text-gray-600 mb-2">{scapolite.quality}</p>
                      <div className="text-xs text-gray-500 mb-3">
                        <span>Natural Ceylon • {scapolite.carat} cts</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-gray-900" data-testid={`scapolite-price-${scapolite.id}`}>
                        {scapolite.price}
                      </span>
                      <div className="flex space-x-2">
                        <button className="bg-amber-600 hover:bg-amber-700 text-white px-3 py-1 rounded text-xs transition-colors" data-testid={`button-inquire-${scapolite.id}`}>
                          Inquire Now
                        </button>
                        <button className="border border-amber-600 text-amber-600 hover:bg-amber-50 px-3 py-1 rounded text-xs transition-colors" data-testid={`button-details-${scapolite.id}`}>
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
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
              <div className="text-center mb-6">
                <Upload className="h-12 w-12 text-amber-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Upload Your Scapolite Images</h3>
                <p className="text-gray-600">
                  Share your Ceylon Scapolite specimens with our community. Upload high-quality images to showcase the unique colors and clarity of your gems.
                </p>
              </div>
              
              <div className="max-w-md mx-auto">
                <ObjectUploader
                  onGetUploadParameters={handleGetUploadParameters}
                  onComplete={handleUploadComplete}
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Scapolite Images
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
                          alt={`Uploaded scapolite ${index + 1}`}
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