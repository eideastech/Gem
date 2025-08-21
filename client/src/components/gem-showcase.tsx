import { useQuery } from "@tanstack/react-query";
import type { Gem } from "@shared/schema";

export default function GemShowcase() {
  const { data: gems, isLoading } = useQuery<Gem[]>({
    queryKey: ['/api/gems'],
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="bg-white rounded-2xl shadow-gem animate-pulse">
            <div className="h-48 bg-gray-300 rounded-t-2xl"></div>
            <div className="p-6">
              <div className="h-6 bg-gray-300 rounded mb-2"></div>
              <div className="h-4 bg-gray-300 rounded mb-2"></div>
              <div className="h-4 bg-gray-300 rounded mb-3 w-3/4"></div>
              <div className="flex gap-2">
                <div className="h-6 bg-gray-300 rounded-full w-16"></div>
                <div className="h-6 bg-gray-300 rounded-full w-20"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!gems || gems.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-xl text-navy">No gems available at the moment.</p>
      </div>
    );
  }

  const getGemColorClass = (type: string) => {
    switch (type.toLowerCase()) {
      case 'sapphire':
        return 'text-sapphire';
      case 'ruby':
        return 'text-ruby';
      case 'emerald':
        return 'text-emerald';
      case 'alexandrite':
        return 'text-emerald';
      case 'chrysoberyl':
        return 'text-gold-dark';
      case 'spinel':
        return 'text-ruby';
      case 'tourmaline':
        return 'text-emerald';
      default:
        return 'text-sapphire';
    }
  };

  const getTagColorClass = (tag: string) => {
    switch (tag.toLowerCase()) {
      case 'natural':
        return 'bg-emerald bg-opacity-10 text-emerald';
      case 'certified':
      case 'gia certified':
        return 'bg-gold bg-opacity-10 text-gold-dark';
      case 'investment grade':
      case 'investment':
        return 'bg-emerald bg-opacity-10 text-emerald';
      case 'rare':
      case 'ultra rare':
        return 'bg-ruby bg-opacity-10 text-ruby';
      case 'collector\'s choice':
      case 'collector':
        return 'bg-sapphire bg-opacity-10 text-sapphire';
      case 'chatoyant':
      case 'asterism':
      case 'color change':
      case 'phenomenon':
        return 'bg-ruby bg-opacity-10 text-ruby';
      default:
        return 'bg-sapphire bg-opacity-10 text-sapphire';
    }
  };

  return (
    <section id="gems" className="py-20 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-serif font-bold text-charcoal mb-6" data-testid="gem-showcase-title">
            Discover Our Gem Cabinet
          </h2>
          <p className="text-xl text-navy max-w-3xl mx-auto leading-relaxed" data-testid="gem-showcase-description">
            Natural Sri Lankan gemstones are among the Earth's most beautiful treasures. Each stone is unique, 
            shaped over millions of years in the legendary mines of Ratnapura, giving Ceylon gems their 
            extraordinary color, brilliance, and inner charm.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {gems.map((gem) => (
            <div 
              key={gem.id} 
              className="gem-showcase-tile bg-white rounded-2xl shadow-gem hover:shadow-luxury transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group"
              data-testid={`gem-card-${gem.id}`}
            >
              <img 
                src={gem.imageUrl} 
                alt={gem.name}
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                data-testid={`gem-image-${gem.id}`}
              />
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-charcoal mb-2" data-testid={`gem-name-${gem.id}`}>
                  {gem.name}
                </h3>
                <p className={`${getGemColorClass(gem.type)} font-medium mb-2`} data-testid={`gem-carat-${gem.id}`}>
                  {gem.caratMin} - {gem.caratMax} ct
                </p>
                <p className="text-sm text-navy mb-3" data-testid={`gem-origin-${gem.id}`}>
                  {gem.origin}
                </p>
                <div className="flex flex-wrap gap-2">
                  {gem.tags.map((tag, index) => (
                    <span 
                      key={index}
                      className={`px-3 py-1 text-xs rounded-full ${getTagColorClass(tag)}`}
                      data-testid={`gem-tag-${gem.id}-${index}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <a 
            href="#contact" 
            className="inline-block bg-gold hover:bg-gold-dark text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-gem"
            data-testid="explore-collection-cta"
          >
            Explore Full Collection
          </a>
        </div>
      </div>
    </section>
  );
}
