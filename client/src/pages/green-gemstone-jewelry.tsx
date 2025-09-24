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

interface GreenGemstoneJewelry {
  slug: string;
  name: string;
  price: number;
  currency: string;
  metal: string;
  primaryGem: string;
  type: string;
  style: string;
  images: string[];
  thumbnail: string;
  description: string;
  sku: string;
  inStock: boolean;
  addedAt: string;
  details: {
    gemWeightCt: number;
    length: string;
    certificate: string;
    purity: string;
  };
  tags: string[];
  isFeatured: boolean;
}

interface FilterState {
  gem: string;
  color: string;
  metal: string;
  type: string;
  purity: string;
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
    'yellow': 'Yellow',
    'purple': 'Purple',
    'white': 'White',
    'brown': 'Brown'
  };
  
  for (const tag of tags) {
    if (colorMap[tag.toLowerCase()]) {
      return colorMap[tag.toLowerCase()];
    }
  }
  return '';
}

interface SidebarFiltersProps {
  jewelry: GreenGemstoneJewelry[];
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

function SidebarFilters({ jewelry, filters, onFiltersChange }: SidebarFiltersProps) {
  // Get unique values with counts
  const uniqueGems = Array.from(new Set(jewelry.map(j => j.primaryGem))).sort();
  const uniqueColors = Array.from(new Set(jewelry.map(j => getColorFromTags(j.tags || [])).filter(Boolean))).sort();
  const uniqueMetals = Array.from(new Set(jewelry.map(j => j.metal))).sort();
  const uniqueTypes = Array.from(new Set(jewelry.map(j => j.type))).sort();
  const uniquePurities = Array.from(new Set(jewelry.map(j => j.details.purity))).sort();
  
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

  const purityCounts = uniquePurities.reduce((acc, purity) => {
    acc[purity] = jewelry.filter(j => j.details.purity === purity).length;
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
            <SelectItem value="alphabetical-az">Alphabetically, A-Z</SelectItem>
            <SelectItem value="alphabetical-za">Alphabetically, Z-A</SelectItem>
            <SelectItem value="price-low-high">Price, low to high</SelectItem>
            <SelectItem value="price-high-low">Price, high to low</SelectItem>
            <SelectItem value="date-old-new">Date, old to new</SelectItem>
            <SelectItem value="date-new-old">Date, new to old</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Price Range */}
      <div>
        <Label className="text-sm font-medium text-gray-900 mb-3">Price</Label>
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            <span className="text-sm text-gray-500">From</span>
            <Input
              type="number"
              placeholder="$"
              value={filters.priceFrom}
              onChange={(e) => onFiltersChange({ ...filters, priceFrom: e.target.value })}
              className="w-20 h-8"
              data-testid="price-from-input"
            />
          </div>
          <span className="text-gray-500">-</span>
          <div className="flex items-center space-x-1">
            <span className="text-sm text-gray-500">To</span>
            <Input
              type="number"
              placeholder="$"
              value={filters.priceTo}
              onChange={(e) => onFiltersChange({ ...filters, priceTo: e.target.value })}
              className="w-20 h-8"
              data-testid="price-to-input"
            />
          </div>
        </div>
      </div>

      {/* Metal Filter */}
      <div>
        <Label className="text-sm font-medium text-gray-900 mb-3">Metal</Label>
        <div className="space-y-2">
          {uniqueMetals.map(metal => (
            <div key={metal} className="flex items-center space-x-2">
              <Checkbox
                id={`metal-${metal}`}
                checked={filters.metal === metal}
                onCheckedChange={(checked) => 
                  onFiltersChange({ ...filters, metal: checked ? metal : '' })
                }
                data-testid={`filter-metal-${metal.toLowerCase().replace(/\s+/g, '-')}`}
              />
              <Label htmlFor={`metal-${metal}`} className="text-sm text-gray-700 flex-1">
                {metal} ({metalCounts[metal]})
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Purity Filter */}
      <div>
        <Label className="text-sm font-medium text-gray-900 mb-3">Purity</Label>
        <div className="space-y-2">
          {uniquePurities.map(purity => (
            <div key={purity} className="flex items-center space-x-2">
              <Checkbox
                id={`purity-${purity}`}
                checked={filters.purity === purity}
                onCheckedChange={(checked) => 
                  onFiltersChange({ ...filters, purity: checked ? purity : '' })
                }
                data-testid={`filter-purity-${purity.toLowerCase()}`}
              />
              <Label htmlFor={`purity-${purity}`} className="text-sm text-gray-700 flex-1">
                {purity} ({purityCounts[purity]})
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Gem Type Filter */}
      <div>
        <Label className="text-sm font-medium text-gray-900 mb-3">Gem type</Label>
        <div className="space-y-2">
          {uniqueGems.map(gem => (
            <div key={gem} className="flex items-center space-x-2">
              <Checkbox
                id={`gem-${gem}`}
                checked={filters.gem === gem}
                onCheckedChange={(checked) => 
                  onFiltersChange({ ...filters, gem: checked ? gem : '' })
                }
                data-testid={`filter-gem-${gem.toLowerCase()}`}
              />
              <Label htmlFor={`gem-${gem}`} className="text-sm text-gray-700 flex-1">
                {gem} ({gemCounts[gem]})
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Color Filter */}
      <div>
        <Label className="text-sm font-medium text-gray-900 mb-3">Color</Label>
        <div className="space-y-2">
          {uniqueColors.map(color => (
            <div key={color} className="flex items-center space-x-2">
              <Checkbox
                id={`color-${color}`}
                checked={filters.color === color}
                onCheckedChange={(checked) => 
                  onFiltersChange({ ...filters, color: checked ? color : '' })
                }
                data-testid={`filter-color-${color.toLowerCase()}`}
              />
              <Label htmlFor={`color-${color}`} className="text-sm text-gray-700 flex-1">
                {color} ({colorCounts[color]})
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Type Filter */}
      <div>
        <Label className="text-sm font-medium text-gray-900 mb-3">Type</Label>
        <div className="space-y-2">
          {uniqueTypes.map(type => (
            <div key={type} className="flex items-center space-x-2">
              <Checkbox
                id={`type-${type}`}
                checked={filters.type === type}
                onCheckedChange={(checked) => 
                  onFiltersChange({ ...filters, type: checked ? type : '' })
                }
                data-testid={`filter-type-${type.toLowerCase()}`}
              />
              <Label htmlFor={`type-${type}`} className="text-sm text-gray-700 flex-1">
                {type} ({typeCounts[type]})
              </Label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function GreenGemstoneJewelryPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filters, setFilters] = useState<FilterState>({
    gem: '',
    color: '',
    metal: '',
    type: '',
    purity: '',
    priceFrom: '',
    priceTo: '',
    sortBy: 'price-high-low'
  });

  // Set page title
  document.title = 'Green Gemstone Jewelry | Ceylon Crown Jewels';

  // Fetch jewelry data
  const { data: jewelry = [], isLoading, error } = useQuery<GreenGemstoneJewelry[]>({
    queryKey: ['/images/jewelry/green-gemstone/green-gemstone-jewelry.json'],
    queryFn: async () => {
      const response = await fetch('/images/jewelry/green-gemstone/green-gemstone-jewelry.json');
      if (!response.ok) {
        throw new Error('Failed to fetch green gemstone jewelry data');
      }
      return response.json();
    },
  });

  // Apply filters and sorting
  const filteredJewelry = jewelry.filter(item => {
    if (filters.gem && item.primaryGem !== filters.gem) return false;
    if (filters.color && getColorFromTags(item.tags || []) !== filters.color) return false;
    if (filters.metal && item.metal !== filters.metal) return false;
    if (filters.type && item.type !== filters.type) return false;
    if (filters.purity && item.details.purity !== filters.purity) return false;
    if (filters.priceFrom && item.price < parseInt(filters.priceFrom)) return false;
    if (filters.priceTo && item.price > parseInt(filters.priceTo)) return false;
    return true;
  }).sort((a, b) => {
    switch (filters.sortBy) {
      case 'featured':
        return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
      case 'best-selling':
        return b.price - a.price; // Assuming higher price = best selling for demo
      case 'alphabetical-az':
        return a.name.localeCompare(b.name);
      case 'alphabetical-za':
        return b.name.localeCompare(a.name);
      case 'price-low-high':
        return a.price - b.price;
      case 'price-high-low':
        return b.price - a.price;
      case 'date-old-new':
        return new Date(a.addedAt).getTime() - new Date(b.addedAt).getTime();
      case 'date-new-old':
        return new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime();
      default:
        return b.price - a.price;
    }
  });

  const clearFilters = () => {
    setFilters({
      gem: '',
      color: '',
      metal: '',
      type: '',
      purity: '',
      priceFrom: '',
      priceTo: '',
      sortBy: 'price-high-low'
    });
  };

  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Error Loading Collection</h1>
          <p className="text-gray-600">Please try again later.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2" data-testid="page-title">
            Green Gemstone Jewelry
          </h1>
          <p className="text-gray-600 max-w-2xl">
            Discover our exquisite collection of green gemstone jewelry featuring emeralds, tsavorites, peridots, and chrome diopside. 
            Each piece showcases the finest Ceylon craftsmanship and natural beauty.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900">Filter & Sort</h2>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={clearFilters}
                  className="text-emerald-600 hover:text-emerald-700"
                  data-testid="clear-filters-button"
                >
                  Clear all
                </Button>
              </div>
              <SidebarFilters 
                jewelry={jewelry} 
                filters={filters} 
                onFiltersChange={setFilters} 
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Mobile Filter & View Controls */}
            <div className="lg:hidden flex items-center justify-between mb-6">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" data-testid="mobile-filter-button">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter & Sort
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 overflow-y-auto">
                  <div className="py-6">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-lg font-semibold text-gray-900">Filter & Sort</h2>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={clearFilters}
                        className="text-emerald-600 hover:text-emerald-700"
                      >
                        Clear all
                      </Button>
                    </div>
                    <SidebarFilters 
                      jewelry={jewelry} 
                      filters={filters} 
                      onFiltersChange={setFilters} 
                    />
                  </div>
                </SheetContent>
              </Sheet>

              <div className="flex items-center space-x-2">
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  data-testid="view-list-button"
                >
                  <List className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  data-testid="view-grid-button"
                >
                  <Grid className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-gray-600" data-testid="results-count">
                {isLoading ? 'Loading...' : `${filteredJewelry.length} products`}
              </p>
              <div className="hidden lg:flex items-center space-x-2">
                <span className="text-sm text-gray-600">View as</span>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  data-testid="view-list-button-desktop"
                >
                  <List className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  data-testid="view-grid-button-desktop"
                >
                  <Grid className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Products Grid */}
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="bg-gray-200 aspect-square rounded-lg mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                  </div>
                ))}
              </div>
            ) : filteredJewelry.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
                <Button 
                  onClick={clearFilters} 
                  className="mt-4"
                  data-testid="no-results-clear-button"
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className={
                viewMode === 'grid' 
                  ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" 
                  : "space-y-4"
              }>
                {filteredJewelry.map((item) => (
                  <MinimalProductCard
                    key={item.slug}
                    product={{
                      id: item.slug,
                      name: item.name,
                      price: item.price,
                      currency: item.currency,
                      image: item.thumbnail,
                      category: 'Green Gemstone Jewelry',
                      inStock: item.inStock,
                      sku: item.sku
                    }}
                    productType="green-gemstone-jewelry"
                    layout={viewMode}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}