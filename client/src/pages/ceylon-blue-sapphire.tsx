import { Link } from "wouter";
import { Filter, Grid, List, ChevronDown, Upload } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { ObjectUploader } from "@/components/ObjectUploader";
import type { UploadResult } from "@uppy/core";
import { useToast } from "@/hooks/use-toast";
import { ImageViewer } from "@/components/ImageViewer";
import ceylonSapphireImage from "@assets/Obrazek_04.12.2022_v_21.04_1755801061035.webp";
import padparadschaSapphireImage from "@assets/pad-sap_1756208350600.webp";
import pinkSapphireImage from "@assets/pink-saper_1756208607238.webp";
import newPadparadschaSapphireImage from "@assets/pad sppier_1756208632079.webp";
import yellowSapphireImage from "@assets/ChatGPT Image Aug 26, 2025, 05_17_31 PM_1756208975034.webp";
import greenSapphireImage from "@assets/ChatGPT Image Aug 26, 2025, 05_21_37 PM_1756209136604.webp";
import colorMixSapphireImage from "@assets/ILA5476_171_1756209297628.webp";
import royalBlueSapphireImage from "@assets/royal-blue-1_1756209370562.webp";

// Featured Sapphire Gallery Images
import royalBlueTileImage from "@assets/royal-blue-sapphire_1759931541545.webp";
import cornflowerBlueTileImage from "@assets/Cornflower Blue shppier_1759931560219.webp";
import peacockSapphireTileImage from "@assets/Peacock Sapphire_1759931569596.webp";
import tealSapphireTileImage from "@assets/Teal Blue Sapphire_1759931685181.webp";
import deepBlueTileImage from "@assets/Deep Blue Sapphire_1759931695013.webp";
import newCeylonSapphire from "@assets/2_1756262879295.jpg";
import ceylonSapphire312 from "@assets/1_1756264596817.jpg";
import ceylonSapphire187 from "@assets/17_1756264633843.jpg";
import ceylonSapphire423 from "@assets/25_1756264666907.jpg";
import ceylonPinkSapphire from "@assets/pink spapier_1756292656874.webp";
import ceylonPinkSapphire567 from "@assets/20276cd7-a5ed-4148-a456-ef11508a07be_1756293012208.webp";
import ceylonSapphire155 from "@assets/ceylon-blue-sapphire-1.55ct.png";
import newCeylonBlueSapphire567 from "@assets/ceylon-blue-sapphire-5.67ct.webp";
import ceylonBlueSapphire298 from "@assets/b_s_main_1759932121598.webp";
import ceylonBlueSapphire345 from "@assets/ceylon-blue-sapphire-3.45ct.png";
import mainCeylonSapphireImage from "@assets/0cfbcfde-5431-42b5-a64e-5ab7d2ba7809 (1)_1758127596723.webp";

// Sample Ceylon Blue Sapphire variants
const ceylonSapphires = [
  { id: 1, name: "Ceylon Blue Sapphire - 2.05 cts", carat: "2.05", image: newCeylonSapphire, price: "$11,813.36" },
  { id: 2, name: "Ceylon Blue Sapphire - 3.12 cts", carat: "3.12", image: ceylonSapphire312, price: "$22,719.36" },
  { id: 3, name: "Ceylon Blue Sapphire - 1.87 cts", carat: "1.87", image: ceylonSapphire187, price: "$19,936.57" },
  { id: 4, name: "Ceylon Blue Sapphire - 4.23 cts", carat: "4.23", image: ceylonSapphire423, price: "$18,886.92" },
  { id: 5, name: "Ceylon Blue Sapphire - 2.98 cts", carat: "2.98", image: ceylonBlueSapphire298, price: "Ask for Price" },
  { id: 6, name: "Ceylon Blue Sapphire - 5.67 cts", carat: "5.67", image: newCeylonBlueSapphire567, price: "$19,166.92" },
  { id: 7, name: "Ceylon Blue Sapphire - 1.55 cts", carat: "1.55", image: ceylonSapphire155, price: "$7,303.50" },
  { id: 8, name: "Ceylon Blue Sapphire - 3.45 cts", carat: "3.45", image: ceylonBlueSapphire345, price: "$13,682.48" },
];

