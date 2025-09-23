import { useState } from "react";
import { ChevronDown, X, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Ring } from "@shared/schema";

export interface FilterState {
  metal: string;
  primaryGem: string;
  style: string;
  priceRange: [number, number];
  sortBy: string;
  inStockOnly: boolean;
}

interface SidebarFiltersProps {
  rings: Ring[];
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  totalResults: number;
  className?: string;
}

interface AccordionSectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function AccordionSection({ title, children, defaultOpen = true }: AccordionSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-gray-200 py-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full text-left text-sm font-medium text-gray-900 hover:text-gray-700"
        data-testid={`filter-section-${title.toLowerCase().replace(/\s+/g, '-')}`}
      >
        {title}
        <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="mt-3 space-y-2">
          {children}
        </div>
      )}
    </div>
  );
}

export default function SidebarFilters({ rings, filters, onFiltersChange, totalResults, className = "" }: SidebarFiltersProps) {
  // Get unique values for filters
  const uniqueMetals = Array.from(new Set(rings.map(r => r.metal))).sort();
  const uniqueGems = Array.from(new Set(rings.map(r => r.primaryGem))).sort();
  const uniqueStyles = Array.from(new Set(rings.map(r => r.style))).sort();
  
  // Price range calculation
  const allPrices = rings.map(r => r.price);
  const minPrice = Math.min(...allPrices);
  const maxPrice = Math.max(...allPrices);

  const handleMetalChange = (metal: string, checked: boolean) => {
    onFiltersChange({
      ...filters,
      metal: checked ? metal : ""
    });
  };

  const handleGemChange = (gem: string, checked: boolean) => {
    onFiltersChange({
      ...filters,
      primaryGem: checked ? gem : ""
    });
  };

  const handleStyleChange = (style: string, checked: boolean) => {
    onFiltersChange({
      ...filters,
      style: checked ? style : ""
    });
  };

  const handlePriceFromChange = (value: string) => {
    const newMin = value ? parseInt(value) : minPrice;
    onFiltersChange({
      ...filters,
      priceRange: [newMin, filters.priceRange[1]]
    });
  };

  const handlePriceToChange = (value: string) => {
    const newMax = value ? parseInt(value) : maxPrice;
    onFiltersChange({
      ...filters,
      priceRange: [filters.priceRange[0], newMax]
    });
  };

  const handleInStockChange = (checked: boolean) => {
    onFiltersChange({
      ...filters,
      inStockOnly: checked
    });
  };

  const clearAllFilters = () => {
    onFiltersChange({
      metal: "",
      primaryGem: "",
      style: "",
      priceRange: [minPrice, maxPrice],
      sortBy: "newest",
      inStockOnly: false
    });
  };

  const hasActiveFilters = filters.metal || filters.primaryGem || filters.style || 
    filters.priceRange[0] !== minPrice || filters.priceRange[1] !== maxPrice || filters.inStockOnly;

  return (
    <div className={`bg-white ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Filter className="h-5 w-5 text-gray-500" />
          <h2 className="text-lg font-medium text-gray-900">Filter & Sort</h2>
        </div>
        {hasActiveFilters && (
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={clearAllFilters}
            className="text-gray-500 hover:text-gray-700"
            data-testid="clear-all-filters"
          >
            <X className="h-4 w-4 mr-1" />
            Clear
          </Button>
        )}
      </div>

      {/* Sort Section */}
      <div className="mb-6">
        <Label className="text-sm font-medium text-gray-900 mb-2 block">Sort by</Label>
        <Select value={filters.sortBy} onValueChange={(value) => onFiltersChange({ ...filters, sortBy: value })}>
          <SelectTrigger className="w-full" data-testid="sort-select">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Featured</SelectItem>
            <SelectItem value="price-low">Price, low to high</SelectItem>
            <SelectItem value="price-high">Price, high to low</SelectItem>
            <SelectItem value="name">Alphabetically, A-Z</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Results Count */}
      <div className="mb-6 p-3 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-600" data-testid="sidebar-results-count">
          {totalResults} {totalResults === 1 ? 'product' : 'products'}
        </p>
      </div>

      {/* Filter Sections */}
      <div className="space-y-0">
        {/* Availability */}
        <AccordionSection title="Availability">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="in-stock"
              checked={filters.inStockOnly}
              onCheckedChange={handleInStockChange}
              data-testid="filter-in-stock"
            />
            <Label htmlFor="in-stock" className="text-sm">In stock only</Label>
          </div>
        </AccordionSection>

        {/* Price */}
        <AccordionSection title="Price">
          <div className="flex items-center space-x-2">
            <div className="flex-1">
              <Label className="text-xs text-gray-500 mb-1 block">From</Label>
              <Input
                type="number"
                placeholder={minPrice.toString()}
                value={filters.priceRange[0] === minPrice ? "" : filters.priceRange[0].toString()}
                onChange={(e) => handlePriceFromChange(e.target.value)}
                className="text-sm"
                data-testid="price-from-input"
              />
            </div>
            <span className="text-gray-400 mt-5">-</span>
            <div className="flex-1">
              <Label className="text-xs text-gray-500 mb-1 block">To</Label>
              <Input
                type="number"
                placeholder={maxPrice.toString()}
                value={filters.priceRange[1] === maxPrice ? "" : filters.priceRange[1].toString()}
                onChange={(e) => handlePriceToChange(e.target.value)}
                className="text-sm"
                data-testid="price-to-input"
              />
            </div>
          </div>
        </AccordionSection>

        {/* Metal */}
        <AccordionSection title="Metal">
          <div className="space-y-2">
            {uniqueMetals.map((metal) => {
              const count = rings.filter(r => r.metal === metal).length;
              return (
                <div key={metal} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id={`metal-${metal}`}
                      checked={filters.metal === metal}
                      onCheckedChange={(checked) => handleMetalChange(metal, !!checked)}
                      data-testid={`filter-metal-${metal.toLowerCase().replace(/\s+/g, '-')}`}
                    />
                    <Label htmlFor={`metal-${metal}`} className="text-sm">{metal}</Label>
                  </div>
                  <span className="text-xs text-gray-500">({count})</span>
                </div>
              );
            })}
          </div>
        </AccordionSection>

        {/* Gem type */}
        <AccordionSection title="Gem type">
          <div className="space-y-2">
            {uniqueGems.map((gem) => {
              const count = rings.filter(r => r.primaryGem === gem).length;
              return (
                <div key={gem} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id={`gem-${gem}`}
                      checked={filters.primaryGem === gem}
                      onCheckedChange={(checked) => handleGemChange(gem, !!checked)}
                      data-testid={`filter-gem-${gem.toLowerCase().replace(/\s+/g, '-')}`}
                    />
                    <Label htmlFor={`gem-${gem}`} className="text-sm">{gem}</Label>
                  </div>
                  <span className="text-xs text-gray-500">({count})</span>
                </div>
              );
            })}
          </div>
        </AccordionSection>

        {/* Style */}
        <AccordionSection title="Style">
          <div className="space-y-2">
            {uniqueStyles.map((style) => {
              const count = rings.filter(r => r.style === style).length;
              return (
                <div key={style} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id={`style-${style}`}
                      checked={filters.style === style}
                      onCheckedChange={(checked) => handleStyleChange(style, !!checked)}
                      data-testid={`filter-style-${style.toLowerCase().replace(/\s+/g, '-')}`}
                    />
                    <Label htmlFor={`style-${style}`} className="text-sm">{style}</Label>
                  </div>
                  <span className="text-xs text-gray-500">({count})</span>
                </div>
              );
            })}
          </div>
        </AccordionSection>
      </div>
    </div>
  );
}