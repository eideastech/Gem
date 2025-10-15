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

interface RubyJewelry {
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
  jewelry: RubyJewelry[];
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

      {/* Metal Type */}
      <div>
        <Label className="text-sm font-medium text-gray-900 mb-3">Metal</Label>
        <div className="space-y-2">
          {uniqueMetals.map((metal) => (
            <div key={metal} className="flex items-center space-x-2">
              <Checkbox 
                id={`metal-${metal}`}
                checked={filters.metal === metal}
                onCheckedChange={(checked) => {
                  onFiltersChange({ 
                    ...filters, 
                    metal: checked ? metal : '' 
                  });
                }}
                data-testid={`filter-metal-${metal.toLowerCase().replace(/\s+/g, '-')}`}
              />
              <Label 
                htmlFor={`metal-${metal}`} 
                className="text-sm text-gray-600 cursor-pointer"
              >
                {metal} ({metalCounts[metal]})
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Gem Type */}
      <div>
        <Label className="text-sm font-medium text-gray-900 mb-3">Gem type</Label>
        <div className="space-y-2">
          {uniqueGems.map((gem) => (
            <div key={gem} className="flex items-center space-x-2">
              <Checkbox 
                id={`gem-${gem}`}
                checked={filters.gem === gem}
                onCheckedChange={(checked) => {
                  onFiltersChange({ 
                    ...filters, 
                    gem: checked ? gem : '' 
                  });
                }}
                data-testid={`filter-gem-${gem.toLowerCase().replace(/\s+/g, '-')}`}
              />
              <Label 
                htmlFor={`gem-${gem}`} 
                className="text-sm text-gray-600 cursor-pointer"
              >
                {gem} ({gemCounts[gem]})
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Color */}
      <div>
        <Label className="text-sm font-medium text-gray-900 mb-3">Color</Label>
        <div className="space-y-2">
          {uniqueColors.map((color) => (
            <div key={color} className="flex items-center space-x-2">
              <Checkbox 
                id={`color-${color}`}
                checked={filters.color === color}
                onCheckedChange={(checked) => {
                  onFiltersChange({ 
                    ...filters, 
                    color: checked ? color : '' 
                  });
                }}
                data-testid={`filter-color-${color.toLowerCase()}`}
              />
              <Label 
                htmlFor={`color-${color}`} 
                className="text-sm text-gray-600 cursor-pointer"
              >
                {color} ({colorCounts[color]})
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Type */}
      <div>
        <Label className="text-sm font-medium text-gray-900 mb-3">Type</Label>
        <div className="space-y-2">
          {uniqueTypes.map((type) => (
            <div key={type} className="flex items-center space-x-2">
              <Checkbox 
                id={`type-${type}`}
                checked={filters.type === type}
                onCheckedChange={(checked) => {
                  onFiltersChange({ 
                    ...filters, 
                    type: checked ? type : '' 
                  });
                }}
                data-testid={`filter-type-${type.toLowerCase()}`}
              />
              <Label 
                htmlFor={`type-${type}`} 
                className="text-sm text-gray-600 cursor-pointer"
              >
                {type} ({typeCounts[type]})
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <Label className="text-sm font-medium text-gray-900 mb-3">Price</Label>
        <div className="flex gap-2">
          <Input
            type="number"
            placeholder="From"
            value={filters.priceFrom}
            onChange={(e) => onFiltersChange({ ...filters, priceFrom: e.target.value })}
            className="w-1/2"
            data-testid="price-from-input"
          />
          <Input
            type="number"
            placeholder="To"
            value={filters.priceTo}
            onChange={(e) => onFiltersChange({ ...filters, priceTo: e.target.value })}
            className="w-1/2"
            data-testid="price-to-input"
          />
        </div>
      </div>

      {/* Clear Filters */}
      <Button 
        variant="outline" 
        className="w-full"
        onClick={() => onFiltersChange({
          gem: '',
          color: '',
          metal: '',
          type: '',
          priceFrom: '',
          priceTo: '',
          sortBy: filters.sortBy
        })}
        data-testid="clear-filters-button"
      >
        Clear all filters
      </Button>
    </div>
  );
}

export default function RubyJewelryPage() {
  // Fetch jewelry data
  const { data: jewelry = [], isLoading } = useQuery<RubyJewelry[]>({
    queryKey: ['/images/jewelry/ruby-jewelry/ruby-jewelry.json'],
  });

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

  // Apply filters
  const filteredJewelry = jewelry.filter(item => {
    if (filters.gem && item.primaryGem !== filters.gem) return false;
    if (filters.color && getColorFromTags(item.tags || []) !== filters.color) return false;
    if (filters.metal && item.metal !== filters.metal) return false;
    if (filters.type && item.type !== filters.type) return false;
    if (filters.priceFrom && item.price < parseInt(filters.priceFrom)) return false;
    if (filters.priceTo && item.price > parseInt(filters.priceTo)) return false;
    return true;
  });

  // Apply sorting
  const sortedJewelry = [...filteredJewelry].sort((a, b) => {
    switch (filters.sortBy) {
      case 'featured':
        if (a.isFeatured && !b.isFeatured) return -1;
        if (!a.isFeatured && b.isFeatured) return 1;
        return 0;
      case 'best-selling':
        return 0; // Would need sales data
      case 'alphabetical':
        return a.name.localeCompare(b.name);
      case 'alphabetical-desc':
        return b.name.localeCompare(a.name);
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'date-desc':
        return new Date(b.addedAt || '').getTime() - new Date(a.addedAt || '').getTime();
      case 'date-asc':
        return new Date(a.addedAt || '').getTime() - new Date(b.addedAt || '').getTime();
      default:
        return 0;
    }
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading ruby jewelry collection...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Page Header */}
      <div className="bg-red-50 border-b border-red-100">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl md:text-4xl font-bold text-red-900 mb-2" data-testid="page-title">
            Ruby Jewelry
          </h1>
          <p className="text-red-700 text-lg">
            Discover our exquisite collection of ruby jewelry featuring the finest Burmese, Thai, and Mozambique rubies
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-4">
              <SidebarFilters 
                jewelry={jewelry} 
                filters={filters} 
                onFiltersChange={setFilters} 
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Mobile Controls */}
            <div className="flex justify-between items-center mb-6 lg:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" data-testid="mobile-filter-button">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter & Sort
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80">
                  <div className="mt-6">
                    <SidebarFilters 
                      jewelry={jewelry} 
                      filters={filters} 
                      onFiltersChange={setFilters} 
                    />
                  </div>
                </SheetContent>
              </Sheet>

              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  data-testid="view-list-button"
                >
                  <List className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  data-testid="view-grid-button"
                >
                  <Grid className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Results Header */}
            <div className="flex justify-between items-center mb-6">
              <p className="text-gray-600" data-testid="results-count">
                {sortedJewelry.length} products
              </p>
              
              {/* Desktop View Toggle */}
              <div className="hidden lg:flex items-center gap-2">
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  data-testid="view-list-button"
                >
                  <List className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  data-testid="view-grid-button"
                >
                  <Grid className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Products Grid */}
            {sortedJewelry.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No jewelry found matching your criteria</p>
                <Button 
                  variant="outline" 
                  className="mt-4"
                  onClick={() => setFilters({
                    gem: '',
                    color: '',
                    metal: '',
                    type: '',
                    priceFrom: '',
                    priceTo: '',
                    sortBy: filters.sortBy
                  })}
                >
                  Clear all filters
                </Button>
              </div>
            ) : (
              <div className={
                viewMode === 'grid' 
                  ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                  : "space-y-4"
              }>
                {sortedJewelry.map((item) => (
                  <MinimalProductCard 
                    key={item.slug} 
                    ring={item} 
                    productType="ruby-jewelry"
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