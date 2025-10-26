import { useQuery } from "@tanstack/react-query";
import type { Gem, JewelryPiece } from "@shared/schema";
import { Link } from "wouter";
import HeroSlideshow from "@/components/hero-slideshow";
import JewelryShowcase from "@/components/jewelry-showcase";
import GemstoneShowcase from "@/components/gemstone-showcase";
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
    <div>
      <HeroSlideshow />
      <GemstoneShowcase />
      <JewelryShowcase />
      
      {/* Investment Gemstones Section */}
      <section id="investment" className="pt-4 pb-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="text-emerald font-semibold tracking-wide uppercase text-sm" data-testid="investment-category">
              Investment Gemstones
            </span>
            <h2 className="sosna-education-heading text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-6" data-testid="investment-title">
              Ceylon Sapphire, Ruby & Padparadscha
            </h2>
            <p className="sosna-education-content text-gray-600 max-w-3xl mx-auto leading-relaxed" data-testid="investment-description">
              Investment gemstones offer a <strong>unique way to preserve wealth</strong>, maintaining and 
              <strong className="text-gray-900"> steadily increasing in value over time</strong>. Among the <strong>most sought-after investment stones</strong> are 
              <strong className="text-gray-900"> Ceylon sapphire, ruby, and padparadscha</strong> – all prized for their beauty, rarity, and lasting worth 
              from the legendary Island of Gems.
            </p>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Ceylon Blue Sapphire */}
            <div className="bg-white rounded-2xl shadow-luxury p-6 hover:shadow-2xl transition-shadow duration-300 group">
              <div className="flex items-center mb-4">
                <div className="w-3 h-3 bg-sapphire rounded-full mr-3"></div>
                <h3 className="text-xl font-bold text-sapphire">Ceylon Blue Sapphire</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                A symbol of royal elegance, valued for its <strong>exceptional hardness and legendary cornflower blue color</strong>. 
                Rare specimens fetch record prices at international auctions.
              </p>
              <div className="flex justify-center">
                <img 
                  src="/attached_assets/royal-blue-sapphire_1759932121600.webp" 
                  alt="Ceylon Blue Sapphire — exquisite cornflower blue gemstone jewelry from Sri Lanka" 
                  className="w-full h-48 object-cover rounded-lg transform transition-transform duration-300 group-hover:scale-105"
                  data-testid="investment-sapphire-image"
                />
              </div>
            </div>

            {/* Ceylon Ruby */}
            <div className="bg-white rounded-2xl shadow-luxury p-6 hover:shadow-2xl transition-shadow duration-300 group">
              <div className="flex items-center mb-4">
                <div className="w-3 h-3 bg-ruby rounded-full mr-3"></div>
                <h3 className="text-xl font-bold text-ruby">Ceylon Ruby</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                A gemstone of passion and luxury, its <strong>pristine clarity and vibrant red hue</strong> make it a highly 
                desirable investment from the Island of Gems.
              </p>
              <div className="flex justify-center">
                <img 
                  src="/attached_assets/Cornflower Blue shppier_1759932121599.webp" 
                  alt="Ceylon Ruby — vibrant red gemstone jewelry with elegant luxury design" 
                  className="w-full h-48 object-cover rounded-lg transform transition-transform duration-300 group-hover:scale-105"
                  data-testid="investment-ruby-image"
                />
              </div>
            </div>

            {/* Padparadscha Sapphire */}
            <div className="bg-white rounded-2xl shadow-luxury p-6 hover:shadow-2xl transition-shadow duration-300 group">
              <div className="flex items-center mb-4">
                <div className="w-3 h-3 bg-gold rounded-full mr-3"></div>
                <h3 className="text-xl font-bold text-gold">Padparadscha Sapphire</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                The <strong>rarest of all sapphires</strong>, its unique lotus blossom color and Ceylon origin make it the 
                <strong> crown jewel of collectors worldwide</strong>.
              </p>
              <div className="flex justify-center">
                <img 
                  src="/attached_assets/Blue_shppier_1759932121599.webp" 
                  alt="Padparadscha Sapphire — rare lotus blossom colored gemstone jewelry from Sri Lanka" 
                  className="w-full h-48 object-cover rounded-lg transform transition-transform duration-300 group-hover:scale-105"
                  data-testid="investment-padparadscha-image"
                />
              </div>
            </div>
          </div>

          {/* Bottom Description and CTA */}
          <div className="text-center max-w-4xl mx-auto">
            <p className="sosna-education-content text-gray-700 mb-8 leading-relaxed">
              Each of these gemstones is a <strong>unique natural treasure</strong> from Sri Lanka's ancient gem-bearing gravels, 
              combining unmatched beauty with <strong>long-term investment security</strong> and European market appreciation.
            </p>
            
            <a 
              href="#contact" 
              className="inline-block bg-emerald hover:bg-green-700 text-white px-10 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl"
              data-testid="investment-cta"
            >
              Shop Investment Gemstones
            </a>
          </div>
        </div>
      </section>

      {/* The Island of Gems Heritage Section */}
      <section className="py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div>
            <img 
              src="/attached_assets/island-of-gems-heritage.webp" 
              alt="The Island of Gems Heritage - Ceylon Gemstones Collection" 
              className="w-full rounded-2xl shadow-luxury"
              data-testid="heritage-image"
            />
          </div>
          
          <div className="text-center mt-8">
            <a 
              href="#contact" 
              className="inline-block bg-gold hover:bg-gold-dark text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-gem"
              data-testid="heritage-cta"
            >
              Schedule Expert Consultation
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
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
                src="/attached_assets/Gemini_Generated_Image_2j2g22j2g22j2g22_1759217567368.webp" 
                alt="Certified Ceylon Gems with GIA Certificates" 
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
                src="/attached_assets/Gemini_Generated_Image_b2q1bgb2q1bgb2q1_1759217935928.webp" 
                alt="Master Artisan Crafting Luxury Jewelry" 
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
                src="/attached_assets/Gemini_Generated_Image_ftvua9ftvua9ftvu_1759218130845.webp" 
                alt="Investment Grade Ceylon Gems with Appreciation Chart" 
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
                src="/attached_assets/unnamed (7)_1759272240347.webp" 
                alt="Traditional Sri Lankan Gem Mining Community" 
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
                <span className="text-gold">Manidara</span>
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed" data-testid="footer-description">
                Authentic Sri Lankan gemstones and luxury jewelry for discerning European collectors. 
                From the legendary Island of Gems to your collection.
              </p>
              <div className="flex space-x-4">
                <a href="https://www.facebook.com/profile.php?id=61578767701038" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gold transition-colors duration-200" data-testid="social-facebook">
                  <Facebook className="h-6 w-6" />
                </a>
                <a href="https://www.instagram.com/manidara.official/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gold transition-colors duration-200" data-testid="social-instagram">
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
                <li>
                  <Link href="/gemstones" className="text-gray-300 hover:text-gold transition-all duration-200 hover:translate-x-1 inline-block" data-testid="footer-link-gemstones">
                    Gemstones
                  </Link>
                </li>
                <li>
                  <Link href="/gemstones/ceylon-blue-sapphire" className="text-gray-300 hover:text-gold transition-all duration-200 hover:translate-x-1 inline-block" data-testid="footer-link-sapphire">
                    Ceylon Blue Sapphire
                  </Link>
                </li>
                <li>
                  <Link href="/gemstones/padparadscha-sapphire" className="text-gray-300 hover:text-gold transition-all duration-200 hover:translate-x-1 inline-block" data-testid="footer-link-padparadscha">
                    Padparadscha Sapphire
                  </Link>
                </li>
                <li>
                  <Link href="/gemstones/ceylon-ruby" className="text-gray-300 hover:text-gold transition-all duration-200 hover:translate-x-1 inline-block" data-testid="footer-link-ruby">
                    Ceylon Ruby
                  </Link>
                </li>
                <li>
                  <Link href="/gemstones/cats-eye" className="text-gray-300 hover:text-gold transition-all duration-200 hover:translate-x-1 inline-block" data-testid="footer-link-cats-eye">
                    Cat's Eye
                  </Link>
                </li>
                <li>
                  <Link href="/gemstones/star-sapphire" className="text-gray-300 hover:text-gold transition-all duration-200 hover:translate-x-1 inline-block" data-testid="footer-link-star-sapphire">
                    Star Sapphire
                  </Link>
                </li>
              </ul>
            </div>
            
            {/* Services */}
            <div>
              <h4 className="text-lg font-semibold mb-4" data-testid="footer-services-title">Services</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/services" className="text-gray-300 hover:text-gold transition-all duration-200 hover:translate-x-1 inline-block" data-testid="footer-link-services">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/services/investment-consultation" className="text-gray-300 hover:text-gold transition-all duration-200 hover:translate-x-1 inline-block" data-testid="footer-link-consultation">
                    Investment Consultation
                  </Link>
                </li>
                <li>
                  <Link href="/services/custom-jewelry" className="text-gray-300 hover:text-gold transition-all duration-200 hover:translate-x-1 inline-block" data-testid="footer-link-custom">
                    Custom Jewelry
                  </Link>
                </li>
                <li>
                  <Link href="/services/gem-authentication" className="text-gray-300 hover:text-gold transition-all duration-200 hover:translate-x-1 inline-block" data-testid="footer-link-authentication">
                    Gem Authentication
                  </Link>
                </li>
                <li>
                  <Link href="/services/appraisal-services" className="text-gray-300 hover:text-gold transition-all duration-200 hover:translate-x-1 inline-block" data-testid="footer-link-appraisal">
                    Appraisal Services
                  </Link>
                </li>
                <li>
                  <Link href="/services/collection-management" className="text-gray-300 hover:text-gold transition-all duration-200 hover:translate-x-1 inline-block" data-testid="footer-link-collection">
                    Collection Management
                  </Link>
                </li>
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
                © 2024 Manidara. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