export default function CeylonBlueSapphire() {
  const { t } = useTranslation();
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);
  const [hoveredElement, setHoveredElement] = useState<HTMLElement | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const hoverTimerRef = useRef<NodeJS.Timeout | null>(null);
  const { toast } = useToast();

  // Detect mobile devices
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleProductHover = (productId: number, element: HTMLElement) => {
    if (isMobile) return; // Don't show on hover for mobile
    
    // Clear any existing timer
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
    }
    
    // Set a small delay before showing viewer
    hoverTimerRef.current = setTimeout(() => {
      setHoveredProduct(productId);
      setHoveredElement(element);
    }, 300);
  };

  const handleProductLeave = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
    }
    setHoveredProduct(null);
    setHoveredElement(null);
  };

  const handleProductClick = (e: React.MouseEvent, productId: number, element: HTMLElement) => {
    if (isMobile) {
      e.preventDefault();
      setHoveredProduct(productId);
      setHoveredElement(element);
    }
  };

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
            <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
            <span className="text-gray-400">›</span>
            <span className="hover:text-blue-600 transition-colors cursor-pointer">Ceylon Gemstones</span>
            <span className="text-gray-400">›</span>
            <span className="text-gray-900 font-medium">Ceylon Blue Sapphire</span>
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
                src={mainCeylonSapphireImage} 
                alt="Ceylon Blue Sapphire - 2.50 - 15.00 ct"
                style={{ width: '100%', maxWidth: '500px', borderRadius: '10px', marginBottom: '20px' }}
              />
              <div className="space-y-4 mt-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  The island nation of Sri Lanka, historically known as Ceylon, has been the world's premier source of fine sapphires for over 2,500 years. Located in the Indian Ocean, this tropical paradise sits atop some of the richest gemstone deposits on Earth, yielding sapphires of unparalleled beauty and exceptional quality.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Ceylon Blue Sapphires possess a unique crystalline structure that creates their distinctive brilliance and fire. Unlike sapphires from other regions, Ceylon stones exhibit exceptional transparency and a remarkable ability to reflect light, making them highly sought after by collectors and jewelry connoisseurs worldwide.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The mining process in Sri Lanka follows ancient techniques passed down through generations, combined with modern sustainable practices. Local miners carefully extract these precious gems from alluvial deposits, ensuring minimal environmental impact while preserving the natural ecosystem of the gem-bearing regions.
                </p>
              </div>
            </div>

            {/* Right Column: Title and Description */}
            <div className="lg:w-1/2">
              <h2 className="sosna-education-title text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
                Ceylon Blue Sapphire – Natural
              </h2>
              <h4 className="sosna-education-subtitle text-lg md:text-xl font-semibold text-gray-700 mb-6">
                Premium quality natural Ceylon Blue Sapphire from Sri Lanka
              </h4>
              <div className="sosna-education-content space-y-4">
                <p className="text-gray-700 leading-relaxed text-justify">
                  Each Ceylon Blue Sapphire undergoes meticulous evaluation by certified gemologists who assess color saturation, clarity, cut precision, and carat weight. Only stones meeting the highest standards receive certification, ensuring authenticity and investment-grade quality for discerning collectors.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The cutting and polishing of Ceylon sapphires requires exceptional skill and precision. Master craftsmen in Sri Lanka employ traditional techniques refined over centuries, carefully orienting each stone to maximize its natural beauty and optical properties, creating gems that exhibit superior brilliance and scintillation.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  European markets particularly value Ceylon Blue Sapphires for their rarity and provenance. These gems have adorned royal collections and prestigious jewelry houses across the continent, representing not only exceptional beauty but also a sound investment opportunity with strong historical appreciation in value.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  The natural formation process of Ceylon sapphires occurs deep within the Earth's crust over millions of years, creating their distinctive blue coloration through trace elements of titanium and iron. This geological heritage makes each stone truly unique, with no two sapphires sharing identical characteristics.
                </p>
              </div>
            </div>
          </div>

        </div>


        {/* Sapphire Types Section */}
        <div className="py-0 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-0 pt-2">
              <h2 className="sosna-education-heading text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Sapphire by Color
              </h2>
            </div>
            
            {/* Single Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={ceylonSapphireImage}
                  alt="Blue Sapphire"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Blue Sapphire</h4>
              </div>

              <div className="text-center">
                <img 
                  src={pinkSapphireImage}
                  alt="Pink Sapphire"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Pink Sapphire</h4>
              </div>

              <div className="text-center">
                <img 
                  src={newPadparadschaSapphireImage}
                  alt="Padparadscha Sapphire"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Padparadscha Sapphire</h4>
              </div>

              <div className="text-center">
                <img 
                  src={yellowSapphireImage}
                  alt="Yellow Sapphire"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Yellow Sapphire</h4>
              </div>

              <div className="text-center">
                <img 
                  src={greenSapphireImage}
                  alt="Green Sapphire"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Green Sapphire</h4>
              </div>

              <div className="text-center">
                <img 
                  src={colorMixSapphireImage}
                  alt="Color Mix Sapphire"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Color Mix Sapphire</h4>
              </div>

            </div>
          </div>
        </div>

        {/* Featured Sapphire Gallery Section */}
        <div className="py-12 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Featured Ceylon Blue Sapphires
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Discover our exquisite collection of premium Ceylon Blue Sapphires, each showcasing unique characteristics and exceptional beauty
              </p>
            </div>
            
            {/* Simple Line with Images */}
            <div className="flex flex-wrap justify-center gap-6">
              
              <div className="text-center">
                <img 
                  src={royalBlueTileImage}
                  alt="Royal Blue Sapphire"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Royal Blue Sapphire</h4>
              </div>

              <div className="text-center">
                <img 
                  src={cornflowerBlueTileImage}
                  alt="Cornflower Blue"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Cornflower Blue</h4>
              </div>

              <div className="text-center">
                <img 
                  src={peacockSapphireTileImage}
                  alt="Peacock Sapphire"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Peacock Sapphire</h4>
              </div>

              <div className="text-center">
                <img 
                  src={tealSapphireTileImage}
                  alt="Teal Blue Sapphire"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Teal Blue Sapphire</h4>
              </div>

              <div className="text-center">
                <img 
                  src={deepBlueTileImage}
                  alt="Deep Blue Sapphire"
                  className="w-20 h-20 object-cover rounded-lg mb-2 mx-auto"
                />
                <h4 className="sosna-education-content text-sm font-bold text-gray-900">Deep Blue Sapphire</h4>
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
                  className="appearance-none bg-white border border-gray-300 rounded-md px-3 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                className={`p-2 ${viewMode === "list" ? "bg-blue-500 text-white" : "text-gray-600 hover:text-gray-900"}`}
                data-testid="view-list"
              >
                <List className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 ${viewMode === "grid" ? "bg-blue-500 text-white" : "text-gray-600 hover:text-gray-900"}`}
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
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Loop Clean</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Eye Clean</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Minor Inclusions</label>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Treatment</h4>
                <div className="space-y-1 text-sm">
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Unheated</label>
                  <label className="flex items-center"><input type="checkbox" className="mr-2" />Heated</label>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Product Grid - Modern Gem Tiles */}
        <div className="py-6">
          <div className={`grid ${viewMode === "grid" ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5" : "grid-cols-1"} gap-4`}>
            {ceylonSapphires.map((sapphire) => (
              <Link 
                key={sapphire.id}
                href={`/gems/blue-sapphire/ceylon-blue-sapphire-${sapphire.carat.replace('.', '-')}-cts`}
                className={`gem-tile ${viewMode === "list" ? "flex" : ""} block hover:shadow-xl transition-shadow duration-200 cursor-pointer`}
                data-testid={`gem-card-${sapphire.id}`}
                onClick={(e) => handleProductClick(e, sapphire.id, e.currentTarget)}
              >
                {viewMode === "grid" ? (
                  // Grid View - Large Image Display Layout
                  <>
                    {/* Large Image Section */}
                    <div 
                      className="gem-tile-image-container"
                      onMouseEnter={(e) => handleProductHover(sapphire.id, e.currentTarget)}
                      onMouseLeave={handleProductLeave}
                      data-testid={`gem-image-container-${sapphire.id}`}
                    >
                      <img 
                        src={sapphire.image} 
                        alt={sapphire.name}
                        className="gem-tile-image"
                      />
                    </div>
                    
                    {/* Typography Below Image */}
                    <div className="p-2">
                      {/* Gem Title */}
                      <h3 className="font-semibold text-gray-900 text-sm mb-2 leading-tight">
                        Ceylon Blue Sapphire - {sapphire.carat} cts
                      </h3>
                      
                      {/* Price */}
                      <div className="mb-2">
                        <span className="text-lg font-bold text-gray-900">
                          ${(Math.random() * 20000 + 5000).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                        </span>
                      </div>
                      
                      {/* Size & Origin */}
                      <div className="space-y-1 mb-3 text-xs text-gray-600">
                        <div>11.90 x 9.70 x 5.00 mm</div>
                        <div>{t('common.unheated')} Ceylon</div>
                      </div>
                      
                      {/* Button Bar */}
                      <div className="space-y-2">
                        <button 
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-3 rounded transition-all duration-200 hover:shadow-md text-xs"
                          data-testid={`buy-now-${sapphire.id}`}
                        >
                          {t('common.buyNow')}
                        </button>
                        <button 
                          className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-3 rounded transition-all duration-200 hover:shadow-sm text-xs border border-gray-300"
                          data-testid={`add-cart-${sapphire.id}`}
                        >
                          {t('common.addToCart')}
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  // List View - Horizontal Layout with Large Image
                  <>
                    <div 
                      className="gem-tile-image-container-list"
                      onMouseEnter={(e) => handleProductHover(sapphire.id, e.currentTarget)}
                      onMouseLeave={handleProductLeave}
                      data-testid={`gem-image-container-${sapphire.id}`}
                    >
                      <img 
                        src={sapphire.image} 
                        alt={sapphire.name}
                        className="gem-tile-image-list"
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900 text-base mb-2">
                          Ceylon Blue Sapphire - {sapphire.carat} cts
                        </h3>
                        <div className="mb-2">
                          <span className="text-xl font-bold text-gray-900">
                            ${(Math.random() * 20000 + 5000).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                          </span>
                        </div>
                        <div className="space-y-1 mb-3 text-sm text-gray-600">
                          <div>11.90 x 9.70 x 5.00 mm</div>
                          <div>{t('common.unheated')} Ceylon</div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition-all duration-200 hover:shadow-md text-sm"
                          data-testid={`buy-now-${sapphire.id}`}
                        >
                          {t('common.buyNow')}
                        </button>
                        <button 
                          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded transition-all duration-200 hover:shadow-sm text-sm border border-gray-300"
                          data-testid={`add-cart-${sapphire.id}`}
                        >
                          {t('common.addToCart')}
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </Link>
            ))}
          </div>
        </div>

        {/* Gem Image Upload Section */}
        <div className="border-t border-gray-200 mt-12 pt-8">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 mb-8">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Add Your Sapphire to the Showcase</h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Upload high-quality images of your Ceylon Blue Sapphires to showcase them in our professional gallery. 
                Share your precious gemstones with fellow collectors and enthusiasts.
              </p>
              
              <div className="flex justify-center">
                <ObjectUploader
                  maxNumberOfFiles={1}
                  maxFileSize={10485760} // 10MB
                  onGetUploadParameters={handleGetUploadParameters}
                  onComplete={handleUploadComplete}
                  buttonClassName="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg transition-all duration-200 hover:shadow-md flex items-center gap-2"
                >
                  <Upload size={20} />
                  Upload Sapphire Image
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
                      alt={`Uploaded sapphire ${index + 1}`}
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

      {/* Image Viewer */}
      {hoveredProduct !== null && hoveredElement && (
        <ImageViewer
          images={[ceylonSapphires.find(s => s.id === hoveredProduct)?.image || ""]}
          initialIndex={0}
          onClose={() => {
            setHoveredProduct(null);
            setHoveredElement(null);
          }}
          triggerElement={hoveredElement}
          isMobile={isMobile}
        />
      )}
    </div>
  );
}