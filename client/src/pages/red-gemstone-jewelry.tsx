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

interface RedGemstoneJewelry {
  slug: string;
  name: string;
  price: number;
  currency: string;
  metal: string;
  primaryGem: string;
  type: string;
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
  jewelry: RedGemstoneJewelry[];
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

export default function RedGemstoneJewelry() {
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

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Load data
  const { data: allJewelry = [], isLoading } = useQuery<RedGemstoneJewelry[]>({
    queryKey: ['/images/jewelry/red-gemstone/red-gemstone-jewelry.json'],
    queryFn: async () => {
      const response = await fetch('/images/jewelry/red-gemstone/red-gemstone-jewelry.json');
      if (!response.ok) {
        throw new Error('Failed to load red gemstone jewelry data');
      }
      return response.json();
    }
  });

  // Apply filters
  const filteredJewelry = allJewelry.filter(item => {
    if (filters.gem && item.primaryGem !== filters.gem) return false;
    if (filters.color && getColorFromTags(item.tags || []) !== filters.color) return false;
    if (filters.metal && item.metal !== filters.metal) return false;
    if (filters.type && item.type !== filters.type) return false;
    if (filters.purity && item.details.purity !== filters.purity) return false;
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
        return b.price - a.price; // Default to price high to low
    }
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600 mx-auto"></div>
          <p className="text-gray-600 mt-2">Loading Red Gemstone Jewelry...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* SEO Meta Tags */}
      <title>Red Gemstone Jewelry - Ruby, Garnet & Tourmaline | Ceylon Crown Jewels</title>
      <meta 
        name="description" 
        content="Discover exquisite red gemstone jewelry featuring rubies, garnets, and tourmalines. Premium collection with rings, bracelets, earrings, and pendants. Authentic Ceylon gemstones with certificates." 
      />
      
      {/* Header */}
      <div className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900" data-testid="page-title">Red Gemstone Jewelry</h1>
          
          {/* Mobile Filter & Sort */}
          <div className="mt-4 flex items-center justify-between lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" data-testid="mobile-filter-button">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter & Sort
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80">
                <div className="py-4">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Filter & Sort</h3>
                  <SidebarFilters 
                    jewelry={allJewelry} 
                    filters={filters} 
                    onFiltersChange={setFilters} 
                  />
                </div>
              </SheetContent>
            </Sheet>

            {/* View Toggle */}
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">View as</span>
              <div className="flex border border-gray-300 rounded">
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="rounded-r-none"
                  data-testid="view-list-button"
                >
                  <List className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="rounded-l-none"
                  data-testid="view-grid-button"
                >
                  <Grid className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="lg:grid lg:grid-cols-4 lg:gap-8">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <SidebarFilters 
                jewelry={allJewelry} 
                filters={filters} 
                onFiltersChange={setFilters} 
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Desktop Controls */}
            <div className="hidden lg:flex items-center justify-between mb-6">
              <p className="text-sm text-gray-500" data-testid="results-count">
                {sortedJewelry.length} product{sortedJewelry.length !== 1 ? 's' : ''}
              </p>
              
              <div className="flex items-center space-x-4">
                <Select 
                  value={filters.sortBy} 
                  onValueChange={(value) => setFilters({ ...filters, sortBy: value })}
                >
                  <SelectTrigger className="w-48" data-testid="desktop-sort-select">
                    <SelectValue />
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

                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-500">View as</span>
                  <div className="flex border border-gray-300 rounded">
                    <Button
                      variant={viewMode === 'list' ? 'default' : 'ghost'}
                      size="sm"
                      onClick={() => setViewMode('list')}
                      className="rounded-r-none"
                      data-testid="desktop-view-list-button"
                    >
                      <List className="h-4 w-4" />
                    </Button>
                    <Button
                      variant={viewMode === 'grid' ? 'default' : 'ghost'}
                      size="sm"
                      onClick={() => setViewMode('grid')}
                      className="rounded-l-none"
                      data-testid="desktop-view-grid-button"
                    >
                      <Grid className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            {sortedJewelry.length === 0 ? (
              <div className="text-center py-12" data-testid="no-products-message">
                <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
                <Button 
                  variant="outline" 
                  onClick={() => setFilters({
                    gem: '',
                    color: '',
                    metal: '',
                    type: '',
                    purity: '',
                    priceFrom: '',
                    priceTo: '',
                    sortBy: 'price-high-low'
                  })}
                  className="mt-4"
                  data-testid="clear-filters-button"
                >
                  Clear All Filters
                </Button>
              </div>
            ) : (
              <div className={`grid gap-6 ${
                viewMode === 'grid' 
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
                  : 'grid-cols-1'
              }`} data-testid="products-grid">
                {sortedJewelry.map((item) => (
                  <MinimalProductCard
                    key={item.slug}
                    product={{
                      id: item.slug,
                      name: item.name,
                      price: item.price,
                      currency: item.currency,
                      image: item.thumbnail,
                      slug: item.slug,
                      category: 'red-gemstone-jewelry',
                      description: item.description,
                      details: {
                        metal: item.metal,
                        primaryGem: item.primaryGem,
                        gemWeight: `${item.details.gemWeightCt} ct`,
                        certificate: item.details.certificate
                      }
                    }}
                    productType="red-gemstone-jewelry"
                    className={viewMode === 'list' ? 'flex-row' : ''}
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