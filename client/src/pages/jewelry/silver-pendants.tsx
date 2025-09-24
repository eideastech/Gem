import { useState, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useLocation, Link } from 'wouter'
import type { Pendant } from '@shared/schema'
import MinimalProductCard from '@/components/MinimalProductCard'
import Breadcrumbs from '@/components/Breadcrumbs'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Filter, Grid, List } from 'lucide-react'

const gemstoneCategories = [
  {
    name: "Amethyst",
    image: "/images/jewelry/silver-pendants/sterling_silver_amet_8ff96308.jpg",
    href: "/jewelry/silver-pendants?gem=Amethyst"
  },
  {
    name: "Citrine", 
    image: "/images/jewelry/silver-pendants/sterling_silver_citr_b6cd8752.jpg",
    href: "/jewelry/silver-pendants?gem=Citrine"
  },
  {
    name: "Garnet",
    image: "/images/jewelry/silver-pendants/sterling_silver_garn_77d35c95.jpg", 
    href: "/jewelry/silver-pendants?gem=Garnet"
  },
  {
    name: "Peridot",
    image: "/images/jewelry/silver-pendants/sterling_silver_peri_5f3ea904.jpg",
    href: "/jewelry/silver-pendants?gem=Peridot"
  },
  {
    name: "Sapphire",
    image: "/images/jewelry/silver-pendants/sterling_silver_sapp_c397feb3.jpg",
    href: "/jewelry/silver-pendants?gem=Sapphire"
  },
  {
    name: "Tourmaline",
    image: "/images/jewelry/silver-pendants/sterling_silver_tour_ec9128fe.jpg",
    href: "/jewelry/silver-pendants?gem=Tourmaline"
  },
  {
    name: "Topaz",
    image: "/images/jewelry/silver-pendants/sterling_silver_topa_6c4aa3a6.jpg",
    href: "/jewelry/silver-pendants?gem=Topaz"
  }
];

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
  pendants: Pendant[];
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

