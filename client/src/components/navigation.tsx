import { useState } from "react";
import { Link } from "wouter";
import { ChevronDown, Menu, X } from "lucide-react";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isGemsDropdownOpen, setIsGemsDropdownOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="no-underline">
              <h1 className="text-2xl font-serif font-bold text-charcoal">
                Ceylon Crown <span className="text-gold">Jewels</span>
              </h1>
            </Link>
          </div>
          
          {/* Main Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <div 
              className="relative group"
              onMouseEnter={() => setIsGemsDropdownOpen(true)}
              onMouseLeave={() => setIsGemsDropdownOpen(false)}
            >
              <button 
                className="text-charcoal hover:text-sapphire font-medium transition-colors duration-200 flex items-center"
                data-testid="nav-gemstones"
              >
                Gemstones <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              <div className={`absolute top-full left-0 w-64 bg-white shadow-luxury rounded-lg transition-all duration-300 mt-2 ${isGemsDropdownOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                <div className="p-4">
                  <a href="#ceylon-gems" className="block px-4 py-2 text-charcoal hover:text-sapphire hover:bg-ivory rounded-md transition-colors" data-testid="nav-ceylon-cabinet">Ceylon Gems Cabinet</a>
                  <a href="#ceylon-gems" className="block px-4 py-2 text-charcoal hover:text-sapphire hover:bg-ivory rounded-md transition-colors" data-testid="nav-ceylon-sapphire">Ceylon Blue Sapphire</a>
                  <a href="#ceylon-gems" className="block px-4 py-2 text-charcoal hover:text-emerald hover:bg-ivory rounded-md transition-colors" data-testid="nav-padparadscha">Padparadscha Sapphire</a>
                  <a href="#ceylon-gems" className="block px-4 py-2 text-charcoal hover:text-ruby hover:bg-ivory rounded-md transition-colors" data-testid="nav-ceylon-ruby">Ceylon Ruby</a>
                  <a href="#ceylon-gems" className="block px-4 py-2 text-charcoal hover:text-gold hover:bg-ivory rounded-md transition-colors" data-testid="nav-cats-eye">Cat's Eye</a>
                  <a href="#ceylon-gems" className="block px-4 py-2 text-charcoal hover:text-sapphire hover:bg-ivory rounded-md transition-colors" data-testid="nav-star-sapphire">Star Sapphire</a>
                </div>
              </div>
            </div>
            <a href="#ceylon-gems" className="text-charcoal hover:text-emerald font-medium transition-colors duration-200" data-testid="nav-ceylon-gems">Ceylon Gems</a>
            <a href="#jewelry" className="text-charcoal hover:text-gold font-medium transition-colors duration-200" data-testid="nav-jewelry">Jewelry</a>
            <a href="#investment" className="text-charcoal hover:text-emerald font-medium transition-colors duration-200" data-testid="nav-investment">Investment</a>
            <a href="#about" className="text-charcoal hover:text-ruby font-medium transition-colors duration-200" data-testid="nav-about">About</a>
            <a href="#contact" className="bg-gold hover:bg-gold-dark text-white px-6 py-2 rounded-full font-medium transition-all duration-200 transform hover:scale-105" data-testid="nav-contact">Contact</a>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              className="text-charcoal hover:text-gold"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              data-testid="mobile-menu-toggle"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-4 py-2 space-y-1">
            <a href="#ceylon-gems" className="block px-4 py-2 text-charcoal hover:text-emerald" data-testid="mobile-nav-ceylon-gems">Ceylon Gems</a>
            <a href="#gems" className="block px-4 py-2 text-charcoal hover:text-sapphire" data-testid="mobile-nav-gemstones">All Gemstones</a>
            <a href="#jewelry" className="block px-4 py-2 text-charcoal hover:text-gold" data-testid="mobile-nav-jewelry">Jewelry</a>
            <a href="#investment" className="block px-4 py-2 text-charcoal hover:text-emerald" data-testid="mobile-nav-investment">Investment</a>
            <a href="#about" className="block px-4 py-2 text-charcoal hover:text-ruby" data-testid="mobile-nav-about">About</a>
            <a href="#contact" className="block px-4 py-2 text-charcoal hover:text-gold" data-testid="mobile-nav-contact">Contact</a>
          </div>
        </div>
      )}
    </nav>
  );
}
