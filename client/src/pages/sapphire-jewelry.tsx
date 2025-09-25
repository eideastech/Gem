import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Grid, List, Filter } from 'lucide-react';
import MinimalProductCard from '@/components/MinimalProductCard';

interface SapphireJewelry {
  slug: string;
  name: string;
  price: number;
  currency: string;
  metal: string;
  primaryGem: string;
  type: string;
  images: string[];
  description: string;
  details: {
    caratWeight: string;
    cut: string;
    color: string;
    clarity: string;
    origin: string;
    setting?: string;
    length?: string;
    certification?: string;
  };
  tags: string[];
  // Additional fields required by MinimalProductCard
  style: string;
  thumbnail: string;
  inStock: boolean;
  addedAt: string;
  isFeatured: boolean;
}

interface FilterState {
  gem: string;
  color: string;
  metal: string;
  type: string;
  priceFrom: string;
  priceTo: string;
  sortBy: string;
}

// Helper function to extract color from tags
function getColorFromTags(tags: string[]): string {
  const colorMap: Record<string, string> = {
    'red': 'Red',
    'pink': 'Pink',
    'green': 'Green',
    'blue': 'Blue',
    'yellow': 'Yellow',
    'purple': 'Purple',
    'white': 'White',
    'brown': 'Brown',
    'orange': 'Orange',
    'teal': 'Teal',
    'multi-color': 'Multi-Color'
  };
  
  for (const tag of tags) {
    if (colorMap[tag.toLowerCase()]) {
      return colorMap[tag.toLowerCase()];
    }
  }
  return '';
}