function SidebarFilters({ pendants, filters, onFiltersChange }: SidebarFiltersProps) {
  // Get unique values
  const uniqueGems = Array.from(new Set(pendants.map(p => p.primaryGem))).sort();
  const uniqueColors = Array.from(new Set(pendants.map(p => getColorFromTags(p.tags || [])).filter(Boolean))).sort();
  
  // Dynamic counts
  const gemCounts = uniqueGems.reduce((acc, gem) => {
    acc[gem] = pendants.filter(p => p.primaryGem === gem).length;
    return acc;
  }, {} as Record<string, number>);
  
  const colorCounts = uniqueColors.reduce((acc, color) => {
    acc[color] = pendants.filter(p => getColorFromTags(p.tags || []) === color).length;
    return acc;
  }, {} as Record<string, number>);
  
  const totalPendants = pendants.length;
  const metalCount = pendants.filter(p => p.metal === 'Sterling Silver').length;

  return (
    <div className="w-64 bg-white">
      <div className="p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Filter & Sort</h3>
        
        {/* Sort By */}
        <div className="mb-6">
          <Label className="text-sm font-medium text-gray-900 mb-2">Sort by</Label>
          <Select value={filters.sortBy} onValueChange={(value) => onFiltersChange({ ...filters, sortBy: value })}>
            <SelectTrigger className="w-full">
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
        <div className="mb-6">
          <Label className="text-sm font-medium text-gray-900 mb-2">Price</Label>
          <div className="flex items-center space-x-2">
            <div className="flex-1">
              <Label htmlFor="price-from" className="text-xs text-gray-600">From$</Label>
              <Input
                id="price-from"
                type="number"
                placeholder="0"
                value={filters.priceFrom}
                onChange={(e) => onFiltersChange({ ...filters, priceFrom: e.target.value })}
                className="mt-1"
              />
            </div>
            <span className="text-gray-500 pt-6">-</span>
            <div className="flex-1">
              <Label htmlFor="price-to" className="text-xs text-gray-600">To$</Label>
              <Input
                id="price-to"
                type="number"
                placeholder="1000"
                value={filters.priceTo}
                onChange={(e) => onFiltersChange({ ...filters, priceTo: e.target.value })}
                className="mt-1"
              />
            </div>
          </div>
        </div>

        {/* Metal */}
        <div className="mb-6">
          <Label className="text-sm font-medium text-gray-900 mb-3">Metal</Label>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="metal-silver"
                checked={filters.metal === 'Sterling Silver'}
                onCheckedChange={(checked) => onFiltersChange({ ...filters, metal: checked ? 'Sterling Silver' : '' })}
              />
              <Label htmlFor="metal-silver" className="text-sm text-gray-700">Silver ({metalCount})</Label>
            </div>
          </div>
        </div>

        {/* Gem Type */}
        <div className="mb-6">
          <Label className="text-sm font-medium text-gray-900 mb-3">Gem type</Label>
          <div className="space-y-2">
            {uniqueGems.map(gem => (
              <div key={gem} className="flex items-center space-x-2">
                <Checkbox
                  id={`gem-${gem.toLowerCase()}`}
                  checked={filters.gem === gem}
                  onCheckedChange={(checked) => onFiltersChange({ ...filters, gem: checked ? gem : '' })}
                />
                <Label htmlFor={`gem-${gem.toLowerCase()}`} className="text-sm text-gray-700">
                  {gem} ({gemCounts[gem] || 0})
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Color */}
        <div className="mb-6">
          <Label className="text-sm font-medium text-gray-900 mb-3">Color</Label>
          <div className="space-y-2">
            {uniqueColors.map(color => (
              <div key={color} className="flex items-center space-x-2">
                <Checkbox
                  id={`color-${color.toLowerCase()}`}
                  checked={filters.color === color}
                  onCheckedChange={(checked) => onFiltersChange({ ...filters, color: checked ? color : '' })}
                />
                <Label htmlFor={`color-${color.toLowerCase()}`} className="text-sm text-gray-700">
                  {color} ({colorCounts[color] || 0})
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Type */}
        <div className="mb-6">
          <Label className="text-sm font-medium text-gray-900 mb-3">Type</Label>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="type-pendants"
                checked={filters.type === 'Pendants'}
                onCheckedChange={(checked) => onFiltersChange({ ...filters, type: checked ? 'Pendants' : '' })}
              />
              <Label htmlFor="type-pendants" className="text-sm text-gray-700">Pendants ({totalPendants})</Label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SilverPendantsPage() {
  const [location] = useLocation();
  const [filters, setFilters] = useState<FilterState>({
    gem: '',
    color: '',
    metal: '',
    type: '',
    priceFrom: '',
    priceTo: '',
    sortBy: 'best-selling'
  });
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Parse URL parameters
  useEffect(() => {
    const searchParams = new URLSearchParams(location.split('?')[1] || '');
    const gem = searchParams.get('gem') || '';
    setFilters(prev => ({ ...prev, gem }));
  }, [location]);

  const { data: pendants, isLoading, error } = useQuery({
    queryKey: ['/api/silver-pendants'],
    queryFn: async () => {
      const response = await fetch('/images/jewelry/silver-pendants/silver-pendants.json');
      if (!response.ok) throw new Error('Failed to fetch pendants');
      const data = await response.json();
      return data as Pendant[];
    }
  });

  // Filter pendants
  const filteredPendants = pendants?.filter(pendant => {
    if (filters.gem && pendant.primaryGem !== filters.gem) return false;
    if (filters.metal && pendant.metal !== filters.metal) return false;
    if (filters.color && getColorFromTags(pendant.tags || []) !== filters.color) return false;
    if (filters.type && filters.type === 'Pendants') {
      // All items are pendants, so this filter doesn't exclude anything
    }
    if (filters.priceFrom && pendant.price < parseInt(filters.priceFrom)) return false;
    if (filters.priceTo && pendant.price > parseInt(filters.priceTo)) return false;
    return true;
  }) || [];

  // Sort pendants
  const sortedPendants = [...filteredPendants].sort((a, b) => {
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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              {[1, 2, 3, 4].map(i => (
                <Skeleton key={i} className="h-4 w-full" />
              ))}
            </div>
            <div className="md:col-span-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <Skeleton key={i} className="h-80 w-full" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Unable to load pendants</h1>
          <p className="text-gray-600">Please try refreshing the page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumbs */}
      <div className="border-b">
        <div className="container mx-auto px-4 py-4">
          <Breadcrumbs 
            items={[
              { label: "Home", href: "/" },
              { label: "Jewelry", href: "/jewelry" },
              { label: "Silver Pendants" }
            ]} 
          />
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4" data-testid="silver-pendants-page-title">
            Silver Pendants
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore silver pendants featuring natural gemstones. From minimal everyday necklaces to eye-catching accents.
          </p>
        </div>

        {/* SELECTION BY GEMSTONE Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">SELECTION BY GEMSTONE</h2>
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4 max-w-5xl mx-auto">
            {gemstoneCategories.map((category) => (
              <Link key={category.name} href={category.href} className="group">
                <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg group-hover:scale-105">
                  <div className="aspect-square overflow-hidden bg-white">
                    <img
                      src={category.image}
                      alt={`${category.name} Silver Pendants`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      data-testid={`gemstone-${category.name.toLowerCase()}-image`}
                    />
                  </div>
                  <CardContent className="p-3">
                    <h3 className="text-sm font-semibold text-center text-gray-900 group-hover:text-gray-700" data-testid={`gemstone-${category.name.toLowerCase()}-link`}>
                      {category.name} Pendants
                    </h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex gap-6">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block flex-shrink-0">
            <SidebarFilters
              pendants={pendants || []}
              filters={filters}
              onFiltersChange={setFilters}
            />
          </div>

          {/* Products Section */}
          <div className="flex-1">
            {/* Mobile Filter Button & View Controls */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2 lg:hidden">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="sm" className="gap-2" data-testid="mobile-filter-button">
                      <Filter className="h-4 w-4" />
                      Filter & Sort
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80 overflow-y-auto">
                    <div className="mt-6">
                      <SidebarFilters
                        pendants={pendants || []}
                        filters={filters}
                        onFiltersChange={setFilters}
                      />
                    </div>
                  </SheetContent>
                </Sheet>
              </div>

              {/* View Toggle */}
              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="gap-2"
                  data-testid="view-list-button"
                >
                  <List className="h-4 w-4" />
                  List
                </Button>
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="gap-2"
                  data-testid="view-grid-button"
                >
                  <Grid className="h-4 w-4" />
                  Grid
                </Button>
              </div>
            </div>

            {/* Results */}
            {sortedPendants.length === 0 ? (
              <div className="text-center py-12" data-testid="no-results">
                <p className="text-gray-500 text-lg">No pendants found matching your criteria.</p>
              </div>
            ) : (
              <div
                className={viewMode === 'grid' 
                  ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                  : "space-y-4"
                }
                data-testid="products-grid"
              >
                {sortedPendants.map((pendant) => (
                  <MinimalProductCard
                    key={pendant.slug}
                    ring={pendant}
                    productType="silver-pendants"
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