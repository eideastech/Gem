import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown, Upload } from "lucide-react";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ObjectUploader } from "@/components/ObjectUploader";
import type { UploadResult } from "@uppy/core";
import { useToast } from "@/hooks/use-toast";

// Kyanite images - using existing kyanite image for hero and placeholders for others
import ceylonKyaniteImage from "@assets/Gemini_Generated_Image_3gyrjn3gyrjn3gyr (1)_1756102637350.png";
import kyaniteOvalCutImage from "@assets/ChatGPT Image Sep 15, 2025, 02_25_20 PMOval Cut_1757926597331.webp";
import kyaniteCushionCutImage from "@assets/ChatGPT Image Sep 15, 2025, 02_33_14 PM (1)_1757927111443.webp";
import kyanitePearCutImage from "@assets/ChatGPT Image Sep 15, 2025, 02_56_03 PM_1757929973114.webp";
import kyaniteRoundCutImage from "@assets/Brilliant Blue Gemstone Display_1757930333350.webp";
import kyaniteEmeraldCutImage from "@assets/ChatGPT Image Sep 15, 2025, 03_29_39 PM (1)_1757931550937.webp";
import kyaniteSapphireBlueImage from "@assets/0cfbcfde-5431-42b5-a64e-5ab7d2ba7809_1758127331883.webp";

// Sample Ceylon Kyanite variants
const ceylonKyanites = [
  { id: 1, name: "Ceylon Kyanite - 2.15 cts", carat: "2.15", image: ceylonKyaniteImage, price: "$3,850.75", quality: "Premium Grade" },
  { id: 2, name: "Ceylon Kyanite - 3.42 cts", carat: "3.42", image: ceylonKyaniteImage, price: "$5,680.90", quality: "Investment Grade" },
  { id: 3, name: "Ceylon Kyanite - 1.98 cts", carat: "1.98", image: ceylonKyaniteImage, price: "$4,125.50", quality: "Collector Grade" },
  { id: 4, name: "Ceylon Kyanite - 4.67 cts", carat: "4.67", image: ceylonKyaniteImage, price: "$7,250.25", quality: "Museum Quality" },
  { id: 5, name: "Ceylon Kyanite - 2.89 cts", carat: "2.89", image: ceylonKyaniteImage, price: "$4,890.40", quality: "Premium Grade" },
  { id: 6, name: "Ceylon Kyanite - 5.23 cts", carat: "5.23", image: ceylonKyaniteImage, price: "$8,650.60", quality: "Investment Grade" },
  { id: 7, name: "Ceylon Kyanite - 1.74 cts", carat: "1.74", image: ceylonKyaniteImage, price: "$3,420.85", quality: "Collector Grade" },
  { id: 8, name: "Ceylon Kyanite - 6.15 cts", carat: "6.15", image: ceylonKyaniteImage, price: "$9,875.90", quality: "Museum Quality" },
];

