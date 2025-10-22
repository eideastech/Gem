import { useState, useEffect } from "react";
import luxuryGemstoneJewelry from "@assets/main image1_1760546384534.webp";
import emeraldImage2 from "@assets/ChatGPT Image Aug 21, 2025, 11_37_40 PM_1755799986318.png";
import ceylonGemsHero from "@assets/Gemini_Generated_Image_hibeihhibeihhibe_1761153825023.webp";
import jewelryModelShowcase from "@assets/Gemini_Generated_Image_t9hb9ft9hb9ft9hb_1760528572701.webp";

const slides = [
  {
    image: ceylonGemsHero,
    alt: "Discover Ceylon Gems - Timeless Beauty",
    title: "Discover Ceylon Gems",
    subtitle: "Timeless Beauty, Crafted in Sri Lanka",
    buttonText: "Shop the Collection",
    buttonLink: "#gems",
    buttonColor: "bg-gold hover:bg-gold-dark"
  },
  {
    image: jewelryModelShowcase,
    alt: "Handcrafted Ceylon Gem Jewelry",
    title: "Handcrafted Excellence",
    subtitle: "Bespoke jewelry masterpieces featuring the finest Ceylon gemstones",
    buttonText: "Explore Jewelry",
    buttonLink: "#jewelry",
    buttonColor: "bg-emerald hover:bg-green-700"
  },
  {
    image: luxuryGemstoneJewelry,
    alt: "Luxury Ceylon Gemstone Collection",
    title: "Exquisite Gemstone Collection",
    subtitle: "Radiant sapphires, emeralds, and rubies - each stone a masterpiece of nature's artistry",
    buttonText: "Explore Collection",
    buttonLink: "#gems",
    buttonColor: "bg-sapphire hover:bg-blue-700"
  },
  {
    image: emeraldImage2,
    alt: "Padparadscha Sapphire",
    title: "Investment Treasures",
    subtitle: "Rare Ceylon gemstones that preserve and grow wealth over generations",
    buttonText: "Investment Gems",
    buttonLink: "#investment",
    buttonColor: "bg-ruby hover:bg-red-700"
  }
];

export default function HeroSlideshow() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <section className="relative h-screen overflow-hidden">
      <div className="hero-slideshow relative w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`hero-slide absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img 
              src={slide.image} 
              alt={slide.alt}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white max-w-4xl px-4">
                <h2 className="text-6xl md:text-7xl font-serif font-bold mb-6 leading-tight" data-testid={`hero-title-${index}`}>
                  {slide.title}
                </h2>
                <p className="text-xl md:text-2xl mb-8 font-light max-w-2xl mx-auto" data-testid={`hero-subtitle-${index}`}>
                  {slide.subtitle}
                </p>
                <a 
                  href={slide.buttonLink} 
                  className={`inline-block ${slide.buttonColor} text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-luxury`}
                  data-testid={`hero-cta-${index}`}
                >
                  {slide.buttonText}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Slideshow Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`slide-indicator w-3 h-3 rounded-full transition-all duration-200 ${
              index === currentSlide 
                ? 'bg-white bg-opacity-100' 
                : 'bg-white bg-opacity-60 hover:bg-opacity-100'
            }`}
            onClick={() => goToSlide(index)}
            data-testid={`slide-indicator-${index}`}
          />
        ))}
      </div>
    </section>
  );
}
