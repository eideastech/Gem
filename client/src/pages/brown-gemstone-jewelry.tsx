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

interface BrownGemstoneJewelry {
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
  jewelry: BrownGemstoneJewelry[];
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
            <SelectItem value="alphabetical-asc">Alphabetically, A-Z</SelectItem>
            <SelectItem value="alphabetical-desc">Alphabetically, Z-A</SelectItem>
            <SelectItem value="price-asc">Price, low to high</SelectItem>
            <SelectItem value="price-desc">Price, high to low</SelectItem>
            <SelectItem value="date-asc">Date, old to new</SelectItem>
            <SelectItem value="date-desc">Date, new to old</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Price Range */}
      <div>
        <Label className="text-sm font-medium text-gray-900 mb-3">Price</Label>
        <div className="flex items-center space-x-2">
          <div className="flex-1">
            <Input
              placeholder="From $"
              value={filters.priceFrom}
              onChange={(e) => onFiltersChange({ ...filters, priceFrom: e.target.value })}
              data-testid="price-from-input"
            />
          </div>
          <span className="text-gray-500">-</span>
          <div className="flex-1">
            <Input
              placeholder="To $"
              value={filters.priceTo}
              onChange={(e) => onFiltersChange({ ...filters, priceTo: e.target.value })}
              data-testid="price-to-input"
            />
          </div>
        </div>
      </div>

      {/* Metal Filter */}
      <div>
        <Label className="text-sm font-medium text-gray-900 mb-3">Metal</Label>
        <div className="space-y-2">
          {uniqueMetals.map((metal) => (
            <div key={metal} className="flex items-center space-x-2">
              <Checkbox
                id={`metal-${metal}`}
                checked={filters.metal === metal}
                onCheckedChange={(checked) => 
                  onFiltersChange({ 
                    ...filters, 
                    metal: checked ? metal : '' 
                  })
                }
                data-testid={`filter-metal-${metal.toLowerCase().replace(/\s+/g, '-')}`}
              />
              <Label 
                htmlFor={`metal-${metal}`} 
                className="text-sm text-gray-700 cursor-pointer"
              >
                {metal}({metalCounts[metal]})
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Gem Type Filter */}
      <div>
        <Label className="text-sm font-medium text-gray-900 mb-3">Gem type</Label>
        <div className="space-y-2">
          {uniqueGems.map((gem) => (
            <div key={gem} className="flex items-center space-x-2">
              <Checkbox
                id={`gem-${gem}`}
                checked={filters.gem === gem}
                onCheckedChange={(checked) => 
                  onFiltersChange({ 
                    ...filters, 
                    gem: checked ? gem : '' 
                  })
                }
                data-testid={`filter-gem-${gem.toLowerCase().replace(/\s+/g, '-')}`}
              />
              <Label 
                htmlFor={`gem-${gem}`} 
                className="text-sm text-gray-700 cursor-pointer"
              >
                {gem}({gemCounts[gem]})
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Color Filter */}
      <div>
        <Label className="text-sm font-medium text-gray-900 mb-3">Color</Label>
        <div className="space-y-2">
          {uniqueColors.map((color) => (
            <div key={color} className="flex items-center space-x-2">
              <Checkbox
                id={`color-${color}`}
                checked={filters.color === color}
                onCheckedChange={(checked) => 
                  onFiltersChange({ 
                    ...filters, 
                    color: checked ? color : '' 
                  })
                }
                data-testid={`filter-color-${color.toLowerCase()}`}
              />
              <Label 
                htmlFor={`color-${color}`} 
                className="text-sm text-gray-700 cursor-pointer"
              >
                {color}({colorCounts[color]})
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Type Filter */}
      <div>
        <Label className="text-sm font-medium text-gray-900 mb-3">Type</Label>
        <div className="space-y-2">
          {uniqueTypes.map((type) => (
            <div key={type} className="flex items-center space-x-2">
              <Checkbox
                id={`type-${type}`}
                checked={filters.type === type}
                onCheckedChange={(checked) => 
                  onFiltersChange({ 
                    ...filters, 
                    type: checked ? type : '' 
                  })
                }
                data-testid={`filter-type-${type.toLowerCase()}`}
              />
              <Label 
                htmlFor={`type-${type}`} 
                className="text-sm text-gray-700 cursor-pointer"
              >
                {type}({typeCounts[type]})
              </Label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function BrownGemstoneJewelryPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filters, setFilters] = useState<FilterState>({
    gem: '',
    color: '',
    metal: '',
    type: '',
    priceFrom: '',
    priceTo: '',
    sortBy: 'featured'
  });

  const { data: jewelry = [], isLoading } = useQuery<BrownGemstoneJewelry[]>({
    queryKey: ['/images/jewelry/brown-gemstone/brown-gemstone-jewelry.json'],
    enabled: true,
  });

  // Apply filters and sorting
  let filteredJewelry = [...jewelry];

  // Apply filters
  if (filters.gem) {
    filteredJewelry = filteredJewelry.filter(item => item.primaryGem === filters.gem);
  }
  if (filters.color) {
    filteredJewelry = filteredJewelry.filter(item => 
      getColorFromTags(item.tags || []) === filters.color
    );
  }
  if (filters.metal) {
    filteredJewelry = filteredJewelry.filter(item => item.metal === filters.metal);
  }
  if (filters.type) {
    filteredJewelry = filteredJewelry.filter(item => item.type === filters.type);
  }
  if (filters.priceFrom) {
    const priceFrom = parseFloat(filters.priceFrom);
    filteredJewelry = filteredJewelry.filter(item => item.price >= priceFrom);
  }
  if (filters.priceTo) {
    const priceTo = parseFloat(filters.priceTo);
    filteredJewelry = filteredJewelry.filter(item => item.price <= priceTo);
  }

  // Apply sorting
  switch (filters.sortBy) {
    case 'featured':
      filteredJewelry.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
      break;
    case 'alphabetical-asc':
      filteredJewelry.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'alphabetical-desc':
      filteredJewelry.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case 'price-asc':
      filteredJewelry.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      filteredJewelry.sort((a, b) => b.price - a.price);
      break;
    case 'date-asc':
      filteredJewelry.sort((a, b) => new Date(a.addedAt || '').getTime() - new Date(b.addedAt || '').getTime());
      break;
    case 'date-desc':
      filteredJewelry.sort((a, b) => new Date(b.addedAt || '').getTime() - new Date(a.addedAt || '').getTime());
      break;
  }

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

  const hasActiveFilters = filters.gem || filters.color || filters.metal || filters.type || filters.priceFrom || filters.priceTo;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <div className="animate-spin w-8 h-8 border-2 border-amber-600 border-t-transparent rounded-full mx-auto"></div>
            <p className="text-gray-600 mt-4">Loading brown gemstone jewelry...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* SEO Meta Tags */}
      <title>Brown Gemstone Jewelry - Smoky Quartz, Cognac Diamonds, Tiger's Eye | Ceylon Crown Jewels</title>
      <meta 
        name="description" 
        content="Discover our exquisite brown gemstone jewelry collection featuring smoky quartz rings, cognac diamond pendants, tiger's eye bracelets, and hessonite garnet pieces. Luxury brown jewelry with authentic Ceylon stones." 
      />
      <meta property="og:title" content="Brown Gemstone Jewelry Collection | Ceylon Crown Jewels" />
      <meta property="og:description" content="Browse luxury brown gemstone jewelry including smoky quartz, cognac diamonds, tiger's eye, and more. Handcrafted pieces with authentic Ceylon stones." />
      <meta property="og:type" content="website" />
      
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-amber-900 mb-4" data-testid="page-title">
              Brown Gemstone Jewelry
            </h1>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <p className="text-gray-600" data-testid="results-count">
                {filteredJewelry.length} products
              </p>
              
              {/* Desktop View Controls */}
              <div className="hidden md:flex items-center gap-4">
                {hasActiveFilters && (
                  <Button
                    variant="outline"
                    onClick={clearFilters}
                    className="text-sm border-amber-200 text-amber-700 hover:bg-amber-50"
                    data-testid="clear-filters-button"
                  >
                    Clear all filters
                  </Button>
                )}
                <div className="flex items-center gap-2">
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                    className={viewMode === 'list' ? 'bg-amber-600 hover:bg-amber-700' : 'border-amber-200 text-amber-700 hover:bg-amber-50'}
                    data-testid="view-list-button"
                  >
                    <List className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                    className={viewMode === 'grid' ? 'bg-amber-600 hover:bg-amber-700' : 'border-amber-200 text-amber-700 hover:bg-amber-50'}
                    data-testid="view-grid-button"
                  >
                    <Grid className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Mobile Filter & Sort */}
              <div className="md:hidden flex items-center gap-2 w-full">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button 
                      variant="outline" 
                      className="flex-1 border-amber-200 text-amber-700 hover:bg-amber-50"
                      data-testid="mobile-filter-button"
                    >
                      <Filter className="w-4 h-4 mr-2" />
                      Filter & Sort
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="bottom" className="h-[80vh] overflow-y-auto">
                    <div className="py-6">
                      <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-semibold text-amber-900">Filter & Sort</h3>
                        {hasActiveFilters && (
                          <Button
                            variant="outline"
                            onClick={clearFilters}
                            className="text-sm border-amber-200 text-amber-700 hover:bg-amber-50"
                          >
                            Clear all
                          </Button>
                        )}
                      </div>
                      <SidebarFilters 
                        jewelry={jewelry} 
                        filters={filters} 
                        onFiltersChange={setFilters}
                      />
                    </div>
                  </SheetContent>
                </Sheet>
                
                <div className="flex gap-1">
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                    className={viewMode === 'list' ? 'bg-amber-600 hover:bg-amber-700' : 'border-amber-200 text-amber-700 hover:bg-amber-50'}
                  >
                    <List className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                    className={viewMode === 'grid' ? 'bg-amber-600 hover:bg-amber-700' : 'border-amber-200 text-amber-700 hover:bg-amber-50'}
                  >
                    <Grid className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-8">
            {/* Desktop Sidebar */}
            <div className="hidden lg:block w-64 flex-shrink-0">
              <div className="bg-amber-50 p-6 rounded-lg border border-amber-100 sticky top-8">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-amber-900">Filters</h3>
                  {hasActiveFilters && (
                    <Button
                      variant="outline"
                      onClick={clearFilters}
                      className="text-sm border-amber-200 text-amber-700 hover:bg-amber-100"
                      data-testid="clear-filters-button"
                    >
                      Clear all
                    </Button>
                  )}
                </div>
                <SidebarFilters 
                  jewelry={jewelry} 
                  filters={filters} 
                  onFiltersChange={setFilters}
                />
              </div>
            </div>

            {/* Product Grid */}
            <div className="flex-1">
              {filteredJewelry.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
                  <Button
                    variant="outline"
                    onClick={clearFilters}
                    className="mt-4 border-amber-200 text-amber-700 hover:bg-amber-50"
                  >
                    Clear filters
                  </Button>
                </div>
              ) : (
                <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' : 'space-y-4'}>
                  {filteredJewelry.map((item) => (
                    <MinimalProductCard
                      key={item.slug}
                      ring={item}
                      productType="brown-gemstone-jewelry"
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}