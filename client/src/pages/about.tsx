import { Gem, Award, Globe, Heart, Shield, Sparkles, Users, Eye, Palette, Check } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative h-[60vh] overflow-hidden">
        <img 
          src="/attached_assets/ChatGPT Image Oct 1, 2025, 05_25_30 AM_1759276566806.webp" 
          alt="About Manidara - Ceylon Gems Heritage" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-sapphire/80 via-emerald/70 to-gold/60"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6" data-testid="about-title">
              About Us
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto text-white/95" data-testid="about-subtitle">
              Sri Lankan Heritage, Global Excellence
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Who We Are Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <h2 className="text-4xl font-serif font-bold text-charcoal mb-6" data-testid="about-who-we-are-title">
              Who We Are
            </h2>
            <p className="text-lg text-navy mb-6 leading-relaxed" data-testid="about-who-we-are-description1">
              <strong className="text-gold">Manidara</strong> is a proud brand under <strong>Luminous Nexus (Pvt) Ltd</strong>, based in Sri Lanka — the island world-famous for its natural gemstones and fine craftsmanship.
            </p>
            <p className="text-lg text-navy mb-6 leading-relaxed" data-testid="about-who-we-are-description2">
              We are dedicated to bringing the rich heritage of Sri Lankan gems and jewelry to global customers with honesty, passion, and elegance.
            </p>
            <div className="flex items-start space-x-3 mb-4">
              <Check className="w-6 h-6 text-emerald mt-1 flex-shrink-0" />
              <p className="text-navy">Authentic Sri Lankan gemstones from the Island of Gems</p>
            </div>
            <div className="flex items-start space-x-3 mb-4">
              <Check className="w-6 h-6 text-emerald mt-1 flex-shrink-0" />
              <p className="text-navy">Expert craftsmanship passed down through generations</p>
            </div>
            <div className="flex items-start space-x-3">
              <Check className="w-6 h-6 text-emerald mt-1 flex-shrink-0" />
              <p className="text-navy">Direct sourcing ensuring fair prices and quality</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="relative overflow-hidden rounded-2xl shadow-luxury group">
              <img 
                src="/attached_assets/Brilliant Blue Sapphire Close-Up_1758637238472.webp" 
                alt="Ceylon Blue Sapphire" 
                className="w-full h-64 object-cover transform transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sapphire/80 to-transparent flex items-end p-4">
                <p className="text-white font-semibold">Ceylon Blue Sapphire</p>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl shadow-luxury group">
              <img 
                src="/attached_assets/Radiant Ruby and Diamond Elegance_1756082470018.png" 
                alt="Ceylon Ruby Collection" 
                className="w-full h-64 object-cover transform transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ruby/80 to-transparent flex items-end p-4">
                <p className="text-white font-semibold">Ceylon Ruby</p>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl shadow-luxury group col-span-2">
              <img 
                src="/attached_assets/Elegant Pink Gemstone Jewelry Set_1756058285935.png" 
                alt="Padparadscha Collection" 
                className="w-full h-48 object-cover transform transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gold/80 to-transparent flex items-end p-4">
                <p className="text-white font-semibold">Padparadscha Sapphire</p>
              </div>
            </div>
          </div>
        </div>

        {/* Our Vision Section */}
        <div className="bg-gradient-to-br from-ivory via-white to-pearl py-16 px-8 rounded-2xl shadow-luxury mb-24">
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-6">
              <Eye className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl font-serif font-bold text-charcoal mb-6" data-testid="about-vision-title">
              Our Vision
            </h2>
            <p className="text-xl text-navy max-w-4xl mx-auto leading-relaxed" data-testid="about-vision-description">
              To make luxury accessible — by offering premium-quality gems and jewelry at fair, affordable prices.
            </p>
          </div>
          
          <p className="text-lg text-navy text-center max-w-4xl mx-auto mb-12 leading-relaxed">
            We believe that beauty and brilliance should not be limited by price tags. Through direct connections between sellers and buyers, 
            we remove unnecessary middle parties, ensuring our customers receive genuine Sri Lankan craftsmanship at the best possible value.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md text-center transform transition-all duration-300 hover:scale-105 hover:shadow-luxury" data-testid="about-value-craftsmanship">
              <div className="w-16 h-16 bg-emerald rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-serif font-bold text-charcoal mb-3">
                Expert Craftsmanship
              </h3>
              <p className="text-navy leading-relaxed">
                Generations of Sri Lankan artisans mastering the art of gem cutting and jewelry design
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md text-center transform transition-all duration-300 hover:scale-105 hover:shadow-luxury" data-testid="about-value-authenticity">
              <div className="w-16 h-16 bg-sapphire rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-serif font-bold text-charcoal mb-3">
                100% Authenticity
              </h3>
              <p className="text-navy leading-relaxed">
                Genuine Sri Lankan gems sourced directly from the legendary Island of Gems
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md text-center transform transition-all duration-300 hover:scale-105 hover:shadow-luxury" data-testid="about-value-fair-pricing">
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-serif font-bold text-charcoal mb-3">
                Fair Value
              </h3>
              <p className="text-navy leading-relaxed">
                Direct connections eliminating middlemen for the best possible pricing
              </p>
            </div>
          </div>
        </div>

        {/* Our Craftsmanship Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="relative order-2 lg:order-1">
            <div className="rounded-2xl overflow-hidden shadow-luxury">
              <img 
                src="/attached_assets/Gemini_Generated_Image_b2q1bgb2q1bgb2q1_1759217935928.webp" 
                alt="Sri Lankan Artisan Craftsmanship" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="w-12 h-12 bg-emerald rounded-full flex items-center justify-center mb-6">
              <Palette className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-4xl font-serif font-bold text-charcoal mb-6" data-testid="about-craftsmanship-title">
              Our Craftsmanship
            </h2>
            <p className="text-lg text-navy mb-6 leading-relaxed" data-testid="about-craftsmanship-description">
              Each Manidara piece is designed and crafted by expert Sri Lankan artisans who have mastered the art of gem cutting and jewelry design through generations.
            </p>
            <p className="text-lg text-navy mb-6 leading-relaxed" data-testid="about-craftsmanship-description2">
              We take pride in blending traditional craftsmanship with modern elegance, creating jewelry that suits both timeless and contemporary styles.
            </p>
            <div className="bg-ivory p-6 rounded-xl border-l-4 border-emerald">
              <p className="text-navy italic leading-relaxed">
                "Every piece tells a story of heritage, skill, and passion — from the mines of Sri Lanka to the hands of master craftsmen, 
                and finally to you, our valued customer."
              </p>
            </div>
          </div>
        </div>

        {/* Customized Creations & Market Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
          <div className="bg-gradient-to-br from-sapphire/10 to-emerald/10 p-8 rounded-2xl shadow-md border border-sapphire/20">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-sapphire rounded-full flex items-center justify-center mr-4">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-serif font-bold text-charcoal" data-testid="about-customization-title">
                Customized Creations
              </h2>
            </div>
            <p className="text-lg text-navy leading-relaxed mb-6" data-testid="about-customization-description">
              We understand that jewelry is deeply personal. That's why Manidara offers custom gem and jewelry design services — 
              where customers can request unique creations crafted by our skilled Sri Lankan makers to match their personal taste and occasion.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <img 
                src="/attached_assets/IMG_8753_1756050526831.webp" 
                alt="Custom Ring Design" 
                className="w-full h-32 object-cover rounded-lg shadow-md"
              />
              <img 
                src="/attached_assets/Royal Blue Sparkle Pendant_1756051806792.png" 
                alt="Custom Pendant Design" 
                className="w-full h-32 object-cover rounded-lg shadow-md"
              />
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald/10 to-gold/10 p-8 rounded-2xl shadow-md border border-emerald/20">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-emerald rounded-full flex items-center justify-center mr-4">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-serif font-bold text-charcoal" data-testid="about-market-title">
                Our Market
              </h2>
            </div>
            <p className="text-lg text-navy leading-relaxed mb-6" data-testid="about-market-description">
              Manidara proudly serves clients worldwide, focusing mainly on the European market and other international regions that value authenticity, luxury, and craftsmanship.
            </p>
            <p className="text-lg text-navy leading-relaxed">
              From classic blue sapphires to rare padparadscha and handcrafted gold pieces, we deliver Sri Lanka's finest gems to your doorstep — with transparency, trust, and care.
            </p>
          </div>
        </div>

        {/* Heritage Showcase */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-charcoal mb-4">The Island of Gems</h2>
            <p className="text-lg text-navy max-w-3xl mx-auto">
              Sri Lanka, known as the "Island of Gems," has been a treasure trove of precious stones for over 2,500 years
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative overflow-hidden rounded-2xl shadow-luxury group">
              <img 
                src="/attached_assets/Gemini_Generated_Image_2j2g22j2g22j2g22_1759217567368.webp" 
                alt="Certified Ceylon Gems" 
                className="w-full h-64 object-cover transform transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent flex items-end p-6">
                <div>
                  <h3 className="text-white font-bold text-xl mb-2">Certified Quality</h3>
                  <p className="text-white/90 text-sm">GIA & SSEF Certified Gemstones</p>
                </div>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl shadow-luxury group">
              <img 
                src="/attached_assets/Gemini_Generated_Image_ftvua9ftvua9ftvu_1759218130845.webp" 
                alt="Investment Grade Gems" 
                className="w-full h-64 object-cover transform transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent flex items-end p-6">
                <div>
                  <h3 className="text-white font-bold text-xl mb-2">Investment Value</h3>
                  <p className="text-white/90 text-sm">Gems That Appreciate Over Time</p>
                </div>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl shadow-luxury group">
              <img 
                src="/attached_assets/unnamed (7)_1759272240347.webp" 
                alt="Ethical Sourcing" 
                className="w-full h-64 object-cover transform transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent flex items-end p-6">
                <div>
                  <h3 className="text-white font-bold text-xl mb-2">Ethical Sourcing</h3>
                  <p className="text-white/90 text-sm">Supporting Local Communities</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Our Promise Section */}
        <div className="relative overflow-hidden rounded-2xl shadow-luxury mb-20">
          <img 
            src="/attached_assets/Gemini_Generated_Image_vq8eo4vq8eo4vq8e_1759682337883.png" 
            alt="Our Promise - Manidara Ceylon Gems" 
            className="w-full h-96 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-navy/90 to-charcoal/95 flex items-center">
            <div className="max-w-4xl mx-auto px-8 text-center text-white">
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-charcoal" />
              </div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6" data-testid="about-promise-title">
                Our Promise
              </h2>
              <p className="text-xl text-white/95 leading-relaxed mb-6" data-testid="about-promise-description">
                At Luminous Nexus, we stand for quality, authenticity, and fair value.
              </p>
              <p className="text-xl text-white/95 leading-relaxed mb-8" data-testid="about-promise-description2">
                When you choose Manidara, you're not just purchasing jewelry — you're investing in a story of heritage, craftsmanship, and Sri Lankan pride.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="#contact" 
                  className="inline-block bg-gold hover:bg-yellow-600 text-charcoal px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-luxury"
                  data-testid="about-contact-cta"
                >
                  Contact Us
                </a>
                <a 
                  href="/" 
                  className="inline-block bg-white/10 hover:bg-white/20 text-white border-2 border-white/30 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300"
                  data-testid="about-explore-cta"
                >
                  Explore Our Collection
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Company Info */}
        <div className="text-center py-12 bg-gradient-to-r from-ivory via-white to-ivory rounded-xl">
          <div className="w-16 h-16 bg-gradient-to-br from-sapphire to-emerald rounded-full flex items-center justify-center mx-auto mb-4">
            <Gem className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-serif font-bold text-charcoal mb-3">Manidara</h3>
          <p className="text-navy text-lg mb-2" data-testid="about-company-info">
            A Proud Brand of Luminous Nexus (Pvt) Ltd
          </p>
          <p className="text-navy/70">
            Sri Lanka — The Island of Gems
          </p>
        </div>
      </div>
    </div>
  );
}
