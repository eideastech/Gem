import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown, Upload } from "lucide-react";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ObjectUploader } from "@/components/ObjectUploader";
import type { UploadResult } from "@uppy/core";
import { useToast } from "@/hooks/use-toast";

// Chrysoberyl hero image
import chrysoberylHeroImage from "@assets/ceylon_chrysoberyl_menu_final_1755999833806.webp";

// Chrysoberyl by Cut images (using existing chrysoberyl image as placeholder until specific images are uploaded)
import chrysoberylOvalImage from "@assets/ChatGPT Image Sep 12, 2025, 12_05_53 PM_1757658990924.webp";
import chrysoberylCatsEyeImage from "@assets/ceylon_chrysoberyl_menu_final_1755999833806.webp";
import chrysoberylCushionImage from "@assets/ceylon_chrysoberyl_menu_final_1755999833806.webp";
import chrysoberylRoundImage from "@assets/ceylon_chrysoberyl_menu_final_1755999833806.webp";
import chrysoberylEmeraldImage from "@assets/ceylon_chrysoberyl_menu_final_1755999833806.webp";

// Featured Chrysoberyl Gallery Images (using existing chrysoberyl image as placeholder until specific images are uploaded)
import goldenChrysoBerylImage from "@assets/ceylon_chrysoberyl_menu_final_1755999833806.webp";
import catEyeChrysoBerylImage from "@assets/ceylon_chrysoberyl_menu_final_1755999833806.webp";
import alexandriteChrysoBerylImage from "@assets/ceylon_chrysoberyl_menu_final_1755999833806.webp";
import greenChrysoBerylImage from "@assets/ceylon_chrysoberyl_menu_final_1755999833806.webp";
import yellowChrysoBerylImage from "@assets/ceylon_chrysoberyl_menu_final_1755999833806.webp";

// Sample Ceylon Chrysoberyl variants
const ceylonChrysoBeryls = [
  { id: 1, name: "Ceylon Chrysoberyl - 2.15 cts", carat: "2.15", image: chrysoberylHeroImage, price: "$8,234.50" },
  { id: 2, name: "Ceylon Cat's Eye - 4.23 cts", carat: "4.23", image: chrysoberylHeroImage, price: "$15,672.80" },
  { id: 3, name: "Ceylon Chrysoberyl - 1.87 cts", carat: "1.87", image: chrysoberylHeroImage, price: "$7,945.20" },
  { id: 4, name: "Ceylon Golden Chrysoberyl - 3.45 cts", carat: "3.45", image: chrysoberylHeroImage, price: "$12,389.75" },
  { id: 5, name: "Ceylon Chrysoberyl - 2.98 cts", carat: "2.98", image: chrysoberylHeroImage, price: "Ask for Price" },
  { id: 6, name: "Ceylon Cat's Eye - 5.67 cts", carat: "5.67", image: chrysoberylHeroImage, price: "Ask for Price" },
  { id: 7, name: "Ceylon Chrysoberyl - 1.55 cts", carat: "1.55", image: chrysoberylHeroImage, price: "$6,847.30" },
  { id: 8, name: "Ceylon Alexandrite - 2.34 cts", carat: "2.34", image: chrysoberylHeroImage, price: "Ask for Price" },
];

