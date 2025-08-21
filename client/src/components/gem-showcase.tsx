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
    <section id="gems" className="py-24 bg-white relative overflow-hidden">
      {/* Elegant background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(59, 130, 246, 0.3) 1px, transparent 0)',
          backgroundSize: '20px 20px'
        }}></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Decorative border */}
        <div className="w-24 h-1 bg-gradient-to-r from-sapphire via-emerald to-ruby mx-auto mb-8 rounded-full"></div>
        
        <div className="text-center mb-18">
          <h2 className="text-5xl font-serif font-bold text-charcoal mb-4" data-testid="gem-showcase-title">
            Discover Our Gem Cabinet
          </h2>
          <p className="text-lg text-sapphire font-medium mb-6" data-testid="gem-showcase-subtitle">
            Explore the rich variety of Sri Lankan gemstones
          </p>
          <p className="text-lg text-navy max-w-4xl mx-auto leading-relaxed" data-testid="gem-showcase-description">
            Each gemstone in our curated collection represents the pinnacle of Ceylon's geological artistry. 
            From the legendary cornflower blue sapphires to the rare padparadscha, every stone tells a story 
            of millions of years in formation, bringing you the Earth's most treasured natural masterpieces.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {gems.map((gem) => (
            <div 
              key={gem.id} 
              className="gem-showcase-tile bg-gradient-to-br from-white to-ivory rounded-2xl shadow-gem hover:shadow-luxury transition-all duration-500 transform hover:-translate-y-3 overflow-hidden group border border-gold border-opacity-20"
              data-testid={`gem-card-${gem.id}`}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={gem.imageUrl} 
                  alt={gem.name}
                  className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-700"
                  data-testid={`gem-image-${gem.id}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                {gem.isInvestmentGrade && (
                  <div className="absolute top-3 right-3">
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-emerald text-white shadow-sm">
                      Investment Grade
                    </span>
                  </div>
                )}
              </div>
              <div className="p-6 bg-gradient-to-b from-transparent to-ivory/30">
                <h3 className="text-xl font-serif font-bold text-charcoal mb-2 group-hover:text-sapphire transition-colors duration-300" data-testid={`gem-name-${gem.id}`}>
                  {gem.name}
                </h3>
                <p className={`${getGemColorClass(gem.type)} font-semibold mb-2 text-sm`} data-testid={`gem-carat-${gem.id}`}>
                  {gem.caratMin} - {gem.caratMax} ct
                </p>
                <p className="text-sm text-navy mb-4 flex items-center" data-testid={`gem-origin-${gem.id}`}>
                  <svg className="w-3 h-3 text-emerald mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  {gem.origin}
                </p>
                <div className="flex flex-wrap gap-2 mb-3">
                  {gem.tags.slice(0, 2).map((tag, index) => (
                    <span 
                      key={index}
                      className={`px-3 py-1 text-xs rounded-full font-medium ${getTagColorClass(tag)} shadow-sm`}
                      data-testid={`gem-tag-${gem.id}-${index}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {gem.certifications.length > 0 && (
                  <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                    <span className="text-xs text-navy font-medium">Certified:</span>
                    <span className="text-xs text-emerald font-semibold">{gem.certifications[0]}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-ivory via-white to-ivory p-8 rounded-2xl shadow-luxury max-w-2xl mx-auto border border-gold border-opacity-20">
            <h3 className="text-2xl font-serif font-bold text-charcoal mb-4">
              Curated for Connoisseurs
            </h3>
            <p className="text-navy mb-6 leading-relaxed">
              Our gemstone collection represents the finest examples of Ceylon's natural artistry, 
              hand-selected for their exceptional beauty, rarity, and investment potential.
            </p>
            <a 
              href="#contact" 
              className="inline-block bg-gradient-to-r from-emerald to-sapphire hover:from-emerald hover:to-blue-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-luxury"
              data-testid="explore-collection-cta"
            >
              Request Private Viewing
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
