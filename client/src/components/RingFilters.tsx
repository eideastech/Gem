import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { X, Filter } from "lucide-react";
import type { Ring } from "@shared/schema";

export interface FilterState {
  metal: string;
  primaryGem: string;
  style: string;
  priceRange: [number, number];
  sortBy: string;
  inStockOnly: boolean;
}

interface RingFiltersProps {
  rings: Ring[];
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export default function RingFilters({ 
  rings, 
  filters, 
  onFiltersChange, 
  isCollapsed = false, 
  onToggleCollapse 
}: RingFiltersProps) {
  
  // Extract unique values from rings data (with defensive checks)
  const metals = rings.length > 0 ? Array.from(new Set(rings.map(ring => ring.metal))).sort() : [];
  const gems = rings.length > 0 ? Array.from(new Set(rings.map(ring => ring.primaryGem))).sort() : [];
  const styles = rings.length > 0 ? Array.from(new Set(rings.map(ring => ring.style))).sort() : [];
  
  // Calculate price range (with defensive checks)
  const prices = rings.length > 0 ? rings.map(ring => ring.price) : [0, 999999];
  const minPrice = prices.length > 0 ? Math.min(...prices) : 0;
  const maxPrice = prices.length > 0 ? Math.max(...prices) : 999999;
  const priceStep = maxPrice > minPrice ? Math.ceil((maxPrice - minPrice) / 100) * 5 : 1000; // Round to nearest 5

  const updateFilter = (key: keyof FilterState, value: any) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const clearFilters = () => {
    onFiltersChange({
      metal: "",
      primaryGem: "",
      style: "",
      priceRange: [minPrice, maxPrice],
      sortBy: "newest",
      inStockOnly: false
    });
  };

  const hasActiveFilters = 
    filters.metal !== "" || 
    filters.primaryGem !== "" || 
    filters.style !== "" ||
    filters.priceRange[0] !== minPrice ||
    filters.priceRange[1] !== maxPrice ||
    filters.inStockOnly;

  const formatPrice = (price: number) => {
    return `LKR ${price.toLocaleString()}`;
  };

  if (isCollapsed) {
    return (
      <div className="mb-6">
        <Button 
          onClick={onToggleCollapse}
          variant="outline" 
          className="w-full md:w-auto"
          data-testid="show-filters-button"
        >
          <Filter className="h-4 w-4 mr-2" />
          Show Filters
          {hasActiveFilters && (
            <Badge variant="secondary" className="ml-2">
              {Object.values(filters).filter(v => v !== "" && v !== false).length}
            </Badge>
          )}
        </Button>
      </div>
    );
  }

  return (
    <Card className="mb-6" data-testid="ring-filters">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filter Rings
          </CardTitle>
          <div className="flex items-center gap-2">
            {hasActiveFilters && (
              <Button 
                onClick={clearFilters} 
                variant="ghost" 
                size="sm"
                data-testid="clear-filters-button"
              >
                <X className="h-4 w-4 mr-1" />
                Clear
              </Button>
            )}
            {onToggleCollapse && (
              <Button 
                onClick={onToggleCollapse}
                variant="ghost" 
                size="sm"
                data-testid="hide-filters-button"
              >
                Hide
              </Button>
            )}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Sort By */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Sort By</label>
          <Select 
            value={filters.sortBy || undefined} 
            onValueChange={(value) => updateFilter('sortBy', value || "newest")}
          >
            <SelectTrigger data-testid="sort-select">
              <SelectValue placeholder="Sort by..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="oldest">Oldest First</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="name">Name: A to Z</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Metal Filter */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Metal</label>
          <Select 
            value={filters.metal || undefined} 
            onValueChange={(value) => updateFilter('metal', value || "")}
          >
            <SelectTrigger data-testid="metal-select">
              <SelectValue placeholder="Any metal" />
            </SelectTrigger>
            <SelectContent>
              {metals.map(metal => (
                <SelectItem key={metal} value={String(metal)}>{metal}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Primary Gem Filter */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Primary Gemstone</label>
          <Select 
            value={filters.primaryGem || undefined} 
            onValueChange={(value) => updateFilter('primaryGem', value || "")}
          >
            <SelectTrigger data-testid="gem-select">
              <SelectValue placeholder="Any gemstone" />
            </SelectTrigger>
            <SelectContent>
              {gems.map(gem => (
                <SelectItem key={gem} value={String(gem)}>{gem}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Style Filter */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Style</label>
          <Select 
            value={filters.style || undefined} 
            onValueChange={(value) => updateFilter('style', value || "")}
          >
            <SelectTrigger data-testid="style-select">
              <SelectValue placeholder="Any style" />
            </SelectTrigger>
            <SelectContent>
              {styles.map(style => (
                <SelectItem key={style} value={String(style)}>{style}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Price Range Filter */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-gray-700">Price Range</label>
          <div className="px-2">
            <Slider
              min={minPrice}
              max={maxPrice}
              step={priceStep}
              value={filters.priceRange}
              onValueChange={(value) => updateFilter('priceRange', value)}
              className="w-full"
              data-testid="price-slider"
            />
          </div>
          <div className="flex justify-between text-sm text-gray-600">
            <span data-testid="price-min">{formatPrice(filters.priceRange[0])}</span>
            <span data-testid="price-max">{formatPrice(filters.priceRange[1])}</span>
          </div>
        </div>

        {/* In Stock Only */}
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="inStockOnly"
            checked={filters.inStockOnly}
            onChange={(e) => updateFilter('inStockOnly', e.target.checked)}
            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            data-testid="in-stock-checkbox"
          />
          <label htmlFor="inStockOnly" className="text-sm font-medium text-gray-700">
            In Stock Only
          </label>
        </div>

        {/* Active Filters Summary */}
        {hasActiveFilters && (
          <div className="pt-4 border-t">
            <div className="flex flex-wrap gap-2">
              {filters.metal && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  Metal: {filters.metal}
                  <button 
                    onClick={() => updateFilter('metal', '')}
                    className="ml-1 hover:bg-gray-300 rounded-full p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              {filters.primaryGem && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  Gem: {filters.primaryGem}
                  <button 
                    onClick={() => updateFilter('primaryGem', '')}
                    className="ml-1 hover:bg-gray-300 rounded-full p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              {filters.style && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  Style: {filters.style}
                  <button 
                    onClick={() => updateFilter('style', '')}
                    className="ml-1 hover:bg-gray-300 rounded-full p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              {filters.inStockOnly && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  In Stock Only
                  <button 
                    onClick={() => updateFilter('inStockOnly', false)}
                    className="ml-1 hover:bg-gray-300 rounded-full p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}