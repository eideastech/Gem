import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown, Upload } from "lucide-react";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ObjectUploader } from "@/components/ObjectUploader";
import type { UploadResult } from "@uppy/core";
import { useToast } from "@/hooks/use-toast";

// Sinhalite images - using existing sinhalite image for hero and placeholders for others
import ceylonSinhaliteImage from "@assets/ceylon_sinhalite_menu_resized_1756001500787.webp";

// Sample Ceylon Sinhalite variants
const ceylonSinhalites = [
  { id: 1, name: "Ceylon Brown Sinhalite - 2.45 cts", carat: "2.45", image: "/attached_assets/ChatGPT Image Sep 22, 2025, 04_44_24 PM_1758539693100.webp", price: "$8,750.30", quality: "Museum Quality" },
  { id: 2, name: "Ceylon Honey-Yellow Sinhalite - 1.87 cts", carat: "1.87", image: "/attached_assets/ChatGPT Image Sep 22, 2025, 04_52_36 PM_1758540191387.webp", price: "$12,650.50", quality: "Investment Grade" },
  { id: 3, name: "Ceylon Greenish Sinhalite - 3.15 cts", carat: "3.15", image: "/attached_assets/ChatGPT Image Sep 22, 2025, 04_55_28 PM_1758540369261.webp", price: "$15,480.75", quality: "Museum Quality" },
  { id: 4, name: "Ceylon Type-Locality Sinhalite - 2.68 cts", carat: "2.68", image: ceylonSinhaliteImage, price: "$11,925.40", quality: "Collector Grade" },
  { id: 5, name: "Ceylon Heritage Sinhalite - 4.23 cts", carat: "4.23", image: "/attached_assets/ChatGPT Image Sep 22, 2025, 05_53_30 PM_1758543844586.webp", price: "$18,890.90", quality: "Investment Grade" },
  { id: 6, name: "Ceylon Golden Sinhalite - 1.95 cts", carat: "1.95", image: "/attached_assets/ChatGPT Image Sep 22, 2025, 05_30_45 PM_1758542471075.webp", price: "$9,650.25", quality: "Collector Grade" },
  { id: 7, name: "Ceylon Rare Sinhalite - 3.78 cts", carat: "3.78", image: ceylonSinhaliteImage, price: "$16,750.60", quality: "Museum Quality" },
  { id: 8, name: "Ceylon National Sinhalite - 5.12 cts", carat: "5.12", image: ceylonSinhaliteImage, price: "$22,480.85", quality: "Investment Grade" },
];

