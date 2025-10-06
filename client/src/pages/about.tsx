import { Gem, Award, Globe, Heart, Shield, Sparkles, Users, Eye, Palette } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <div className="relative bg-gradient-to-br from-sapphire via-emerald to-gold text-white py-24">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-center" data-testid="about-title">
            About Us
          </h1>
          <p className="text-xl text-center max-w-3xl mx-auto text-white/90" data-testid="about-subtitle">
            Sri Lankan Heritage, Global Excellence
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Who We Are Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h2 className="text-4xl font-serif font-bold text-charcoal mb-6" data-testid="about-who-we-are-title">
              Who We Are
            </h2>
            <p className="text-lg text-navy mb-6 leading-relaxed" data-testid="about-who-we-are-description1">
              Manidara is a proud brand under <strong>Luminous Nexus (Pvt) Ltd</strong>, based in Sri Lanka — the island world-famous for its natural gemstones and fine craftsmanship.
            </p>
            <p className="text-lg text-navy leading-relaxed" data-testid="about-who-we-are-description2">
              We are dedicated to bringing the rich heritage of Sri Lankan gems and jewelry to global customers with honesty, passion, and elegance.
            </p>
          </div>
          
          <div className="relative">
            <div className="bg-gradient-to-br from-ivory to-pearl p-8 rounded-2xl shadow-luxury">
              <div className="aspect-square bg-white rounded-xl flex items-center justify-center shadow-inner">
                <Gem className="w-32 h-32 text-sapphire opacity-20" />
              </div>
            </div>
          </div>
        </div>

        {/* Our Vision & Values Cards */}
        <div className="bg-gradient-to-r from-ivory via-white to-ivory py-16 px-8 rounded-2xl shadow-luxury mb-20">
          <h2 className="text-4xl font-serif font-bold text-charcoal mb-6 text-center" data-testid="about-vision-title">
            Our Vision
          </h2>
          <p className="text-lg text-navy mb-12 text-center max-w-4xl mx-auto leading-relaxed" data-testid="about-vision-description">
            To make luxury accessible — by offering premium-quality gems and jewelry at fair, affordable prices.
            We believe that beauty and brilliance should not be limited by price tags. Through direct connections between sellers and buyers, 
            we remove unnecessary middle parties, ensuring our customers receive genuine Sri Lankan craftsmanship at the best possible value.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="text-center" data-testid="about-value-craftsmanship">
              <div className="w-16 h-16 bg-emerald rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-charcoal mb-3">
                Expert Craftsmanship
              </h3>
              <p className="text-navy leading-relaxed">
                Generations of Sri Lankan artisans mastering the art of gem cutting and jewelry design
              </p>
            </div>

            <div className="text-center" data-testid="about-value-authenticity">
              <div className="w-16 h-16 bg-sapphire rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-charcoal mb-3">
                Authenticity
              </h3>
              <p className="text-navy leading-relaxed">
                100% genuine Sri Lankan gems sourced directly from the Island of Gems
              </p>
            </div>

            <div className="text-center" data-testid="about-value-fair-pricing">
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-charcoal mb-3">
                Fair Value
              </h3>
              <p className="text-navy leading-relaxed">
                Direct connections eliminating middlemen for the best possible pricing
              </p>
            </div>
          </div>
        </div>

        {/* Our Craftsmanship Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="relative order-2 lg:order-1">
            <div className="bg-gradient-to-br from-sapphire/10 to-emerald/10 p-8 rounded-2xl">
              <div className="aspect-square bg-white rounded-xl flex items-center justify-center shadow-inner">
                <Palette className="w-32 h-32 text-emerald opacity-20" />
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-4xl font-serif font-bold text-charcoal mb-6" data-testid="about-craftsmanship-title">
              Our Craftsmanship
            </h2>
            <p className="text-lg text-navy mb-6 leading-relaxed" data-testid="about-craftsmanship-description">
              Each Manidara piece is designed and crafted by expert Sri Lankan artisans who have mastered the art of gem cutting and jewelry design through generations.
            </p>
            <p className="text-lg text-navy leading-relaxed" data-testid="about-craftsmanship-description2">
              We take pride in blending traditional craftsmanship with modern elegance, creating jewelry that suits both timeless and contemporary styles.
            </p>
          </div>
        </div>

        {/* Customized Creations & Market Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div className="bg-gradient-to-br from-ivory to-pearl p-8 rounded-2xl shadow-luxury">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-sapphire rounded-full flex items-center justify-center mr-4">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-serif font-bold text-charcoal" data-testid="about-customization-title">
                Customized Creations
              </h2>
            </div>
            <p className="text-lg text-navy leading-relaxed" data-testid="about-customization-description">
              We understand that jewelry is deeply personal. That's why Manidara offers custom gem and jewelry design services — 
              where customers can request unique creations crafted by our skilled Sri Lankan makers to match their personal taste and occasion.
            </p>
          </div>

          <div className="bg-gradient-to-br from-ivory to-pearl p-8 rounded-2xl shadow-luxury">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-emerald rounded-full flex items-center justify-center mr-4">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-serif font-bold text-charcoal" data-testid="about-market-title">
                Our Market
              </h2>
            </div>
            <p className="text-lg text-navy leading-relaxed" data-testid="about-market-description">
              Manidara proudly serves clients worldwide, focusing mainly on the European market and other international regions that value authenticity, luxury, and craftsmanship. 
              From classic blue sapphires to rare padparadscha and handcrafted gold pieces, we deliver Sri Lanka's finest gems to your doorstep — with transparency, trust, and care.
            </p>
          </div>
        </div>

        {/* Our Promise Section */}
        <div className="bg-gradient-to-br from-charcoal to-navy text-white py-16 px-8 rounded-2xl shadow-luxury">
          <div className="text-center max-w-4xl mx-auto">
            <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-6">
              <Shield className="w-8 h-8 text-charcoal" />
            </div>
            <h2 className="text-4xl font-serif font-bold mb-6" data-testid="about-promise-title">
              Our Promise
            </h2>
            <p className="text-xl text-white/90 leading-relaxed mb-6" data-testid="about-promise-description">
              At Luminous Nexus, we stand for quality, authenticity, and fair value.
            </p>
            <p className="text-xl text-white/90 leading-relaxed mb-8" data-testid="about-promise-description2">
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

        <div className="mt-20 text-center">
          <p className="text-sm text-navy/70" data-testid="about-company-info">
            Manidara — A Proud Brand of Luminous Nexus (Pvt) Ltd, Sri Lanka
          </p>
        </div>
      </div>
    </div>
  );
}
