import { useState, useEffect, useMemo, Component, ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import type { Bracelet } from "@shared/schema";
import MinimalProductCard from "@/components/MinimalProductCard";
import SidebarFilters, { type FilterState } from "@/components/SidebarFilters";
import Breadcrumbs from "@/components/Breadcrumbs";
import BraceletPagination from "@/components/BraceletPagination";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Filter, Grid, List } from "lucide-react";

// Error Boundary to catch React errors
class ErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean; error?: Error }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: any) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container mx-auto px-4 py-8">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h2 className="text-red-800 text-lg font-semibold mb-2">React Error Caught</h2>
            <p className="text-red-600 mb-4">Error: {this.state.error?.message}</p>
            <details className="text-sm text-red-500">
              <summary className="cursor-pointer">Stack trace</summary>
              <pre className="mt-2 whitespace-pre-wrap">{this.state.error?.stack}</pre>
            </details>
            <Button 
              onClick={() => window.location.reload()} 
              className="mt-4"
            >
              Reload Page
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

const ITEMS_PER_PAGE = 12;

function BraceletsPageContent() {
  const [location, navigate] = useLocation();
  const [filtersCollapsed, setFiltersCollapsed] = useState(false);
  
  // Fetch bracelets data
  const { data: bracelets = [], isLoading, error } = useQuery<Bracelet[]>({
    queryKey: ['/images/jewelry/bracelets/bracelets.json'],
  });

  // Parse URL parameters for filters and pagination
  const urlParams = useMemo(() => {
    const searchParams = new URLSearchParams(window.location.search);
    return {
      metal: searchParams.get('metal') || '',
      primaryGem: searchParams.get('gem') || '',
      style: searchParams.get('style') || '',
      priceFrom: searchParams.get('priceFrom') || '',
      priceTo: searchParams.get('priceTo') || '',
      sortBy: searchParams.get('sort') || 'featured',
      inStockOnly: searchParams.get('inStock') === 'true',
      page: parseInt(searchParams.get('page') || '1', 10),
    };
  }, [location]);

  // Initialize filters from URL
  const [filters, setFilters] = useState<FilterState>(() => {
    const allPrices = bracelets.length > 0 ? bracelets.map(b => b.price) : [0, 1000000];
    const minPrice = allPrices.length > 0 ? Math.min(...allPrices) : 0;
    const maxPrice = allPrices.length > 0 ? Math.max(...allPrices) : 1000000;
    
    return {
      metal: urlParams.metal,
      primaryGem: urlParams.primaryGem,
      style: urlParams.style,
      priceRange: [
        urlParams.priceFrom ? parseInt(urlParams.priceFrom, 10) : minPrice,
        urlParams.priceTo ? parseInt(urlParams.priceTo, 10) : maxPrice
      ] as [number, number],
      sortBy: urlParams.sortBy,
      inStockOnly: urlParams.inStockOnly,
    };
  });

  const [currentPage, setCurrentPage] = useState(urlParams.page);

  // Update filters when data loads or URL changes
  useEffect(() => {
    if (bracelets.length > 0) {
      const allPrices = bracelets.map(b => b.price);
      const minPrice = allPrices.length > 0 ? Math.min(...allPrices) : 0;
      const maxPrice = allPrices.length > 0 ? Math.max(...allPrices) : 1000000;
      
      setFilters(prev => ({
        ...prev,
        priceRange: [
          urlParams.priceFrom ? parseInt(urlParams.priceFrom, 10) : minPrice,
          urlParams.priceTo ? parseInt(urlParams.priceTo, 10) : maxPrice
        ] as [number, number]
      }));
    }
  }, [bracelets, urlParams]);

  // Update URL when filters change
  const updateURL = (newFilters: FilterState, newPage: number = 1) => {
    const params = new URLSearchParams();
    
    if (newFilters.metal) params.set('metal', newFilters.metal);
    if (newFilters.primaryGem) params.set('gem', newFilters.primaryGem);
    if (newFilters.style) params.set('style', newFilters.style);
    const allPrices = bracelets.map(b => b.price);
    const minPrice = allPrices.length > 0 ? Math.min(...allPrices) : 0;
    const maxPrice = allPrices.length > 0 ? Math.max(...allPrices) : 1000000;
    
    if (newFilters.priceRange[0] !== minPrice) {
      params.set('priceFrom', newFilters.priceRange[0].toString());
    }
    if (newFilters.priceRange[1] !== maxPrice) {
      params.set('priceTo', newFilters.priceRange[1].toString());
    }
    if (newFilters.sortBy !== 'featured') params.set('sort', newFilters.sortBy);
    if (newFilters.inStockOnly) params.set('inStock', 'true');
    if (newPage > 1) params.set('page', newPage.toString());

    const queryString = params.toString();
    const newPath = `/jewelry/bracelets${queryString ? `?${queryString}` : ''}`;
    navigate(newPath);
  };

  // Handle filter changes
  const handleFiltersChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    setCurrentPage(1);
    updateURL(newFilters, 1);
  };

  // Handle page changes
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    updateURL(filters, page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filter bracelets based on selected filters
  const filteredBracelets = useMemo(() => {
    return bracelets.filter(bracelet => {
      if (filters.metal && bracelet.metal !== filters.metal) return false;
      if (filters.primaryGem && bracelet.primaryGem !== filters.primaryGem) return false;
      if (filters.style && bracelet.style !== filters.style) return false;
      if (bracelet.price < filters.priceRange[0] || bracelet.price > filters.priceRange[1]) return false;
      if (filters.inStockOnly && !bracelet.inStock) return false;
      return true;
    });
  }, [bracelets, filters]);

  // Sort filtered bracelets
  const sortedBracelets = useMemo(() => {
    const sorted = [...filteredBracelets];
    
    switch (filters.sortBy) {
      case 'price-low-high':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-high-low':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        sorted.sort((a, b) => new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime());
        break;
      case 'featured':
      default:
        sorted.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
        break;
    }
    
    return sorted;
  }, [filteredBracelets, filters.sortBy]);

  // Paginate results
  const paginatedBracelets = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return sortedBracelets.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [sortedBracelets, currentPage]);

  const totalPages = Math.ceil(sortedBracelets.length / ITEMS_PER_PAGE);

  // Error state
  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <h2 className="text-red-800 text-lg font-semibold mb-2">Error loading bracelets</h2>
          <p className="text-red-600">Please try refreshing the page or contact support if the problem continues.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-6">
        {/* Breadcrumbs */}
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Jewelry", href: "/jewelry" },
            { label: "Bracelets", href: "/jewelry/bracelets" },
          ]}
        />

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <div>
            <h1 
              className="text-3xl font-bold text-gray-900 mb-2"
              data-testid="bracelets-title"
            >
              Bracelets
            </h1>
            <p className="text-gray-600">
              Discover our exquisite collection of Ceylon bracelet jewelry featuring diamonds, emeralds, sapphires, and rubies
            </p>
          </div>

          {/* Mobile Filters Toggle */}
          <div className="lg:hidden mt-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button 
                  variant="outline" 
                  size="sm"
                  data-testid="mobile-filter-toggle"
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Filters & Sort
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 p-0">
                <div className="h-full overflow-y-auto">
                  <div className="p-4">
                    <h2 className="text-lg font-semibold mb-4">Filters & Sort</h2>
                    <SidebarFilters
                      rings={bracelets as any} // Type compatibility with existing component
                      filters={filters}
                      onFiltersChange={handleFiltersChange}
                      totalResults={filteredBracelets.length}
                    />
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Sidebar Filters */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <SidebarFilters
              rings={bracelets as any} // Type compatibility with existing component
              filters={filters}
              onFiltersChange={handleFiltersChange}
              totalResults={filteredBracelets.length}
            />
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Results Count & Clear Button */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-gray-600">
                {isLoading ? (
                  <Skeleton className="h-4 w-32" />
                ) : (
                  `Showing ${paginatedBracelets.length} of ${filteredBracelets.length} bracelets`
                )}
              </p>
              
              <Button 
                onClick={() => handleFiltersChange({
                  metal: '',
                  primaryGem: '',
                  style: '',
                  priceRange: [
                    bracelets.length > 0 ? Math.min(...bracelets.map(b => b.price)) : 0,
                    bracelets.length > 0 ? Math.max(...bracelets.map(b => b.price)) : 1000000
                  ],
                  sortBy: 'featured',
                  inStockOnly: false,
                })}
                variant="ghost"
                size="sm"
                className="text-gray-600 hover:text-gray-900"
              >
                Clear all filters
              </Button>
            </div>

            {/* Loading State */}
            {isLoading && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
                {Array.from({ length: 8 }).map((_, index) => (
                  <div key={index} className="space-y-3">
                    <Skeleton className="aspect-square w-full rounded-lg" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                ))}
              </div>
            )}

            {/* Products Grid */}
            {!isLoading && paginatedBracelets.length > 0 && (
              <div 
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8"
                data-testid="bracelets-grid"
              >
                {paginatedBracelets.map((bracelet) => (
                  <MinimalProductCard
                    key={bracelet.slug}
                    ring={bracelet as any} // Type conversion for compatibility with component
                    productType="bracelets"
                  />
                ))}
              </div>
            )}

            {/* Empty State */}
            {filteredBracelets.length === 0 && !isLoading && (
              <div className="text-center py-12">
                <div className="bg-gray-50 rounded-lg p-8">
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No bracelets found</h3>
                  <p className="text-gray-600 mb-4">
                    Try adjusting your filters to see more results.
                  </p>
                  <Button 
                    onClick={() => {
                      const allPrices = bracelets.map(b => b.price);
                      const minPrice = allPrices.length > 0 ? Math.min(...allPrices) : 0;
                      const maxPrice = allPrices.length > 0 ? Math.max(...allPrices) : 1000000;
                      
                      handleFiltersChange({
                        metal: '',
                        primaryGem: '',
                        style: '',
                        priceRange: [minPrice, maxPrice],
                        sortBy: 'featured',
                        inStockOnly: false,
                      });
                    }}
                  >
                    Clear all filters
                  </Button>
                </div>
              </div>
            )}

            {/* Pagination */}
            {!isLoading && sortedBracelets.length > ITEMS_PER_PAGE && (
              <BraceletPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BraceletsPage() {
  return (
    <ErrorBoundary>
      <BraceletsPageContent />
    </ErrorBoundary>
  );
}