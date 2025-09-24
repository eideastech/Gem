import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Helmet } from 'react-helmet-async';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Grid, List, Filter, ChevronDown } from 'lucide-react';
import { MinimalProductCard } from '@/components/MinimalProductCard';

interface SilverBracelet {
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
  bracelets: SilverBracelet[];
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
  
  const totalBracelets = bracelets.length;
  const metalCount = bracelets.filter(b => b.metal === 'Sterling Silver').length;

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
              id="metal-silver"
              checked={filters.metal === 'Sterling Silver'}
              onCheckedChange={(checked) => onFiltersChange({ ...filters, metal: checked ? 'Sterling Silver' : '' })}
              data-testid="metal-silver"
            />
            <Label htmlFor="metal-silver" className="text-sm text-gray-700">Silver ({metalCount})</Label>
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

      {/* Type */}
      <div>
        <Label className="text-sm font-medium text-gray-900 mb-3">Type</Label>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="type-bracelets"
              checked={filters.type === 'Bracelets'}
              onCheckedChange={(checked) => onFiltersChange({ ...filters, type: checked ? 'Bracelets' : '' })}
              data-testid="type-bracelets"
            />
            <Label htmlFor="type-bracelets" className="text-sm text-gray-700">Bracelets ({totalBracelets})</Label>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SilverBracelets() {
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

  const { data: bracelets, isLoading } = useQuery<SilverBracelet[]>({
    queryKey: ['/images/jewelry/silver-bracelets/silver-bracelets.json'],
  });

  // Filter bracelets
  const filteredBracelets = bracelets?.filter(bracelet => {
    if (filters.gem && bracelet.primaryGem !== filters.gem) return false;
    if (filters.metal && bracelet.metal !== filters.metal) return false;
    if (filters.color && getColorFromTags(bracelet.tags || []) !== filters.color) return false;
    if (filters.type && filters.type === 'Bracelets') {
      // All items are bracelets, so this filter doesn't exclude anything
    }
    if (filters.priceFrom && bracelet.price < parseInt(filters.priceFrom)) return false;
    if (filters.priceTo && bracelet.price > parseInt(filters.priceTo)) return false;
    return true;
  }) || [];

  // Sort bracelets
  const sortedBracelets = [...filteredBracelets].sort((a, b) => {
    switch (filters.sortBy) {
      case 'featured':
        // Featured items first, then by name
        if (a.isFeatured !== b.isFeatured) {
          return b.isFeatured ? 1 : -1;
        }
        return a.name.localeCompare(b.name);
      case 'best-selling':
        // Sort by price descending as proxy for best selling, then by name
        if (a.price !== b.price) {
          return b.price - a.price;
        }
        return a.name.localeCompare(b.name);
      case 'price-low-high':
        return a.price - b.price;
      case 'price-high-low':
        return b.price - a.price;
      case 'alphabetical-az':
        return a.name.localeCompare(b.name);
      case 'alphabetical-za':
        return b.name.localeCompare(a.name);
      case 'date-old-new':
        return new Date(a.addedAt).getTime() - new Date(b.addedAt).getTime();
      case 'date-new-old':
        return new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime();
      default:
        return 0;
    }
  });

  const gemstoneCategories = [
    { name: 'Amethyst Bracelets', image: '/images/jewelry/silver-pendants/sterling_silver_amet_8ff96308.jpg' },
    { name: 'Citrine Bracelets', image: '/images/jewelry/silver-pendants/sterling_silver_citr_65e79c22.jpg' },
    { name: 'Garnet Bracelets', image: '/images/jewelry/silver-pendants/sterling_silver_garn_2fe9e0db.jpg' },
    { name: 'Peridot Bracelets', image: '/images/jewelry/silver-pendants/sterling_silver_peri_5f3ea904.jpg' },
    { name: 'Sapphire Bracelets', image: '/images/jewelry/silver-pendants/sterling_silver_sapp_4537b889.jpg' },
    { name: 'Topaz Bracelets', image: '/images/jewelry/silver-pendants/sterling_silver_topa_b4193cc7.jpg' }
  ];

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading silver bracelets...</div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Silver Bracelets - Authentic Ceylon Gemstone Jewelry | Ceylon Crown Jewels</title>
        <meta 
          name="description" 
          content="Discover our exquisite collection of silver bracelets featuring authentic Ceylon gemstones. Shop sterling silver bracelets with amethyst, citrine, garnet, peridot, sapphire, and topaz." 
        />
        <meta property="og:title" content="Silver Bracelets - Ceylon Crown Jewels" />
        <meta property="og:description" content="Elegant silver bracelets with natural gemstones. Understated, versatile, and designed to complement any look." />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Silver Bracelets</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A collection of silver bracelets with natural gemstones. Understated, versatile, and designed to complement any look.
          </p>
        </div>

        {/* SELECTION BY GEMSTONE */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">SELECTION BY GEMSTONE</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {gemstoneCategories.map((category, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div className="aspect-square rounded-lg overflow-hidden mb-3 bg-gray-100">
                  <img 
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                  {category.name}
                </h3>
              </div>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters - Desktop */}
          <div className="hidden lg:block lg:col-span-1">
            <div className="sticky top-4">
              <SidebarFilters 
                bracelets={bracelets || []} 
                filters={filters} 
                onFiltersChange={setFilters} 
              />
            </div>
          </div>

          {/* Products */}
          <div className="lg:col-span-3">
            {/* Mobile Controls */}
            <div className="lg:hidden mb-6 flex items-center justify-between">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="flex items-center gap-2">
                    <Filter className="h-4 w-4" />
                    Filter & Sort
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80">
                  <div className="py-4">
                    <SidebarFilters 
                      bracelets={bracelets || []} 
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
                  className="p-2"
                  data-testid="view-list-button"
                >
                  <List className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="p-2"
                  data-testid="view-grid-button"
                >
                  <Grid className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Desktop View Toggle */}
            <div className="hidden lg:flex items-center justify-between mb-6">
              <div className="text-sm text-gray-600">
                {sortedBracelets.length} product{sortedBracelets.length !== 1 ? 's' : ''}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">View as</span>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="p-2"
                  data-testid="view-list-button"
                >
                  <List className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="p-2"
                  data-testid="view-grid-button"
                >
                  <Grid className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Products Grid */}
            <div className={viewMode === 'grid' 
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" 
              : "space-y-4"
            } data-testid="products-grid">
              {sortedBracelets.map((bracelet) => (
                <MinimalProductCard
                  key={bracelet.slug}
                  ring={bracelet}
                  productType="silver-bracelets"
                />
              ))}
            </div>

            {sortedBracelets.length === 0 && !isLoading && (
              <div className="text-center py-12">
                <p className="text-gray-500">No bracelets found matching your criteria.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}