interface SidebarFiltersProps {
  jewelry: SapphireJewelry[];
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

function SidebarFilters({ jewelry, filters, onFiltersChange }: SidebarFiltersProps) {
  // Get unique values with counts
  const uniqueGems = Array.from(new Set(jewelry.map(j => j.primaryGem))).sort();
  const uniqueColors = Array.from(new Set(jewelry.map(j => getColorFromTags(j.tags || [])).filter(Boolean))).sort();
  const uniqueMetals = Array.from(new Set(jewelry.map(j => j.metal))).sort();
  const uniqueTypes = Array.from(new Set(jewelry.map(j => j.type))).sort();
  
  // Dynamic counts
  const gemCounts = uniqueGems.reduce((acc, gem) => {
    acc[gem] = jewelry.filter(j => j.primaryGem === gem).length;
    return acc;
  }, {} as Record<string, number>);
  
  const colorCounts = uniqueColors.reduce((acc, color) => {
    acc[color] = jewelry.filter(j => getColorFromTags(j.tags || []) === color).length;
    return acc;
  }, {} as Record<string, number>);

  const metalCounts = uniqueMetals.reduce((acc, metal) => {
    acc[metal] = jewelry.filter(j => j.metal === metal).length;
    return acc;
  }, {} as Record<string, number>);

  const typeCounts = uniqueTypes.reduce((acc, type) => {
    acc[type] = jewelry.filter(j => j.type === type).length;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="space-y-6">
      {/* Sort By */}
      <div>
        <Label className="text-sm font-medium text-gray-900 mb-3">Sort by</Label>
        <Select 
          value={filters.sortBy} 
          onValueChange={(value) => onFiltersChange({ ...filters, sortBy: value })}
        >
          <SelectTrigger className="w-full" data-testid="sort-select">
            <SelectValue placeholder="Price, high to low" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="featured">Featured</SelectItem>
            <SelectItem value="best-selling">Best selling</SelectItem>
            <SelectItem value="alphabetical">Alphabetically, A-Z</SelectItem>
            <SelectItem value="alphabetical-desc">Alphabetically, Z-A</SelectItem>
            <SelectItem value="price-asc">Price, low to high</SelectItem>
            <SelectItem value="price-desc">Price, high to low</SelectItem>
            <SelectItem value="date-desc">Date, new to old</SelectItem>
            <SelectItem value="date-asc">Date, old to new</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Metal Filter */}
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-3">Metal</h3>
        <div className="space-y-2">
          {uniqueMetals.map((metal) => (
            <div key={metal} className="flex items-center space-x-2">
              <Checkbox
                id={`metal-${metal}`}
                checked={filters.metal === metal}
                onCheckedChange={(checked) => 
                  onFiltersChange({ ...filters, metal: checked ? metal : '' })
                }
                data-testid={`filter-metal-${metal.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              />
              <Label 
                htmlFor={`metal-${metal}`} 
                className="text-sm text-gray-700 cursor-pointer"
              >
                {metal} ({metalCounts[metal]})
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Gem Type Filter */}
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-3">Gem type</h3>
        <div className="space-y-2">
          {uniqueGems.map((gem) => (
            <div key={gem} className="flex items-center space-x-2">
              <Checkbox
                id={`gem-${gem}`}
                checked={filters.gem === gem}
                onCheckedChange={(checked) => 
                  onFiltersChange({ ...filters, gem: checked ? gem : '' })
                }
                data-testid={`filter-gem-${gem.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              />
              <Label 
                htmlFor={`gem-${gem}`} 
                className="text-sm text-gray-700 cursor-pointer"
              >
                {gem} ({gemCounts[gem]})
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Color Filter */}
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-3">Color</h3>
        <div className="space-y-2">
          {uniqueColors.map((color) => (
            <div key={color} className="flex items-center space-x-2">
              <Checkbox
                id={`color-${color}`}
                checked={filters.color === color}
                onCheckedChange={(checked) => 
                  onFiltersChange({ ...filters, color: checked ? color : '' })
                }
                data-testid={`filter-color-${color.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              />
              <Label 
                htmlFor={`color-${color}`} 
                className="text-sm text-gray-700 cursor-pointer flex items-center"
              >
                <span
                  className={`w-3 h-3 rounded-full mr-2 ${
                    color === 'Blue' ? 'bg-blue-500' :
                    color === 'Pink' ? 'bg-pink-400' :
                    color === 'Yellow' ? 'bg-yellow-400' :
                    color === 'White' ? 'bg-gray-200 border border-gray-300' :
                    color === 'Orange' ? 'bg-orange-400' :
                    color === 'Teal' ? 'bg-teal-500' :
                    color === 'Multi-Color' ? 'bg-gradient-to-r from-blue-400 via-pink-400 to-yellow-400' :
                    'bg-gray-400'
                  }`}
                />
                {color} ({colorCounts[color]})
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Type Filter */}
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-3">Type</h3>
        <div className="space-y-2">
          {uniqueTypes.map((type) => (
            <div key={type} className="flex items-center space-x-2">
              <Checkbox
                id={`type-${type}`}
                checked={filters.type === type}
                onCheckedChange={(checked) => 
                  onFiltersChange({ ...filters, type: checked ? type : '' })
                }
                data-testid={`filter-type-${type.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              />
              <Label 
                htmlFor={`type-${type}`} 
                className="text-sm text-gray-700 cursor-pointer"
              >
                {type} ({typeCounts[type]})
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Filter */}
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-3">Price</h3>
        <div className="flex space-x-2">
          <Input
            type="number"
            placeholder="From"
            value={filters.priceFrom}
            onChange={(e) => onFiltersChange({ ...filters, priceFrom: e.target.value })}
            className="w-full"
            data-testid="price-from-input"
          />
          <Input
            type="number"
            placeholder="To"
            value={filters.priceTo}
            onChange={(e) => onFiltersChange({ ...filters, priceTo: e.target.value })}
            className="w-full"
            data-testid="price-to-input"
          />
        </div>
      </div>
    </div>
  );
}

export default function SapphireJewelryPage() {
  const [filters, setFilters] = useState<FilterState>({
    gem: '',
    color: '',
    metal: '',
    type: '',
    priceFrom: '',
    priceTo: '',
    sortBy: 'featured'
  });
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const { data: jewelryData, isLoading } = useQuery({
    queryKey: ['/images/jewelry/sapphire/sapphire-jewelry.json'],
    queryFn: async () => {
      const response = await fetch('/images/jewelry/sapphire/sapphire-jewelry.json');
      if (!response.ok) throw new Error('Failed to fetch jewelry data');
      const data = await response.json();
      
      // Transform data to match MinimalProductCard interface
      return data.map((item: any) => ({
        ...item,
        style: item.type || 'Jewelry',
        addedAt: new Date().toISOString() // Placeholder for sorting
      }));
    }
  });

  // Filter jewelry based on current filters
  const filteredJewelry = jewelryData?.filter((item: SapphireJewelry) => {
    if (filters.gem && item.primaryGem !== filters.gem) return false;
    if (filters.color && getColorFromTags(item.tags || []) !== filters.color) return false;
    if (filters.metal && item.metal !== filters.metal) return false;
    if (filters.type && item.type !== filters.type) return false;
    if (filters.priceFrom && item.price < parseInt(filters.priceFrom)) return false;
    if (filters.priceTo && item.price > parseInt(filters.priceTo)) return false;
    return true;
  }) || [];

  // Sort jewelry
  const sortedJewelry = [...filteredJewelry].sort((a, b) => {
    switch (filters.sortBy) {
      case 'featured':
        return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'alphabetical':
        return a.name.localeCompare(b.name);
      case 'alphabetical-desc':
        return b.name.localeCompare(a.name);
      case 'date-desc':
        return new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime();
      case 'date-asc':
        return new Date(a.addedAt).getTime() - new Date(b.addedAt).getTime();
      default:
        return 0;
    }
  });

  const clearFilters = () => {
    setFilters({
      gem: '',
      color: '',
      metal: '',
      type: '',
      priceFrom: '',
      priceTo: '',
      sortBy: 'featured'
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-64 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* SEO Meta Tags */}
      <title>Sapphire Jewelry Collection - Ceylon Crown Jewels</title>
      <meta name="description" content="Discover our exquisite collection of sapphire jewelry featuring Ceylon blue sapphires, Kashmir sapphires, and rare padparadscha. Premium engagement rings, necklaces, and earrings." />
      <meta property="og:title" content="Sapphire Jewelry Collection - Ceylon Crown Jewels" />
      <meta property="og:description" content="Luxury sapphire jewelry collection featuring Ceylon blue sapphires, Kashmir sapphires, and rare varieties. Investment-grade pieces with GIA certification." />
      <meta property="og:type" content="website" />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4" data-testid="page-title">
            Sapphire Jewelry Collection
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl">
            Discover our exceptional collection of sapphire jewelry featuring the finest Ceylon blue sapphires, 
            rare Kashmir sapphires, and extraordinary padparadscha varieties. Each piece showcases the eternal 
            beauty and investment value of these precious gemstones.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Sidebar Filters */}
          <div className="hidden lg:block w-72 flex-shrink-0">
            <div className="bg-blue-50 rounded-lg p-6 sticky top-4">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-blue-900">Filters</h2>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={clearFilters}
                  className="text-blue-600 hover:text-blue-700"
                  data-testid="clear-filters-button"
                >
                  Clear all
                </Button>
              </div>
              <SidebarFilters 
                jewelry={jewelryData || []} 
                filters={filters} 
                onFiltersChange={setFilters} 
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Mobile Header with Filters and View Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 lg:hidden">
              <div className="flex items-center gap-2">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="text-blue-600 hover:text-blue-700"
                      data-testid="mobile-filter-button"
                    >
                      <Filter className="w-4 h-4 mr-2" />
                      Filter & Sort
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80 overflow-y-auto">
                    <div className="py-4">
                      <h2 className="text-lg font-semibold text-blue-900 mb-4">Filter & Sort</h2>
                      <SidebarFilters 
                        jewelry={jewelryData || []} 
                        filters={filters} 
                        onFiltersChange={setFilters} 
                      />
                    </div>
                  </SheetContent>
                </Sheet>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="text-blue-600 hover:text-blue-700"
                  data-testid="view-list-button"
                >
                  <List className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="text-blue-600 hover:text-blue-700"
                  data-testid="view-grid-button"
                >
                  <Grid className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Results Count */}
            <div className="mb-6">
              <p className="text-gray-600" data-testid="results-count">
                Showing {sortedJewelry.length} of {jewelryData?.length || 0} products
              </p>
            </div>

            {/* Desktop View Toggle and Sort */}
            <div className="hidden lg:flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="text-blue-600 hover:text-blue-700"
                  data-testid="view-list-button"
                >
                  <List className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="text-blue-600 hover:text-blue-700"
                  data-testid="view-grid-button"
                >
                  <Grid className="w-4 h-4" />
                </Button>
              </div>

              <div className="w-48">
                <Select 
                  value={filters.sortBy} 
                  onValueChange={(value) => setFilters({ ...filters, sortBy: value })}
                >
                  <SelectTrigger data-testid="sort-select">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Featured</SelectItem>
                    <SelectItem value="best-selling">Best selling</SelectItem>
                    <SelectItem value="alphabetical">Alphabetically, A-Z</SelectItem>
                    <SelectItem value="alphabetical-desc">Alphabetically, Z-A</SelectItem>
                    <SelectItem value="price-asc">Price, low to high</SelectItem>
                    <SelectItem value="price-desc">Price, high to low</SelectItem>
                    <SelectItem value="date-desc">Date, new to old</SelectItem>
                    <SelectItem value="date-asc">Date, old to new</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Products Grid/List */}
            <div className={
              viewMode === 'grid' 
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                : "space-y-6"
            }>
              {sortedJewelry.map((item) => (
                <MinimalProductCard
                  key={item.slug}
                  product={{
                    id: item.slug,
                    name: item.name,
                    price: `$${item.price.toLocaleString()}`,
                    image: item.thumbnail,
                    images: item.images,
                    style: item.style,
                    inStock: item.inStock
                  }}
                  productType="sapphire-jewelry"
                  className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
                  data-testid={`jewelry-card-${item.slug}`}
                />
              ))}
            </div>

            {sortedJewelry.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No products found matching your filters.</p>
                <Button 
                  variant="outline" 
                  onClick={clearFilters}
                  className="mt-4 text-blue-600 hover:text-blue-700"
                >
                  Clear all filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}