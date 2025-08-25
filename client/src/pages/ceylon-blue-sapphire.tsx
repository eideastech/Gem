import { Link } from "wouter";
import { Mail, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import ceylonSapphireImage from "@assets/Obrazek_04.12.2022_v_21.04_1755801061035.webp";

// Sample related gemstones for "More Gems" section
const relatedGems = [
  { id: 1, name: "Ceylon Ruby - 2.15 ct", image: ceylonSapphireImage, price: "Ask for Price" },
  { id: 2, name: "Ceylon Emerald - 1.89 ct", image: ceylonSapphireImage, price: "Ask for Price" },
  { id: 3, name: "Padparadscha - 3.47 ct", image: ceylonSapphireImage, price: "Ask for Price" },
  { id: 4, name: "Ceylon Star Sapphire - 4.12 ct", image: ceylonSapphireImage, price: "Ask for Price" },
  { id: 5, name: "Ceylon Alexandrite - 1.95 ct", image: ceylonSapphireImage, price: "Ask for Price" },
];

export default function CeylonBlueSapphire() {
  const [selectedImage, setSelectedImage] = useState(0);
  
  // Thumbnail images (using same image for demo)
  const thumbnails = [
    ceylonSapphireImage,
    ceylonSapphireImage,
    ceylonSapphireImage,
    ceylonSapphireImage
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb Navigation */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
            <span className="text-gray-400">›</span>
            <span className="hover:text-blue-600 transition-colors cursor-pointer">Ceylon Gemstones</span>
            <span className="text-gray-400">›</span>
            <span className="text-gray-900 font-medium">Ceylon Blue Sapphire</span>
          </nav>
        </div>
      </div>

      {/* Gem Highlight Header Section */}
      <section className="gem-highlight-header">
        <div className="container">
          <h1 className="gem-name">Ceylon Blue Sapphire – Natural</h1>
          <p className="gem-description">
            Premium quality natural Ceylon Blue Sapphire from Sri Lanka
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* More Gems Section */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">More Gems</h3>
          
          {/* Mobile: Horizontally Scrollable */}
          <div className="lg:hidden">
            <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
              {relatedGems.map((gem) => (
                <div 
                  key={gem.id} 
                  className="flex-shrink-0 w-48 bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm"
                >
                  <div className="aspect-square bg-gray-50 p-4">
                    <img 
                      src={gem.image} 
                      alt={gem.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="p-4">
                    <h4 className="font-medium text-gray-900 text-sm mb-2">{gem.name}</h4>
                    <p className="text-sm text-blue-600 font-medium">{gem.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop: Grid Layout */}
          <div className="hidden lg:grid lg:grid-cols-5 gap-4">
            {relatedGems.map((gem) => (
              <div 
                key={gem.id} 
                className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="aspect-square bg-gray-50 p-4">
                  <img 
                    src={gem.image} 
                    alt={gem.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="p-4">
                  <h4 className="font-medium text-gray-900 text-sm mb-2">{gem.name}</h4>
                  <p className="text-sm text-blue-600 font-medium">{gem.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          
          {/* Section 1: Hero Image + Gallery */}
          <div className="gem-hero">
            <div className="main-image mb-4">
              <img 
                src={thumbnails[selectedImage]} 
                alt="Ceylon Blue Sapphire"
                className="w-full max-w-md mx-auto rounded-lg border border-gray-200"
                data-testid="main-gem-image"
              />
            </div>
            <div className="thumbnail-gallery flex justify-center space-x-2">
              {thumbnails.map((thumb, index) => (
                <img 
                  key={index}
                  src={thumb}
                  alt={`Ceylon Blue Sapphire view ${index + 1}`}
                  className={`w-16 h-16 object-cover rounded cursor-pointer border-2 transition-colors ${
                    selectedImage === index ? 'border-blue-500' : 'border-gray-300'
                  }`}
                  onClick={() => setSelectedImage(index)}
                  data-testid={`thumbnail-${index}`}
                />
              ))}
            </div>
          </div>

          {/* Section 2: Product Info + Details */}
          <div className="space-y-6">

            {/* Section 3: Details Table */}
            <div className="bg-gray-50 rounded-lg p-4">
              <table className="gem-details w-full text-sm">
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="py-2 pr-4 font-medium text-gray-700">Product ID</td>
                    <td className="py-2 text-gray-900">PTL00091</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="py-2 pr-4 font-medium text-gray-700">Carat Weight</td>
                    <td className="py-2 text-gray-900">1.55ct</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="py-2 pr-4 font-medium text-gray-700">Type</td>
                    <td className="py-2 text-gray-900">Natural Sapphire</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="py-2 pr-4 font-medium text-gray-700">Color</td>
                    <td className="py-2 text-gray-900">Vivid Blue</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="py-2 pr-4 font-medium text-gray-700">Shape</td>
                    <td className="py-2 text-gray-900">Round</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="py-2 pr-4 font-medium text-gray-700">Cut</td>
                    <td className="py-2 text-gray-900">Faceted</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="py-2 pr-4 font-medium text-gray-700">Clarity</td>
                    <td className="py-2 text-gray-900">Loop Clean</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="py-2 pr-4 font-medium text-gray-700">Origin</td>
                    <td className="py-2 text-gray-900">Sri Lanka</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="py-2 pr-4 font-medium text-gray-700">Size</td>
                    <td className="py-2 text-gray-900">6.57mm x 6.57mm x 3.7mm</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4 font-medium text-gray-700">Birthstone Month</td>
                    <td className="py-2 text-gray-900">September</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Buy Button */}
            <button 
              className="btn-buy bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors w-full sm:w-auto"
              data-testid="btn-buy"
            >
              Ask for Price
            </button>

            {/* Section 4: Certification & Return Info */}
            <div className="cert-return bg-blue-50 rounded-lg p-4 space-y-2">
              <p className="text-sm">
                <strong className="text-gray-900">Certificate:</strong> 
                <span className="text-gray-700"> GLA50229 CGL GQB</span>
              </p>
              <p className="text-sm">
                <strong className="text-gray-900">Return Policy:</strong> 
                <span className="text-gray-700"> 14 days easy return with certificate and invoice.</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}