export default function CeylonSinhalite() {
  const { t } = useTranslation();
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [selectedSinhalite, setSelectedSinhalite] = useState(ceylonSinhalites[0]); // Default to first product
  const { toast } = useToast();

  // SEO meta tags
  useEffect(() => {
    document.title = "Ceylon Sinhalite | Natural Sri Lankan Sinhalite Gems";
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]') as HTMLMetaElement;
    if (metaDescription) {
      metaDescription.content = "Discover natural Sri Lankan Sinhalite gemstones, prized for their honey, brown, and greenish hues. Rare and collectible with trusted origin.";
    }

    // Update Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]') as HTMLMetaElement;
    if (ogTitle) {
      ogTitle.content = "Ceylon Sinhalite | Natural Sri Lankan Sinhalite Gems";
    }

    const ogDescription = document.querySelector('meta[property="og:description"]') as HTMLMetaElement;
    if (ogDescription) {
      ogDescription.content = "Discover natural Sri Lankan Sinhalite gemstones, prized for their honey, brown, and greenish hues.";
    }

    const ogImage = document.querySelector('meta[property="og:image"]') as HTMLMetaElement;
    if (ogImage) {
      ogImage.content = "/images/gems/sinhalite/sinhalite-hero.jpg";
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
          <nav className="flex items-center space-x-2 text-sm text-yellow-900">
            <Link href="/" className="text-yellow-900 hover:text-yellow-600 transition-colors">Home</Link>
            <span className="text-gray-400">›</span>
            <span className="text-yellow-900 hover:text-yellow-600 transition-colors cursor-pointer">Ceylon Gemstones</span>
            <span className="text-gray-400">›</span>
            <span className="text-yellow-900 font-medium">Ceylon Sinhalite</span>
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
                src={selectedSinhalite.image} 
                alt="Ceylon Sinhalite"
                style={{ width: '100%', maxWidth: '500px', borderRadius: '10px', marginBottom: '20px' }}
                data-testid="sinhalite-hero-image"
              />
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Sinhalite holds the extraordinary distinction of being Sri Lanka's very own gemstone - the only mineral species first discovered and named after the island nation. This remarkable magnesium aluminum borosilicate showcases beautiful earthy brown, honey-yellow, and greenish tones that reflect the natural heritage of Ceylon.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Named after "Sinhala," the ancient Sanskrit name for Sri Lanka, this mineral represents the island's unique geological identity and scientific contribution to mineralogy. The formation of sinhalite occurs under very specific metamorphic conditions found almost exclusively in Sri Lankan deposits.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Traditional mining operations throughout Sri Lanka carefully extract sinhalite from metamorphic formations using time-honored sustainable methods that respect both the geological environment and the cultural significance of this national treasure for future generations.
                </p>
              </div>
            </div>

            {/* Right Column: Title and Description */}
            <div className="lg:w-1/2">
              <h2 className="sosna-education-title text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3" data-testid="sinhalite-title">
                Ceylon Sinhalite – Natural
              </h2>
              <h4 className="sosna-education-subtitle text-lg md:text-xl font-semibold text-gray-700 mb-6" data-testid="sinhalite-subtitle">
                A rare gemstone first discovered in Sri Lanka, valued for its earthy brown, honey-yellow, and greenish tones
              </h4>
              <div className="sosna-education-content space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Each Ceylon Sinhalite specimen undergoes rigorous authentication by certified gemological institutes who verify its type-locality origin, assess color characteristics, and document the stone's unique significance as Sri Lanka's national mineral species for collectors and institutions worldwide.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The cutting and polishing of Ceylon sinhalite requires exceptional reverence due to the mineral's scientific importance and extreme rarity. Master craftsmen carefully preserve each specimen's natural character while creating elegant cuts that showcase the stone's distinctive honey and earthy tones.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  European collectors and mineralogical museums regard Ceylon Sinhalite as the crown jewel of Sri Lankan geological heritage, representing not only exceptional beauty but also the unique scientific legacy of being the island's type mineral discovery.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The remarkable geological story of Ceylon sinhalite spans millions of years of metamorphic processes unique to Sri Lanka's terrain, creating gems that embody both the island's natural splendor and its distinctive place in the global gemstone community.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Sinhalite by Cut Section */}
        <div className="py-0 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-0 pt-2">
              <h2 className="sosna-education-heading text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Sinhalite by Cut
              </h2>
            </div>
            
            {/* Single Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 03_08_10 PM_1758533935658.webp"
                  alt="Oval Cut Sinhalite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Oval Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 03_09_47 PM_1758534028020.webp"
                  alt="Cushion Cut Sinhalite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Cushion Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 03_12_09 PM_1758534164908.webp"
                  alt="Pear Cut Sinhalite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Pear Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 03_13_47 PM_1758535184107.webp"
                  alt="Round Cut Sinhalite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Round Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 04_29_47 PM_1758539637874.webp"
                  alt="Emerald Cut Sinhalite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Emerald Cut</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Featured Sinhalite Gallery Section */}
        <div className="py-12 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Featured Ceylon Sinhalites
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Explore our exclusive collection of Ceylon's national gemstone, showcasing the unique brilliance and heritage of Sri Lanka's type mineral
              </p>
            </div>
            
            {/* Simple Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 04_44_24 PM_1758539693100.webp"
                  alt="Brown Sinhalite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Brown Sinhalite</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 04_52_36 PM_1758540191387.webp"
                  alt="Honey-Yellow Sinhalite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Honey-Yellow</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 04_55_28 PM_1758540369261.webp"
                  alt="Greenish Sinhalite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Greenish Sinhalite</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 05_30_45 PM_1758542471075.webp"
                  alt="Golden Sinhalite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Golden Sinhalite</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 05_53_30 PM_1758543844586.webp"
                  alt="Heritage Sinhalite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Heritage Sinhalite</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Filter & Sort Section */}
        <div className="py-8 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8">
              <div className="flex items-center space-x-4">
                <h2 className="text-2xl font-bold text-gray-900">Ceylon Sinhalite Collection</h2>
                <span className="text-sm text-gray-500">({ceylonSinhalites.length} items)</span>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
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
                  className="border border-gray-300 rounded-md px-3 py-2 text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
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
                    className={`p-2 ${viewMode === "grid" ? "bg-yellow-500 text-white" : "bg-white text-gray-600 hover:bg-gray-50"}`}
                    data-testid="view-grid"
                  >
                    <Grid className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={() => setViewMode("list")}
                    className={`p-2 ${viewMode === "list" ? "bg-yellow-500 text-white" : "bg-white text-gray-600 hover:bg-gray-50"}`}
                    data-testid="view-list"
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Collapsible Filter Panel */}
            {showFilters && (
              <div className="mb-8 p-6 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Color Type</label>
                    <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
                      <option>All Colors</option>
                      <option>Brown</option>
                      <option>Honey-Yellow</option>
                      <option>Greenish</option>
                      <option>Golden</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Carat Weight</label>
                    <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
                      <option>All Sizes</option>
                      <option>Under 2.5 cts</option>
                      <option>2.5-4 cts</option>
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
              {ceylonSinhalites.map((sinhalite) => (
                <div key={sinhalite.id} className={`bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 group ${
                  viewMode === "list" ? "flex" : ""
                }`} data-testid={`sinhalite-card-${sinhalite.id}`}>
                  <div className={`${viewMode === "list" ? "w-48 h-48" : "aspect-square"} overflow-hidden`}>
                    <img 
                      src={sinhalite.image} 
                      alt={sinhalite.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className={`p-4 ${viewMode === "list" ? "flex-1 flex flex-col justify-between" : ""}`}>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1 text-sm" data-testid={`sinhalite-name-${sinhalite.id}`}>
                        {sinhalite.name}
                      </h3>
                      <p className="text-xs text-gray-600 mb-2">{sinhalite.quality}</p>
                      <div className="text-xs text-gray-500 mb-3">
                        <span>Type Locality • {sinhalite.carat} cts</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-gray-900" data-testid={`sinhalite-price-${sinhalite.id}`}>
                        {sinhalite.price}
                      </span>
                      <div className="flex space-x-2">
                        <button className="bg-yellow-600 hover:bg-yellow-700 text-white px-3 py-1 rounded text-xs transition-colors" data-testid={`button-inquire-${sinhalite.id}`}>
                          Inquire Now
                        </button>
                        <button 
                          onClick={() => setSelectedSinhalite(sinhalite)}
                          className="border border-yellow-600 text-yellow-600 hover:bg-yellow-50 px-3 py-1 rounded text-xs transition-colors" 
                          data-testid={`button-details-${sinhalite.id}`}
                        >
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
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
              <div className="text-center mb-6">
                <Upload className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Upload Your Sinhalite Images</h3>
                <p className="text-gray-600">
                  Share your Ceylon Sinhalite specimens with our community. Upload high-quality images to showcase the unique heritage and brilliance of Sri Lanka's national gemstone.
                </p>
              </div>
              
              <div className="max-w-md mx-auto">
                <ObjectUploader
                  onGetUploadParameters={handleGetUploadParameters}
                  onComplete={handleUploadComplete}
                  buttonClassName="bg-yellow-600 hover:bg-yellow-700 text-white"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Sinhalite Images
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
                          alt={`Uploaded sinhalite ${index + 1}`}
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