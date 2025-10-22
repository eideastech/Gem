import { Gem, Award, Globe, Heart, Shield, Sparkles, Users, Eye, Palette, Check } from "lucide-react";
import sriLankanCraftsmanship from "@assets/Gemini_Generated_Image_i0jlkri0jlkri0jl_1761157377387.webp";
import sriLankaIsland from "@assets/Gemini_Generated_Image_st9du0st9du0st9d_1761156584171.webp";
import customSapphireJewelry from "@assets/Gemini_Generated_Image_yqrqegyqrqegyqrq-new_1761159755934.webp";
import customRubyJewelry from "@assets/rubyfor home_1761160118512.webp";
import customBirthstoneRings from "@assets/Personalized_rings_with_birthstones_and_lab-grown_diamonds_in_yellow_gold._1761160127613.webp";
import manidaraShop from "@assets/manidaraShop_1761159188937.webp";
import worldwideDelivery from "@assets/stock_images/world_map_global_shi_64e40493.jpg";

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative h-[40vh] overflow-hidden">
        <img 
          src="/attached_assets/Gemini_Generated_Image_7zeq3e7zeq3e7zeq_1759819605994.webp" 
          alt="About Manidara - Ceylon Gems Heritage" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-sapphire/80 via-emerald/70 to-gold/60"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="about-title">
              About Us
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto text-white/95" data-testid="about-subtitle">
              Sri Lankan Heritage, Global Excellence
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Who We Are Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <div className="w-12 h-12 bg-gradient-to-br from-gold to-emerald rounded-full flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-4xl font-bold text-charcoal mb-6" data-testid="about-who-we-are-title">
              Who We Are
            </h2>
            <p className="text-lg text-navy mb-5 leading-relaxed" data-testid="about-who-we-are-description1">
              <strong className="text-gold">Manidara</strong> is a proud brand under <strong>Luminous Nexus (Pvt) Ltd</strong>, based in Sri Lanka — the island world-famous for its natural gemstones and fine craftsmanship.
            </p>
            <p className="text-lg text-navy mb-6 leading-relaxed" data-testid="about-who-we-are-description2">
              We are dedicated to bringing the rich heritage of Sri Lankan gems and jewelry to global customers with honesty, passion, and elegance.
            </p>
            
            <div className="space-y-4 bg-gradient-to-br from-ivory via-white to-pearl p-6 rounded-xl">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-emerald rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Check className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-charcoal mb-1">Authentic Sri Lankan Gemstones</h3>
                  <p className="text-navy text-sm">Direct from the legendary Island of Gems</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-sapphire rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Check className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-charcoal mb-1">Expert Craftsmanship</h3>
                  <p className="text-navy text-sm">Passed down through generations of skilled artisans</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Check className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-charcoal mb-1">Direct Sourcing</h3>
                  <p className="text-navy text-sm">Ensuring fair prices and exceptional quality</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 relative overflow-hidden rounded-xl shadow-lg group">
              <img 
                src={sriLankaIsland}
                alt="Sri Lanka - The Island of Gems" 
                className="w-full h-64 object-cover transform transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent flex items-end p-6">
                <div>
                  <h3 className="text-white font-bold text-xl mb-2">Sri Lanka</h3>
                  <p className="text-white/95 text-sm">The Island of Gems - Our Heritage Home</p>
                </div>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-xl shadow-md group">
              <img 
                src={sriLankanCraftsmanship}
                alt="Sri Lankan Gemstone Craftsmanship" 
                className="w-full h-48 object-cover transform transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald/80 to-transparent flex items-end p-4">
                <p className="text-white text-sm font-semibold">Traditional Mining</p>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-xl shadow-md group bg-gradient-to-br from-sapphire/20 to-emerald/20 flex items-center justify-center p-6">
              <div className="text-center">
                <div className="text-5xl font-bold text-charcoal mb-2">2,500+</div>
                <p className="text-navy font-medium">Years of Gemstone Heritage</p>
              </div>
            </div>
          </div>
        </div>

        {/* Our Vision Section */}
        <div className="bg-gradient-to-br from-ivory via-white to-pearl py-10 px-6 rounded-xl shadow-md mb-12">
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
              <Eye className="w-7 h-7 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-charcoal mb-4" data-testid="about-vision-title">
              Our Vision
            </h2>
            <p className="text-lg text-navy max-w-4xl mx-auto leading-relaxed" data-testid="about-vision-description">
              To make luxury accessible — by offering premium-quality gems and jewelry at fair, affordable prices.
            </p>
          </div>
          
          <p className="text-base text-navy text-center max-w-4xl mx-auto mb-8 leading-relaxed">
            We believe that beauty and brilliance should not be limited by price tags. Through direct connections between sellers and buyers, 
            we remove unnecessary middle parties, ensuring our customers receive genuine Sri Lankan craftsmanship at the best possible value.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm text-center transform transition-all duration-300 hover:scale-105 hover:shadow-md" data-testid="about-value-craftsmanship">
              <div className="w-14 h-14 bg-emerald rounded-full flex items-center justify-center mx-auto mb-3">
                <Award className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-lg font-bold text-charcoal mb-2">
                Expert Craftsmanship
              </h3>
              <p className="text-navy text-sm leading-relaxed">
                Generations of Sri Lankan artisans mastering the art of gem cutting and jewelry design
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm text-center transform transition-all duration-300 hover:scale-105 hover:shadow-md" data-testid="about-value-authenticity">
              <div className="w-14 h-14 bg-sapphire rounded-full flex items-center justify-center mx-auto mb-3">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-lg font-bold text-charcoal mb-2">
                100% Authenticity
              </h3>
              <p className="text-navy text-sm leading-relaxed">
                Genuine Sri Lankan gems sourced directly from the legendary Island of Gems
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm text-center transform transition-all duration-300 hover:scale-105 hover:shadow-md" data-testid="about-value-fair-pricing">
              <div className="w-14 h-14 bg-gold rounded-full flex items-center justify-center mx-auto mb-3">
                <Heart className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-lg font-bold text-charcoal mb-2">
                Fair Value
              </h3>
              <p className="text-navy text-sm leading-relaxed">
                Direct connections eliminating middlemen for the best possible pricing
              </p>
            </div>
          </div>
        </div>

        {/* Our Craftsmanship Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start mb-12">
          <div className="relative order-2 lg:order-1">
            <div className="rounded-xl overflow-hidden shadow-md">
              <img 
                src="/attached_assets/Gemini_Generated_Image_b2q1bgb2q1bgb2q1_1759217935928.webp" 
                alt="Sri Lankan Artisan Craftsmanship" 
                className="w-full h-64 object-cover"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="w-10 h-10 bg-emerald rounded-full flex items-center justify-center mb-4">
              <Palette className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-charcoal mb-4" data-testid="about-craftsmanship-title">
              Our Craftsmanship
            </h2>
            <p className="text-base text-navy mb-4 leading-relaxed" data-testid="about-craftsmanship-description">
              Each Manidara piece is designed and crafted by expert Sri Lankan artisans who have mastered the art of gem cutting and jewelry design through generations.
            </p>
            <p className="text-base text-navy mb-4 leading-relaxed" data-testid="about-craftsmanship-description2">
              We take pride in blending traditional craftsmanship with modern elegance, creating jewelry that suits both timeless and contemporary styles.
            </p>
            <div className="bg-ivory p-4 rounded-lg border-l-4 border-emerald">
              <p className="text-navy text-sm italic leading-relaxed">
                "Every piece tells a story of heritage, skill, and passion — from the mines of Sri Lanka to the hands of master craftsmen, 
                and finally to you, our valued customer."
              </p>
            </div>
          </div>
        </div>

        {/* Customized Creations & Market Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          <div className="bg-gradient-to-br from-sapphire/10 to-emerald/10 p-6 rounded-xl shadow-sm border border-sapphire/20 flex flex-col">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-sapphire rounded-full flex items-center justify-center mr-3">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-charcoal" data-testid="about-customization-title">
                Customized Creations
              </h2>
            </div>
            <p className="text-base text-navy leading-relaxed mb-4" data-testid="about-customization-description">
              We understand that jewelry is deeply personal. That's why Manidara offers custom gem and jewelry design services — 
              where customers can request unique creations crafted by our skilled Sri Lankan makers to match their personal taste and occasion.
            </p>
            
            {/* Featured Custom Design Image */}
            <div className="relative overflow-hidden rounded-lg shadow-md mb-4 group">
              <img 
                src={customSapphireJewelry}
                alt="Custom Blue Sapphire Jewelry Collection" 
                className="w-full h-48 object-cover transform transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sapphire/80 via-sapphire/20 to-transparent flex items-end p-4">
                <p className="text-white text-sm font-semibold">Bespoke Ceylon Sapphire Designs</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <img 
                src={customRubyJewelry}
                alt="Custom Ruby Jewelry" 
                className="w-full h-28 object-cover rounded-lg shadow-sm"
              />
              <img 
                src={customBirthstoneRings}
                alt="Personalized Birthstone Rings" 
                className="w-full h-28 object-cover rounded-lg shadow-sm"
              />
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald/10 to-gold/10 p-6 rounded-xl shadow-sm border border-emerald/20 flex flex-col">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-emerald rounded-full flex items-center justify-center mr-3">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-charcoal" data-testid="about-market-title">
                Our Market
              </h2>
            </div>
            <p className="text-base text-navy leading-relaxed mb-4" data-testid="about-market-description">
              Manidara proudly serves clients worldwide, focusing mainly on the European market and other international regions that value authenticity, luxury, and craftsmanship.
            </p>
            
            {/* Featured Market Image */}
            <div className="relative overflow-hidden rounded-lg shadow-md mb-4 group">
              <img 
                src={manidaraShop}
                alt="Manidara Jewelry Boutique" 
                className="w-full h-48 object-cover transform transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald/80 via-emerald/20 to-transparent flex items-end p-4">
                <p className="text-white text-sm font-semibold">Manidara Luxury Boutique</p>
              </div>
            </div>
            
            <p className="text-base text-navy leading-relaxed mb-4">
              From classic blue sapphires to rare padparadscha and handcrafted gold pieces, we deliver Sri Lanka's finest gems to your doorstep — with transparency, trust, and care.
            </p>
            
            {/* Worldwide Delivery Image */}
            <div className="relative overflow-hidden rounded-lg shadow-sm group">
              <img 
                src={worldwideDelivery}
                alt="Worldwide Delivery" 
                className="w-full h-24 object-cover transform transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-gold/80 via-gold/40 to-transparent flex items-center p-4">
                <p className="text-white text-sm font-semibold">Secure Worldwide Shipping</p>
              </div>
            </div>
          </div>
        </div>

        {/* Heritage Showcase */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-charcoal mb-3">The Island of Gems</h2>
            <p className="text-base text-navy max-w-3xl mx-auto">
              Sri Lanka, known as the "Island of Gems," has been a treasure trove of precious stones for over 2,500 years
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative overflow-hidden rounded-xl shadow-md group">
              <img 
                src="/attached_assets/Gemini_Generated_Image_2j2g22j2g22j2g22_1759217567368.webp" 
                alt="Certified Ceylon Gems" 
                className="w-full h-56 object-cover transform transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent flex items-end p-4">
                <div>
                  <h3 className="text-white font-bold text-lg mb-1">Certified Quality</h3>
                  <p className="text-white/90 text-sm">GIA & SSEF Certified Gemstones</p>
                </div>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-xl shadow-md group">
              <img 
                src="/attached_assets/Gemini_Generated_Image_ftvua9ftvua9ftvu_1759218130845.webp" 
                alt="Investment Grade Gems" 
                className="w-full h-56 object-cover transform transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent flex items-end p-4">
                <div>
                  <h3 className="text-white font-bold text-lg mb-1">Investment Value</h3>
                  <p className="text-white/90 text-sm">Gems That Appreciate Over Time</p>
                </div>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-xl shadow-md group">
              <img 
                src="/attached_assets/unnamed (7)_1759272240347.webp" 
                alt="Ethical Sourcing" 
                className="w-full h-56 object-cover transform transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent flex items-end p-4">
                <div>
                  <h3 className="text-white font-bold text-lg mb-1">Ethical Sourcing</h3>
                  <p className="text-white/90 text-sm">Supporting Local Communities</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Our Promise Section */}
        <div className="relative overflow-hidden rounded-xl shadow-md mb-12">
          <img 
            src="/attached_assets/Gemini_Generated_Image_vq8eo4vq8eo4vq8e_1759682337883.png" 
            alt="Our Promise - Manidara Ceylon Gems" 
            className="w-full h-80 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-navy/90 to-charcoal/95 flex items-center">
            <div className="max-w-4xl mx-auto px-6 text-center text-white">
              <div className="w-14 h-14 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-7 h-7 text-charcoal" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="about-promise-title">
                Our Promise
              </h2>
              <p className="text-lg text-white/95 leading-relaxed mb-4" data-testid="about-promise-description">
                At Luminous Nexus, we stand for quality, authenticity, and fair value.
              </p>
              <p className="text-lg text-white/95 leading-relaxed mb-6" data-testid="about-promise-description2">
                When you choose Manidara, you're not just purchasing jewelry — you're investing in a story of heritage, craftsmanship, and Sri Lankan pride.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a 
                  href="#contact" 
                  className="inline-block bg-gold hover:bg-yellow-600 text-charcoal px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-md"
                  data-testid="about-contact-cta"
                >
                  Contact Us
                </a>
                <a 
                  href="/" 
                  className="inline-block bg-white/10 hover:bg-white/20 text-white border-2 border-white/30 px-8 py-3 rounded-full font-semibold transition-all duration-300"
                  data-testid="about-explore-cta"
                >
                  Explore Our Collection
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Company Info */}
        <div className="text-center py-8 bg-gradient-to-r from-ivory via-white to-ivory rounded-xl">
          <div className="w-14 h-14 bg-gradient-to-br from-sapphire to-emerald rounded-full flex items-center justify-center mx-auto mb-3">
            <Gem className="w-7 h-7 text-white" />
          </div>
          <h3 className="text-xl font-bold text-charcoal mb-2">Manidara</h3>
          <p className="text-navy text-base mb-1" data-testid="about-company-info">
            A Proud Brand of Luminous Nexus (Pvt) Ltd
          </p>
          <p className="text-navy/70 text-sm">
            Sri Lanka — The Island of Gems
          </p>
        </div>
      </div>
    </div>
  );
}
