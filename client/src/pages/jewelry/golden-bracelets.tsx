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

interface GoldenBracelet {
  slug: string;
  name: string;
  price: number;
  currency: string;
  metal: string;
  primaryGem: string;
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
  };
  tags: string[];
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
    'purple': 'Purple',
    'yellow': 'Yellow', 
    'red': 'Red',
    'green': 'Green',
    'blue': 'Blue',
    'pink': 'Pink',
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
  bracelets: GoldenBracelet[];
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

function SidebarFilters({ bracelets, filters, onFiltersChange }: SidebarFiltersProps) {
  // Get unique values
  const uniqueGems = Array.from(new Set(bracelets.map(b => b.primaryGem))).sort();
  const uniqueColors = Array.from(new Set(bracelets.map(b => getColorFromTags(b.tags || [])).filter(Boolean))).sort();
  
  // Dynamic counts
  const gemCounts = uniqueGems.reduce((acc, gem) => {
    acc[gem] = bracelets.filter(b => b.primaryGem === gem).length;
    return acc;
  }, {} as Record<string, number>);
  
  const colorCounts = uniqueColors.reduce((acc, color) => {
    acc[color] = bracelets.filter(b => getColorFromTags(b.tags || []) === color).length;
    return acc;
  }, {} as Record<string, number>);
  
  const metalCount = bracelets.filter(b => b.metal.includes('Gold')).length;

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
            <SelectValue placeholder="Best selling" />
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
              className="w-16 h-8 text-xs"
              data-testid="price-from"
            />
          </div>
          <span className="text-sm text-gray-500">-</span>
          <div className="flex items-center space-x-1">
            <span className="text-sm text-gray-500">To</span>
            <Input
              type="number"
              placeholder="$"
              value={filters.priceTo}
              onChange={(e) => onFiltersChange({ ...filters, priceTo: e.target.value })}
              className="w-16 h-8 text-xs"
              data-testid="price-to"
            />
          </div>
        </div>
      </div>

      {/* Metal */}
      <div>
        <Label className="text-sm font-medium text-gray-900 mb-3">Metal</Label>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="metal-gold"
              checked={filters.metal.includes('Gold')}
              onCheckedChange={(checked) => onFiltersChange({ ...filters, metal: checked ? 'Gold' : '' })}
              data-testid="metal-gold"
            />
            <Label htmlFor="metal-gold" className="text-sm text-gray-700">Gold ({metalCount})</Label>
          </div>
        </div>
      </div>

      {/* Gem type */}
      <div>
        <Label className="text-sm font-medium text-gray-900 mb-3">Gem type</Label>
        <div className="space-y-2">
          {uniqueGems.map(gem => (
            <div key={gem} className="flex items-center space-x-2">
              <Checkbox
                id={`gem-${gem.toLowerCase()}`}
                checked={filters.gem === gem}
                onCheckedChange={(checked) => onFiltersChange({ ...filters, gem: checked ? gem : '' })}
                data-testid={`gem-${gem.toLowerCase()}`}
              />
              <Label htmlFor={`gem-${gem.toLowerCase()}`} className="text-sm text-gray-700">
                {gem} ({gemCounts[gem] || 0})
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Color */}
      {uniqueColors.length > 0 && (
        <div>
          <Label className="text-sm font-medium text-gray-900 mb-3">Color</Label>
          <div className="space-y-2">
            {uniqueColors.map(color => (
              <div key={color} className="flex items-center space-x-2">
                <Checkbox
                  id={`color-${color.toLowerCase()}`}
                  checked={filters.color === color}
                  onCheckedChange={(checked) => onFiltersChange({ ...filters, color: checked ? color : '' })}
                  data-testid={`color-${color.toLowerCase()}`}
                />
                <Label htmlFor={`color-${color.toLowerCase()}`} className="text-sm text-gray-700">
                  {color} ({colorCounts[color] || 0})
                </Label>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function GoldenBracelets() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filters, setFilters] = useState<FilterState>({
    gem: '',
    color: '',
    metal: '',
    type: '',
    priceFrom: '',
    priceTo: '',
    sortBy: 'best-selling'
  });

  const { data: bracelets, isLoading } = useQuery<GoldenBracelet[]>({
    queryKey: ['/images/jewelry/golden-bracelets/golden-bracelets.json'],
  });

  // Filter bracelets
  const filteredBracelets = bracelets?.filter(bracelet => {
    if (filters.gem && bracelet.primaryGem !== filters.gem) return false;
    if (filters.metal && !bracelet.metal.includes(filters.metal)) return false;
    if (filters.color && getColorFromTags(bracelet.tags || []) !== filters.color) return false;
    
    const priceUSD = bracelet.currency === 'LKR' ? bracelet.price / 300 : bracelet.price;
    if (filters.priceFrom && priceUSD < parseFloat(filters.priceFrom)) return false;
    if (filters.priceTo && priceUSD > parseFloat(filters.priceTo)) return false;
    
    return true;
  }) || [];

  // Sort bracelets
  const sortedBracelets = [...filteredBracelets].sort((a, b) => {
    const getPrice = (item: GoldenBracelet) => item.currency === 'LKR' ? item.price / 300 : item.price;
    
    switch (filters.sortBy) {
      case 'price-low-high':
        return getPrice(a) - getPrice(b);
      case 'price-high-low':
        return getPrice(b) - getPrice(a);
      case 'alphabetical-az':
        return a.name.localeCompare(b.name);
      case 'alphabetical-za':
        return b.name.localeCompare(a.name);
      case 'date-old-new':
        return new Date(a.addedAt).getTime() - new Date(b.addedAt).getTime();
      case 'date-new-old':
        return new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime();
      default:
        return a.isFeatured ? -1 : 1;
    }
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-b from-yellow-50 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4" data-testid="golden-bracelets-title">
            Golden Bracelets
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Luxurious golden bracelets featuring genuine gemstones. From elegant tennis bracelets to stunning bangles.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-4">
              {bracelets && <SidebarFilters bracelets={bracelets} filters={filters} onFiltersChange={setFilters} />}
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Controls */}
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                {/* Mobile Filter Button */}
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="sm" className="lg:hidden" data-testid="mobile-filters">
                      <Filter className="h-4 w-4 mr-2" />
                      Filters
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80">
                    {bracelets && <SidebarFilters bracelets={bracelets} filters={filters} onFiltersChange={setFilters} />}
                  </SheetContent>
                </Sheet>
                <p className="text-sm text-gray-600" data-testid="results-count">
                  {sortedBracelets.length} {sortedBracelets.length === 1 ? 'product' : 'products'}
                </p>
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center border border-gray-300 rounded-md">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="rounded-r-none"
                  data-testid="view-grid"
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="rounded-l-none"
                  data-testid="view-list"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Loading State */}
            {isLoading && (
              <div className="text-center py-12">
                <p className="text-gray-600">Loading bracelets...</p>
              </div>
            )}

            {/* Products */}
            {!isLoading && sortedBracelets.length > 0 && (
              <div className={`grid ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'} gap-6`}>
                {sortedBracelets.map((bracelet) => (
                  <MinimalProductCard
                    key={bracelet.slug}
                    ring={bracelet}
                    productType="golden-bracelets"
                  />
                ))}
              </div>
            )}

            {/* Empty State */}
            {!isLoading && sortedBracelets.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-600 mb-4">No bracelets found matching your criteria.</p>
                <Button
                  onClick={() => setFilters({
                    gem: '',
                    color: '',
                    metal: '',
                    type: '',
                    priceFrom: '',
                    priceTo: '',
                    sortBy: 'best-selling'
                  })}
                  data-testid="clear-filters"
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