export default function CeylonKyanite() {
  const { t } = useTranslation();
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const { toast } = useToast();

  // SEO meta tags
  useEffect(() => {
    document.title = "Ceylon Kyanite | Natural Sri Lankan Kyanite Gems";
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]') as HTMLMetaElement;
    if (metaDescription) {
      metaDescription.content = "Explore authentic Sri Lankan Kyanite gemstones, known for their sapphire-like blue tones, brilliance, and pleochroism.";
    }

    // Update Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]') as HTMLMetaElement;
    if (ogTitle) {
      ogTitle.content = "Ceylon Kyanite | Natural Sri Lankan Kyanite Gems";
    }

    const ogDescription = document.querySelector('meta[property="og:description"]') as HTMLMetaElement;
    if (ogDescription) {
      ogDescription.content = "Explore authentic Sri Lankan Kyanite gemstones, known for their sapphire-like blue tones, brilliance, and pleochroism.";
    }

    const ogImage = document.querySelector('meta[property="og:image"]') as HTMLMetaElement;
    if (ogImage) {
      ogImage.content = "/images/gems/kyanite/kyanite-hero.jpg";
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
          <nav className="flex items-center space-x-2 text-sm text-blue-900">
            <Link href="/" className="text-blue-900 hover:text-blue-600 transition-colors">Home</Link>
            <span className="text-gray-400">›</span>
            <span className="text-blue-900 hover:text-blue-600 transition-colors cursor-pointer">Ceylon Gemstones</span>
            <span className="text-gray-400">›</span>
            <span className="text-blue-900 font-medium">Ceylon Kyanite</span>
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
                src={ceylonKyaniteImage} 
                alt="Ceylon Kyanite"
                style={{ width: '100%', maxWidth: '500px', borderRadius: '10px', marginBottom: '20px' }}
                data-testid="kyanite-hero-image"
              />
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Kyanite displays stunning sapphire-like blue colors with remarkable clarity and distinctive crystalline structure, creating one of the most visually striking aluminum silicate minerals available. This unique gemstone combines beautiful color with fascinating physical properties that make it highly prized by collectors worldwide.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Sri Lanka produces exceptional kyanite specimens with superior transparency and intense blue coloration that rivals fine sapphire. The island's high-grade metamorphic environments create ideal conditions for kyanite formation with minimal inclusions and excellent crystal development.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Traditional mining operations throughout Sri Lanka carefully extract kyanite from metamorphic formations using time-honored sustainable methods that respect both the geological environment and the cultural significance of this remarkable mineral for future generations.
                </p>
              </div>
            </div>

            {/* Right Column: Title and Description */}
            <div className="lg:w-1/2">
              <h2 className="sosna-education-title text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3" data-testid="kyanite-title">
                Ceylon Kyanite – Natural
              </h2>
              <h4 className="sosna-education-subtitle text-lg md:text-xl font-semibold text-gray-700 mb-6" data-testid="kyanite-subtitle">
                Natural Sri Lankan Kyanite, treasured for its vivid sapphire-like blue tones, pleochroism, and brilliance
              </h4>
              <div className="sosna-education-content space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Each Ceylon Kyanite undergoes meticulous evaluation by certified gemologists who assess color intensity, clarity, directional hardness properties, and carat weight. Only stones meeting the highest standards receive certification, ensuring authenticity and collector-grade quality for discerning enthusiasts.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The cutting and polishing of Ceylon kyanite requires exceptional skill due to its unique anisotropic hardness properties. Master craftsmen must carefully orient each stone to work within its directional constraints while maximizing the natural beauty and distinctive blue coloration.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  European collectors particularly value Ceylon Kyanite for its sapphire-like appearance and unique mineralogical properties. These specimens offer exceptional beauty combined with fascinating physical characteristics that make them standout pieces in advanced mineral collections.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The remarkable geological story of Ceylon kyanite spans millions of years of high-pressure metamorphic processes unique to Sri Lanka's terrain, creating gems that showcase both intense blue beauty and distinctive pleochroic properties that change color when viewed from different angles.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Kyanite by Cut Section */}
        <div className="py-0 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-0 pt-2">
              <h2 className="sosna-education-heading text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Kyanite by Cut
              </h2>
            </div>
            
            {/* Single Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={kyaniteOvalCutImage}
                  alt="Oval Cut Kyanite"
                  className="w-24 h-24 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Oval Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src={kyaniteCushionCutImage}
                  alt="Cushion Cut Kyanite"
                  className="w-24 h-24 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Cushion Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src={kyanitePearCutImage}
                  alt="Pear Cut Kyanite"
                  className="w-24 h-24 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Pear Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src={kyaniteRoundCutImage}
                  alt="Round Cut Kyanite"
                  className="w-24 h-24 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Round Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src={kyaniteEmeraldCutImage}
                  alt="Emerald Cut Kyanite"
                  className="w-24 h-24 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Emerald Cut</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Featured Kyanite Gallery Section */}
        <div className="py-12 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Featured Ceylon Kyanites
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Discover our exclusive collection of premium Ceylon Kyanites, each showcasing unique sapphire-like brilliance and distinctive pleochroic properties
              </p>
            </div>
            
            {/* Simple Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={kyaniteSapphireBlueImage}
                  alt="Sapphire-Blue Kyanite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Sapphire-Blue</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 11_10_43 AM_1758519682407.webp"
                  alt="Cornflower Kyanite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Cornflower Blue</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 11_16_38 AM_1758520085791.webp"
                  alt="Deep Blue Kyanite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Deep Blue</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 12_02_00 PM_1758522789571.webp"
                  alt="Pleochroic Kyanite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Pleochroic</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/ChatGPT Image Sep 22, 2025, 12_28_42 PM_1758524386957.webp"
                  alt="Premium Kyanite"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Premium Blue</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Filter & Sort Section */}
        <div className="py-8 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8">
              <div className="flex items-center space-x-4">
                <h2 className="text-2xl font-bold text-gray-900">Ceylon Kyanite Collection</h2>
                <span className="text-sm text-gray-500">({ceylonKyanites.length} items)</span>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
                  className="border border-gray-300 rounded-md px-3 py-2 text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
                    className={`p-2 ${viewMode === "grid" ? "bg-blue-500 text-white" : "bg-white text-gray-600 hover:bg-gray-50"}`}
                    data-testid="view-grid"
                  >
                    <Grid className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={() => setViewMode("list")}
                    className={`p-2 ${viewMode === "list" ? "bg-blue-500 text-white" : "bg-white text-gray-600 hover:bg-gray-50"}`}
                    data-testid="view-list"
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Collapsible Filter Panel */}
            {showFilters && (
              <div className="mb-8 p-6 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Color Intensity</label>
                    <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
                      <option>All Colors</option>
                      <option>Sapphire-Blue</option>
                      <option>Cornflower Blue</option>
                      <option>Deep Blue</option>
                      <option>Pleochroic</option>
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
              {ceylonKyanites.map((kyanite) => (
                <div key={kyanite.id} className={`bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 group ${
                  viewMode === "list" ? "flex" : ""
                }`} data-testid={`kyanite-card-${kyanite.id}`}>
                  <div className={`${viewMode === "list" ? "w-48 h-48" : "aspect-square"} overflow-hidden`}>
                    <img 
                      src={kyanite.image} 
                      alt={kyanite.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className={`p-4 ${viewMode === "list" ? "flex-1 flex flex-col justify-between" : ""}`}>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1 text-sm" data-testid={`kyanite-name-${kyanite.id}`}>
                        {kyanite.name}
                      </h3>
                      <p className="text-xs text-gray-600 mb-2">{kyanite.quality}</p>
                      <div className="text-xs text-gray-500 mb-3">
                        <span>Natural Ceylon • {kyanite.carat} cts</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-gray-900" data-testid={`kyanite-price-${kyanite.id}`}>
                        {kyanite.price}
                      </span>
                      <div className="flex space-x-2">
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs transition-colors" data-testid={`button-inquire-${kyanite.id}`}>
                          Inquire Now
                        </button>
                        <button className="border border-blue-600 text-blue-600 hover:bg-blue-50 px-3 py-1 rounded text-xs transition-colors" data-testid={`button-details-${kyanite.id}`}>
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
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <div className="text-center mb-6">
                <Upload className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Upload Your Kyanite Images</h3>
                <p className="text-gray-600">
                  Share your Ceylon Kyanite specimens with our community. Upload high-quality images to showcase the sapphire-like brilliance and unique pleochroic properties of your kyanite gems.
                </p>
              </div>
              
              <div className="max-w-md mx-auto">
                <ObjectUploader
                  onGetUploadParameters={handleGetUploadParameters}
                  onComplete={handleUploadComplete}
                  buttonClassName="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Kyanite Images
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
                          alt={`Uploaded kyanite ${index + 1}`}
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