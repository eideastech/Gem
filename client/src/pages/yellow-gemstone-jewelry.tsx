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

interface YellowGemstoneJewelry {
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
    metal: string;
    totalDiamonds?: string;
    size?: string;
    chainLength?: string;
    length?: string;
    stoneCount?: string;
    pendantSize?: string;
    beadSize?: string;
    beadCount?: string;
    setting?: string;
    backingType?: string;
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
  jewelry: YellowGemstoneJewelry[];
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
            <SelectItem value="alphabetical-az">Alphabetically, A-Z</SelectItem>
            <SelectItem value="alphabetical-za">Alphabetically, Z-A</SelectItem>
            <SelectItem value="price-low-high">Price, low to high</SelectItem>
            <SelectItem value="price-high-low">Price, high to low</SelectItem>
            <SelectItem value="date-old-new">Date, old to new</SelectItem>
            <SelectItem value="date-new-old">Date, new to old</SelectItem>
          </SelectContent>
        </Select>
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
              <Label htmlFor={`metal-${metal}`} className="text-sm text-gray-700 flex-grow cursor-pointer">
                {metal} ({metalCounts[metal]})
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
                data-testid={`filter-gem-${gem.toLowerCase().replace(/\s+/g, '-')}`}
              />
              <Label htmlFor={`gem-${gem}`} className="text-sm text-gray-700 flex-grow cursor-pointer">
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
              <Label htmlFor={`color-${color}`} className="text-sm text-gray-700 flex-grow cursor-pointer">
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
              <Label htmlFor={`type-${type}`} className="text-sm text-gray-700 flex-grow cursor-pointer">
                {type} ({typeCounts[type]})
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div>
        <Label className="text-sm font-medium text-gray-900 mb-3">Price</Label>
        <div className="space-y-3">
          <div className="flex space-x-2">
            <div className="flex-1">
              <Label htmlFor="price-from" className="text-xs text-gray-600">From</Label>
              <Input
                id="price-from"
                type="number"
                placeholder="0"
                value={filters.priceFrom}
                onChange={(e) => onFiltersChange({ ...filters, priceFrom: e.target.value })}
                className="mt-1"
                data-testid="price-from-input"
              />
            </div>
            <div className="flex-1">
              <Label htmlFor="price-to" className="text-xs text-gray-600">To</Label>
              <Input
                id="price-to"
                type="number"
                placeholder="∞"
                value={filters.priceTo}
                onChange={(e) => onFiltersChange({ ...filters, priceTo: e.target.value })}
                className="mt-1"
                data-testid="price-to-input"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Clear Filters */}
      <div>
        <Button 
          variant="outline" 
          onClick={() => onFiltersChange({
            gem: '',
            color: '',
            metal: '',
            type: '',
            priceFrom: '',
            priceTo: '',
            sortBy: 'featured'
          })}
          className="w-full"
          data-testid="clear-filters-button"
        >
          Clear all filters
        </Button>
      </div>
    </div>
  );
}

export default function YellowGemstoneJewelryPage() {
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

  const { data: jewelry = [], isLoading } = useQuery<YellowGemstoneJewelry[]>({
    queryKey: ['/images/jewelry/yellow-gemstone/yellow-gemstone-jewelry.json'],
  });

  // Apply filters
  const filteredJewelry = jewelry.filter(item => {
    if (filters.gem && item.primaryGem !== filters.gem) return false;
    if (filters.color && getColorFromTags(item.tags || []) !== filters.color) return false;
    if (filters.metal && item.metal !== filters.metal) return false;
    if (filters.type && item.type !== filters.type) return false;
    if (filters.priceFrom && item.price < parseFloat(filters.priceFrom)) return false;
    if (filters.priceTo && item.price > parseFloat(filters.priceTo)) return false;
    return true;
  });

  // Apply sorting
  const sortedJewelry = [...filteredJewelry].sort((a, b) => {
    switch (filters.sortBy) {
      case 'featured':
        return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
      case 'best-selling':
        return 0; // Would need sales data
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
        return 0;
    }
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-8">
            <div className="h-8 bg-gray-200 rounded w-1/3"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-6 bg-gray-200 rounded"></div>
                ))}
              </div>
              <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="bg-gray-200 aspect-square rounded"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* SEO Meta Tags */}
      <title>Yellow Gemstone Jewelry | Ceylon Crown Jewels</title>
      <meta name="description" content="Discover our exquisite collection of yellow gemstone jewelry featuring citrine, yellow sapphire, golden beryl, and canary diamonds. Handcrafted luxury pieces from Ceylon." />
      <meta property="og:title" content="Yellow Gemstone Jewelry | Ceylon Crown Jewels" />
      <meta property="og:description" content="Discover our exquisite collection of yellow gemstone jewelry featuring citrine, yellow sapphire, golden beryl, and canary diamonds. Handcrafted luxury pieces from Ceylon." />
      <meta property="og:type" content="website" />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-yellow-900 mb-4" data-testid="page-title">
            Yellow Gemstone Jewelry
          </h1>
          <p className="text-gray-600 mb-6 max-w-2xl">
            Discover our radiant collection of yellow gemstone jewelry featuring the warm brilliance of citrine, the golden fire of Ceylon yellow sapphires, the honey glow of golden beryl, and the exceptional rarity of canary diamonds. Each piece captures the luminous beauty and joyful energy of yellow gemstones.
          </p>
          
          {/* Results and View Controls */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <p className="text-sm text-gray-600" data-testid="results-count">
              {sortedJewelry.length} product{sortedJewelry.length !== 1 ? 's' : ''}
            </p>
            
            <div className="flex items-center gap-2">
              {/* Mobile Filter Button */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="md:hidden" data-testid="mobile-filter-button">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter & Sort
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80">
                  <div className="py-6">
                    <h2 className="text-lg font-semibold mb-4">Filter & Sort</h2>
                    <SidebarFilters 
                      jewelry={jewelry} 
                      filters={filters} 
                      onFiltersChange={setFilters} 
                    />
                  </div>
                </SheetContent>
              </Sheet>

              {/* View Mode Toggle */}
              <div className="flex border rounded-lg">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="rounded-r-none"
                  data-testid="view-grid-button"
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="rounded-l-none border-l"
                  data-testid="view-list-button"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar Filters - Desktop */}
          <div className="hidden md:block">
            <div className="sticky top-6">
              <SidebarFilters 
                jewelry={jewelry} 
                filters={filters} 
                onFiltersChange={setFilters} 
              />
            </div>
          </div>

          {/* Products Grid */}
          <div className="md:col-span-3">
            {sortedJewelry.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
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
                    sortBy: 'featured'
                  })}
                >
                  Clear all filters
                </Button>
              </div>
            ) : (
              <div className={
                viewMode === 'grid' 
                  ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                  : "space-y-6"
              }>
                {sortedJewelry.map((item) => (
                  <MinimalProductCard
                    key={item.slug}
                    product={item}
                    productType="yellow-gemstone-jewelry"
                    viewMode={viewMode}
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