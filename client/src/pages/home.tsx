import { useQuery } from "@tanstack/react-query";
import type { Gem, JewelryPiece } from "@shared/schema";
import Navigation from "@/components/navigation";
import HeroSlideshow from "@/components/hero-slideshow";
import GemShowcase from "@/components/gem-showcase";
import CeylonGemsCabinet from "@/components/ceylon-gems-cabinet";
import ContactForm from "@/components/contact-form";
import { ArrowRight, Tag, Shield, Award, Truck, Facebook, Instagram, Linkedin } from "lucide-react";

export default function Home() {
  const { data: investmentGems } = useQuery<Gem[]>({
    queryKey: ['/api/gems/investment'],
  });

  const { data: jewelry } = useQuery<JewelryPiece[]>({
    queryKey: ['/api/jewelry'],
  });

  return (
    <div className="min-h-screen bg-pearl">
      <Navigation />
      <HeroSlideshow />
      <CeylonGemsCabinet />
      <GemShowcase />
      
      {/* Investment Gemstones Section */}
      <section id="investment" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Investment Gemstones Collection" 
                className="rounded-2xl shadow-luxury w-full"
                data-testid="investment-hero-image"
              />
            </div>
            <div>
              <span className="text-emerald font-semibold tracking-wide uppercase" data-testid="investment-category">
                Ceylon Sapphire, Ruby & Padparadscha
              </span>
              <h2 className="text-4xl font-serif font-bold text-charcoal mt-4 mb-6" data-testid="investment-title">
                Investment Gemstones
              </h2>
              <p className="text-lg text-navy mb-8 leading-relaxed" data-testid="investment-description">
                Investment gemstones offer a <strong>unique way to preserve wealth</strong>, maintaining and 
                <strong>steadily increasing in value over time</strong>. Among the <strong>most sought-after investment stones</strong> are 
                <strong>Ceylon sapphire, ruby, and padparadscha</strong> – all prized for their beauty, rarity, and lasting worth 
                from the legendary Island of Gems.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-sapphire rounded-full mt-2 mr-4 flex-shrink-0"></div>
                  <div>
                    <strong className="text-charcoal">Ceylon Blue Sapphire</strong> – A symbol of royal elegance, valued for its 
                    <strong>exceptional hardness and legendary cornflower blue color</strong>. Rare specimens fetch record prices at international auctions.
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-ruby rounded-full mt-2 mr-4 flex-shrink-0"></div>
                  <div>
                    <strong className="text-charcoal">Ceylon Ruby</strong> – A gemstone of passion and luxury, its 
                    <strong>pristine clarity and vibrant red hue</strong> make it a highly desirable investment from the Island of Gems.
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-gold rounded-full mt-2 mr-4 flex-shrink-0"></div>
                  <div>
                    <strong className="text-charcoal">Padparadscha Sapphire</strong> – The <strong>rarest of all sapphires</strong>, 
                    its unique lotus blossom color and Ceylon origin make it the <strong>crown jewel of collectors worldwide</strong>.
                  </div>
                </div>
              </div>
              
              <p className="text-navy mb-8">
                Each of these gemstones is a <strong>unique natural treasure</strong> from Sri Lanka's ancient gem-bearing gravels, 
                combining unmatched beauty with <strong>long-term investment security</strong> and European market appreciation.
              </p>
              
              <a 
                href="#contact" 
                className="inline-block bg-emerald hover:bg-green-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-gem"
                data-testid="investment-cta"
              >
                Shop Investment Gemstones
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Jewelry Collection Section */}
      <section id="jewelry" className="py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-charcoal mb-6" data-testid="jewelry-title">
              Exclusive Ceylon Jewelry
            </h2>
            <p className="text-xl text-navy max-w-3xl mx-auto" data-testid="jewelry-description">
              Each piece is a masterpiece of craftsmanship, featuring authentic Ceylon gemstones set in precious metals by master artisans.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {jewelry && jewelry.slice(0, 3).map((piece) => (
              <div 
                key={piece.id} 
                className="bg-white rounded-2xl shadow-gem hover:shadow-luxury transition-all duration-300 transform hover:-translate-y-1 overflow-hidden"
                data-testid={`jewelry-card-${piece.id}`}
              >
                <img 
                  src={piece.imageUrl} 
                  alt={piece.name}
                  className="w-full h-64 object-cover"
                  data-testid={`jewelry-image-${piece.id}`}
                />
                <div className="p-6">
                  <h3 className="text-xl font-serif font-bold text-charcoal mb-2" data-testid={`jewelry-name-${piece.id}`}>
                    {piece.name}
                  </h3>
                  <p className="text-sapphire font-semibold mb-2" data-testid={`jewelry-gemstone-${piece.id}`}>
                    {piece.gemstone}
                  </p>
                  <p className="text-navy text-sm mb-4" data-testid={`jewelry-metal-${piece.id}`}>
                    {piece.metal}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-charcoal" data-testid={`jewelry-price-${piece.id}`}>
                      €{parseFloat(piece.price).toLocaleString()}
                    </span>
                    <span className="text-sm text-emerald font-medium">
                      {piece.certifications[0]}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Custom Jewelry Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-20">
            <div>
              <span className="text-gold font-semibold tracking-wide uppercase">Bespoke Creations</span>
              <h3 className="text-4xl font-serif font-bold text-charcoal mt-4 mb-6" data-testid="custom-jewelry-title">
                Exclusive Custom Jewelry
              </h3>
              <p className="text-lg text-navy mb-8 leading-relaxed" data-testid="custom-jewelry-description">
                Choose the Ceylon gemstone that speaks to you, and we will craft a luxurious bespoke jewelry piece exclusively 
                for you. Whether you have your own vision or prefer one of our signature designs, our expert European artisans 
                ensure precise handcrafting and a flawless result.
              </p>
              <p className="text-lg text-charcoal font-medium mb-8">
                <strong>Your vision – our master craftsmanship.</strong> Turn your dream Ceylon jewelry into reality.
              </p>
              <a 
                href="#contact" 
                className="inline-block bg-gold hover:bg-gold-dark text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-gem"
                data-testid="custom-jewelry-cta"
              >
                Start Custom Design
              </a>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=700&h=500" 
                alt="Custom Ceylon Jewelry Design Process" 
                className="rounded-2xl shadow-luxury w-full"
                data-testid="custom-jewelry-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Ceylon Gems Educational Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <img 
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&h=600" 
            alt="Ceylon Gem Mining in Ratnapura" 
            className="w-full h-96 object-cover rounded-2xl shadow-luxury mb-16"
            data-testid="ceylon-heritage-image"
          />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-serif font-bold text-charcoal mb-6" data-testid="heritage-title">
                The Island of Gems Heritage
              </h2>
              <p className="text-lg text-navy mb-6 leading-relaxed" data-testid="heritage-description-1">
                Natural Sri Lankan gemstones are among the Earth's most beautiful and rarest treasures. For over 2,000 years, 
                the ancient island of Ceylon has been renowned as the <strong>"Ratna-Dweepa"</strong> or Island of Gems, 
                producing some of the world's finest sapphires, rubies, and rare gemstones.
              </p>
              <p className="text-lg text-navy mb-6 leading-relaxed" data-testid="heritage-description-2">
                Each stone is unique, shaped over millions of years through geological processes in the gem-rich gravels of Ratnapura, 
                giving Ceylon gems their extraordinary <strong>color, brilliance, and inner charm</strong>. From the legendary 
                cornflower blue of Ceylon sapphires to the rare lotus blossom hue of padparadscha, these gemstones captivate with 
                their diversity and timeless beauty.
              </p>
              <p className="text-lg text-navy mb-8 leading-relaxed" data-testid="heritage-description-3">
                European collectors particularly value Ceylon gems for their <strong>exceptional clarity, natural beauty, and ethical sourcing</strong>, 
                making them the perfect choice for both investment and luxury jewelry collections.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" 
                alt="Rough Ceylon Sapphires" 
                className="rounded-xl shadow-gem"
                data-testid="heritage-image-1"
              />
              <img 
                src="https://pixabay.com/get/g36e94a9c239b2da326521a9dc4ae82e0b0445ccaf026a9e24e81caaa2db23510575b14b6ad60ac159deac196a8ec61e86b6073d37bb10e202d4ddfca01751579_1280.jpg" 
                alt="Ceylon Gem Cutting Tools" 
                className="rounded-xl shadow-gem"
                data-testid="heritage-image-2"
              />
              <img 
                src="https://images.unsplash.com/photo-1544376664-80b17f09d399?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" 
                alt="Collection of Ceylon Gems" 
                className="rounded-xl shadow-gem"
                data-testid="heritage-image-3"
              />
              <img 
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" 
                alt="Ceylon Gem Expert" 
                className="rounded-xl shadow-gem"
                data-testid="heritage-image-4"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-charcoal mb-6" data-testid="why-choose-title">
              Why European Collectors Choose Us
            </h2>
            <p className="text-xl text-navy max-w-3xl mx-auto" data-testid="why-choose-description">
              Unmatched expertise, authentic Ceylon gems, and exceptional service for discerning European clientele.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center" data-testid="feature-authentic">
              <img 
                src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="Certified Ceylon Gems" 
                className="w-full h-48 object-cover rounded-2xl shadow-gem mb-6"
              />
              <h3 className="text-xl font-serif font-bold text-charcoal mb-4">100% Authentic Ceylon Gems</h3>
              <p className="text-navy">
                Every gemstone is sourced directly from Sri Lankan mines and certified by internationally recognized 
                laboratories including GIA & SSEF.
              </p>
            </div>
            
            <div className="text-center" data-testid="feature-standards">
              <img 
                src="https://images.unsplash.com/photo-1544376664-80b17f09d399?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="European Luxury Standards" 
                className="w-full h-48 object-cover rounded-2xl shadow-gem mb-6"
              />
              <h3 className="text-xl font-serif font-bold text-charcoal mb-4">European Luxury Standards</h3>
              <p className="text-navy">
                Our jewelry meets the highest European quality standards, crafted by master artisans using traditional 
                techniques and modern precision.
              </p>
            </div>
            
            <div className="text-center" data-testid="feature-investment">
              <img 
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="Investment Grade Gems" 
                className="w-full h-48 object-cover rounded-2xl shadow-gem mb-6"
              />
              <h3 className="text-xl font-serif font-bold text-charcoal mb-4">Proven Investment Value</h3>
              <p className="text-navy">
                Ceylon gems consistently appreciate in value, making them perfect for European collectors seeking both 
                beauty and investment security.
              </p>
            </div>
            
            <div className="text-center" data-testid="feature-ethical">
              <img 
                src="https://pixabay.com/get/g06e1a6772fc8f5b29d8cb4225db34afac7bd0d5a3c2116e4cde4667b41fe7b0b8332264c7669c1377d2690f97b48b8b09f19ecffa71e06093054fa24de12ce97_1280.jpg" 
                alt="Ethical Ceylon Gem Mining" 
                className="w-full h-48 object-cover rounded-2xl shadow-gem mb-6"
              />
              <h3 className="text-xl font-serif font-bold text-charcoal mb-4">Ethical & Sustainable</h3>
              <p className="text-navy">
                We support traditional mining communities in Sri Lanka, ensuring fair trade practices and sustainable 
                gem extraction methods.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ContactForm />

      {/* Footer */}
      <footer className="bg-charcoal text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-serif font-bold mb-4" data-testid="footer-logo">
                Ceylon Crown <span className="text-gold">Jewels</span>
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed" data-testid="footer-description">
                Authentic Sri Lankan gemstones and luxury jewelry for discerning European collectors. 
                From the legendary Island of Gems to your collection.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-gold transition-colors duration-200" data-testid="social-facebook">
                  <Facebook className="h-6 w-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-gold transition-colors duration-200" data-testid="social-instagram">
                  <Instagram className="h-6 w-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-gold transition-colors duration-200" data-testid="social-linkedin">
                  <Linkedin className="h-6 w-6" />
                </a>
              </div>
            </div>
            
            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4" data-testid="footer-gemstones-title">Gemstones</h4>
              <ul className="space-y-2">
                <li><a href="#gems" className="text-gray-300 hover:text-gold transition-colors duration-200" data-testid="footer-link-sapphire">Ceylon Blue Sapphire</a></li>
                <li><a href="#gems" className="text-gray-300 hover:text-gold transition-colors duration-200" data-testid="footer-link-padparadscha">Padparadscha Sapphire</a></li>
                <li><a href="#gems" className="text-gray-300 hover:text-gold transition-colors duration-200" data-testid="footer-link-ruby">Ceylon Ruby</a></li>
                <li><a href="#gems" className="text-gray-300 hover:text-gold transition-colors duration-200" data-testid="footer-link-cats-eye">Cat's Eye</a></li>
                <li><a href="#gems" className="text-gray-300 hover:text-gold transition-colors duration-200" data-testid="footer-link-star-sapphire">Star Sapphire</a></li>
              </ul>
            </div>
            
            {/* Services */}
            <div>
              <h4 className="text-lg font-semibold mb-4" data-testid="footer-services-title">Services</h4>
              <ul className="space-y-2">
                <li><a href="#contact" className="text-gray-300 hover:text-gold transition-colors duration-200" data-testid="footer-link-consultation">Investment Consultation</a></li>
                <li><a href="#jewelry" className="text-gray-300 hover:text-gold transition-colors duration-200" data-testid="footer-link-custom">Custom Jewelry</a></li>
                <li><a href="#contact" className="text-gray-300 hover:text-gold transition-colors duration-200" data-testid="footer-link-authentication">Gem Authentication</a></li>
                <li><a href="#contact" className="text-gray-300 hover:text-gold transition-colors duration-200" data-testid="footer-link-appraisal">Appraisal Services</a></li>
                <li><a href="#contact" className="text-gray-300 hover:text-gold transition-colors duration-200" data-testid="footer-link-collection">Collection Management</a></li>
              </ul>
            </div>
          </div>
          
          {/* Certifications */}
          <div className="border-t border-gray-700 pt-8 mt-12">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center space-x-8 mb-4 md:mb-0">
                <div className="text-center" data-testid="cert-gia">
                  <Tag className="h-8 w-8 text-gold mb-2 mx-auto" />
                  <p className="text-xs text-gray-400">GIA Certified</p>
                </div>
                <div className="text-center" data-testid="cert-ssef">
                  <Shield className="h-8 w-8 text-emerald mb-2 mx-auto" />
                  <p className="text-xs text-gray-400">SSEF Certified</p>
                </div>
                <div className="text-center" data-testid="cert-ethical">
                  <Award className="h-8 w-8 text-sapphire mb-2 mx-auto" />
                  <p className="text-xs text-gray-400">Ethical Sourcing</p>
                </div>
                <div className="text-center" data-testid="cert-shipping">
                  <Truck className="h-8 w-8 text-ruby mb-2 mx-auto" />
                  <p className="text-xs text-gray-400">EU Shipping</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm" data-testid="footer-copyright">
                © 2024 Ceylon Crown Jewels. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
