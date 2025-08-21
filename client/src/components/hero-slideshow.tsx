import { useState, useEffect } from "react";
import emeraldImage1 from "@assets/ChatGPT Image Aug 21, 2025, 11_37_40 PM_1755799700065.png";
import emeraldImage2 from "@assets/ChatGPT Image Aug 21, 2025, 11_37_40 PM_1755799986318.png";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080",
    alt: "Ceylon Blue Sapphire",
    title: "Ceylon's Crown Jewels",
    subtitle: "Authentic Sri Lankan gemstones, sourced from the Island of Gems for discerning European collectors",
    buttonText: "Discover Our Collection",
    buttonLink: "#gems",
    buttonColor: "bg-gold hover:bg-gold-dark"
  },
  {
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080",
    alt: "Handcrafted Ceylon Gem Jewelry",
    title: "Handcrafted Excellence",
    subtitle: "Bespoke jewelry masterpieces featuring the finest Ceylon gemstones",
    buttonText: "Explore Jewelry",
    buttonLink: "#jewelry",
    buttonColor: "bg-emerald hover:bg-green-700"
  },
  {
    image: emeraldImage1,
    alt: "Ceylon Emerald Collection",
    title: "Emerald Elegance",
    subtitle: "Discover the mesmerizing beauty of Ceylon emeralds, nature's most captivating green treasures",
    buttonText: "View Emeralds",
    buttonLink: "#ceylon-gems",
    buttonColor: "bg-emerald hover:bg-green-700"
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