export default function CeylonChrysoberyl() {
  const { t } = useTranslation();
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const { toast } = useToast();

  // SEO Meta Tags
  useEffect(() => {
    document.title = "Ceylon Chrysoberyl | Natural Sri Lankan Chrysoberyl Gems";
    
    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', 'Discover natural Sri Lankan Chrysoberyl gemstones, renowned for brilliance, durability, and the rare cat\'s-eye effect.');

    // Update Open Graph tags
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement('meta');
      ogTitle.setAttribute('property', 'og:title');
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute('content', 'Ceylon Chrysoberyl | Natural Sri Lankan Chrysoberyl Gems');

    let ogDescription = document.querySelector('meta[property="og:description"]');
    if (!ogDescription) {
      ogDescription = document.createElement('meta');
      ogDescription.setAttribute('property', 'og:description');
      document.head.appendChild(ogDescription);
    }
    ogDescription.setAttribute('content', 'Discover natural Sri Lankan Chrysoberyl gemstones, renowned for brilliance, durability, and the rare cat\'s-eye effect.');

    let ogImage = document.querySelector('meta[property="og:image"]');
    if (!ogImage) {
      ogImage = document.createElement('meta');
      ogImage.setAttribute('property', 'og:image');
      document.head.appendChild(ogImage);
    }
    ogImage.setAttribute('content', '/images/gems/chrysoberyl/chrysoberyl-hero.jpg');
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
          description: "Your chrysoberyl image has been uploaded and is now available in the showcase.",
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
            <Link href="/" className="hover:text-emerald-600 transition-colors">Home</Link>
            <span className="text-gray-400">›</span>
            <span className="hover:text-emerald-600 transition-colors cursor-pointer">Ceylon Gemstones</span>
            <span className="text-gray-400">›</span>
            <span className="text-gray-900 font-medium">Ceylon Chrysoberyl</span>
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
                src={chrysoberylHeroImage} 
                alt="Ceylon Chrysoberyl"
                style={{ width: '100%', maxWidth: '500px', borderRadius: '10px', marginBottom: '20px' }}
              />
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  The island nation of Sri Lanka, historically known as Ceylon, has been renowned for producing some of the world's finest chrysoberyl for over 2,000 years. This extraordinary gemstone species showcases remarkable brilliance, exceptional hardness, and the famous cat's-eye effect that has captivated collectors worldwide.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Chrysoberyl possesses a unique crystal structure that creates exceptional brilliance and fire. With a hardness of 8.5 on the Mohs scale, these gemstones exhibit outstanding durability while displaying remarkable optical phenomena including chatoyancy and color-change effects in rare alexandrite varieties.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The mining process in Sri Lanka follows time-honored techniques combined with modern sustainable practices. Local miners carefully extract these precious gems from alluvial deposits and pegmatite formations, ensuring minimal environmental impact while preserving the natural ecosystem of the gem-bearing regions.
                </p>
              </div>
            </div>

            {/* Right Column: Title and Description */}
            <div className="lg:w-1/2">
              <h1 className="sosna-education-title text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
                Ceylon Chrysoberyl
              </h1>
              <h4 className="sosna-education-subtitle text-lg md:text-xl font-semibold text-gray-700 mb-6">
                Natural Sri Lankan Chrysoberyl, prized for its brilliance, resilience, and rare cat's-eye effect. Explore curated cuts with authentic origin.
              </h4>
              <div className="sosna-education-content space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Each Ceylon Chrysoberyl undergoes meticulous evaluation by certified gemologists who assess color saturation, clarity, cut precision, and carat weight. Only stones meeting the highest standards receive certification, ensuring authenticity and investment-grade quality for discerning collectors.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The cutting and polishing of Ceylon chrysoberyl requires exceptional skill due to its extreme hardness. Master craftsmen employ traditional techniques refined over centuries, carefully orienting each stone to maximize its natural beauty and optical properties, creating gems that exhibit superior brilliance and fire.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  European markets particularly value Ceylon Chrysoberyl for its rarity and exceptional quality. These gems have been treasured by collectors and jewelry houses across the continent, representing not only exceptional beauty but also a sound investment opportunity with strong historical appreciation in value.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The natural formation process of Ceylon chrysoberyl occurs in pegmatite veins and metamorphic rocks over millions of years. This geological heritage creates the distinctive golden to greenish-yellow colors and exceptional hardness that makes each stone truly unique and highly prized.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Chrysoberyl by Cut Section */}
        <div className="py-0 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-0 pt-2">
              <h2 className="sosna-education-heading text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Chrysoberyl by Cut
              </h2>
            </div>
            
            {/* Single Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src="/attached_assets/Greenish-Yellow Chrysoberyl Gemstone Close-Up_1758642385245.webp"
                  alt="Ceylon Chrysoberyl Oval Cut"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Oval Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/Cat's Eye Chrysoberyl Gemstone_1758642428560.webp"
                  alt="Ceylon Cat's Eye Chrysoberyl"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Cat's Eye</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/Cushion-Cut Yellow-Green Gemstone Close-Up_1758642469174.webp"
                  alt="Ceylon Chrysoberyl Cushion Cut"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Cushion Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/Olive-Green Chrysoberyl Gemstone Close-Up_1758642506347.webp"
                  alt="Ceylon Chrysoberyl Round Cut"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Round Cut</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/Golden Chrysoberyl Gemstone in Focus_1758642541884.webp"
                  alt="Ceylon Chrysoberyl Emerald Cut"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Emerald Cut</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Featured Chrysoberyl Gallery Section */}
        <div className="py-12 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Featured Ceylon Chrysoberyls
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Discover our exquisite collection of premium Ceylon Chrysoberyls, each showcasing unique characteristics and exceptional brilliance
              </p>
            </div>
            
            {/* Simple Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src="/attached_assets/Golden Chrysoberyl Gemstone in Focus_1758642948703.webp"
                  alt="Golden Chrysoberyl"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Golden Chrysoberyl</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/Cat's Eye Chrysoberyl Gemstone (1)_1758642962811.webp"
                  alt="Cat's Eye Chrysoberyl"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Cat's Eye</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/Elegant Cushion-Cut Alexandrite Display_1758643080071.webp"
                  alt="Alexandrite Chrysoberyl"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Alexandrite</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/Brilliant Cushion-Cut Peridot Gemstone_1758643344375.webp"
                  alt="Green Chrysoberyl"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Green Chrysoberyl</h4>
              </div>

              <div className="text-center">
                <img 
                  src="/attached_assets/Radiant Yellow Gemstone Close-Up_1758643463685.webp"
                  alt="Yellow Chrysoberyl"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Yellow Chrysoberyl</h4>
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
                  className="appearance-none bg-white border border-gray-300 rounded-md px-3 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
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
                className={`p-2 ${viewMode === "list" ? "bg-emerald-500 text-white" : "text-gray-600 hover:text-gray-900"}`}
                data-testid="view-list"
              >
                <List className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 ${viewMode === "grid" ? "bg-emerald-500 text-white" : "text-gray-600 hover:text-gray-900"}`}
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
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Cabochon</label>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Type</h4>
                <div className="space-y-1 text-sm">
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Standard</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Cat's Eye</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Alexandrite</label>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Color</h4>
                <div className="space-y-1 text-sm">
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Golden</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Yellow-Green</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Green</label>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Product Grid - Modern Gem Tiles */}
        <div className="py-6">
          <div className={`grid ${viewMode === "grid" ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5" : "grid-cols-1"} gap-4`}>
            {ceylonChrysoBeryls.map((chrysoberyl) => (
              <div 
                key={chrysoberyl.id} 
                className={`gem-tile ${viewMode === "list" ? "flex" : ""}`}
                data-testid={`gem-card-${chrysoberyl.id}`}
              >
                {viewMode === "grid" ? (
                  // Grid View - Large Image Display Layout
                  <>
                    {/* Large Image Section */}
                    <div className="gem-tile-image-container">
                      <img 
                        src={chrysoberyl.image} 
                        alt={chrysoberyl.name}
                        className="gem-tile-image"
                      />
                    </div>
                    
                    {/* Typography Below Image */}
                    <div className="p-2">
                      {/* Gem Title */}
                      <h3 className="font-semibold text-gray-900 text-sm mb-2 leading-tight">
                        Ceylon Chrysoberyl - {chrysoberyl.carat} cts
                      </h3>
                      
                      {/* Price */}
                      <div className="mb-2">
                        <span className="text-lg font-bold text-gray-900">
                          {chrysoberyl.price}
                        </span>
                      </div>
                      
                      {/* Size & Origin */}
                      <div className="space-y-1 mb-3 text-xs text-gray-600">
                        <div>11.90 x 9.70 x 5.00 mm</div>
                        <div>{t('common.natural')} Ceylon</div>
                      </div>
                      
                      {/* Button Bar */}
                      <div className="space-y-2">
                        <button 
                          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2 px-3 rounded transition-all duration-200 hover:shadow-md text-xs"
                          data-testid={`buy-now-${chrysoberyl.id}`}
                        >
                          {t('common.buyNow')}
                        </button>
                        <button 
                          className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-3 rounded transition-all duration-200 hover:shadow-sm text-xs border border-gray-300"
                          data-testid={`add-cart-${chrysoberyl.id}`}
                        >
                          {t('common.addToCart')}
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  // List View - Horizontal Layout
                  <div className="flex bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                    <div className="w-32 h-32 flex-shrink-0">
                      <img 
                        src={chrysoberyl.image} 
                        alt={chrysoberyl.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 p-4">
                      <h3 className="font-semibold text-gray-900 mb-2">
                        Ceylon Chrysoberyl - {chrysoberyl.carat} cts
                      </h3>
                      <div className="text-gray-600 text-sm mb-2">
                        11.90 x 9.70 x 5.00 mm • {t('common.natural')} Ceylon
                      </div>
                      <div className="text-lg font-bold text-gray-900 mb-3">
                        {chrysoberyl.price}
                      </div>
                      <div className="flex gap-2">
                        <button 
                          className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2 px-4 rounded text-sm"
                          data-testid={`buy-now-${chrysoberyl.id}`}
                        >
                          {t('common.buyNow')}
                        </button>
                        <button 
                          className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded text-sm border border-gray-300"
                          data-testid={`add-cart-${chrysoberyl.id}`}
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

        {/* Upload Section */}
        <div className="border-t border-gray-100 py-8">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Upload Your Ceylon Chrysoberyl Images</h3>
            <p className="text-gray-600 mb-6">Share your Ceylon Chrysoberyl collection with our community</p>
            <div className="bg-emerald-50 p-6 rounded-lg border border-emerald-200">
              <ObjectUploader
                onGetUploadParameters={handleGetUploadParameters}
                onComplete={handleUploadComplete}
                maxFileSize={10 * 1024 * 1024} // 10MB
                maxNumberOfFiles={5}
                buttonClassName="bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                <Upload className="h-4 w-4 mr-2" />
                Upload Ceylon Chrysoberyl Images
              </ObjectUploader>
              <p className="text-sm text-gray-600 mt-2">Upload up to 5 images (max 10MB each). Accepted formats: JPG, PNG, WebP</p>
            </div>
            
            {/* Display uploaded images */}
            {uploadedImages.length > 0 && (
              <div className="mt-8">
                <h4 className="text-md font-semibold text-gray-900 mb-4">Your Uploaded Images</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {uploadedImages.map((imagePath, index) => (
                    <div key={index} className="relative">
                      <img 
                        src={`https://storage.googleapis.com/${imagePath}`}
                        alt={`Uploaded chrysoberyl ${index + 1}`}
                        className="w-full h-32 object-cover rounded-lg border border-gray-200"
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