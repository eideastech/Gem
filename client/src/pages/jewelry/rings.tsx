import { useState, useEffect, useMemo, Component, ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import type { Ring } from "@shared/schema";
import MinimalProductCard from "@/components/MinimalProductCard";
import SidebarFilters, { type FilterState } from "@/components/SidebarFilters";
import Breadcrumbs from "@/components/Breadcrumbs";
import RingPagination from "@/components/RingPagination";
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

function RingsPageContent() {
  const [location, navigate] = useLocation();
  const [filtersCollapsed, setFiltersCollapsed] = useState(false);
  
  // Fetch rings data
  const { data: rings = [], isLoading, error } = useQuery<Ring[]>({
    queryKey: ['/images/jewelry/rings/rings.json'],
    queryFn: async () => {
      const response = await fetch('/images/jewelry/rings/rings.json');
      if (!response.ok) {
        throw new Error('Failed to fetch rings data');
      }
      return response.json();
    },
  });

  // Parse URL parameters
  const urlParams = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    return {
      page: parseInt(params.get('page') || '1'),
      metal: params.get('metal') || '',
      primaryGem: params.get('gem') || '',
      style: params.get('style') || '',
      minPrice: parseInt(params.get('minPrice') || '0'),
      maxPrice: parseInt(params.get('maxPrice') || '999999'),
      sortBy: params.get('sort') || 'newest',
      inStockOnly: params.get('inStock') === 'true',
    };
  }, [location]);

  // Initialize filters from URL (with defensive defaults)
  const [filters, setFilters] = useState<FilterState>(() => {
    return {
      metal: urlParams.metal,
      primaryGem: urlParams.primaryGem,
      style: urlParams.style,
      priceRange: [
        urlParams.minPrice || 0,
        urlParams.maxPrice || 999999
      ] as [number, number],
      sortBy: urlParams.sortBy,
      inStockOnly: urlParams.inStockOnly,
    };
  });

  const [currentPage, setCurrentPage] = useState(urlParams.page);

  // Update filters when rings data loads
  useEffect(() => {
    if (rings.length > 0) {
      const prices = rings.map(ring => ring.price);
      const minPrice = Math.min(...prices);
      const maxPrice = Math.max(...prices);
      
      setFilters(prev => ({
        ...prev,
        priceRange: [
          urlParams.minPrice || minPrice,
          urlParams.maxPrice || maxPrice
        ] as [number, number],
      }));
    }
  }, [rings, urlParams]);

  // Update URL when filters or page changes
  const updateUrl = (newFilters: FilterState, newPage: number) => {
    const params = new URLSearchParams();
    
    if (newPage > 1) params.set('page', newPage.toString());
    if (newFilters.metal) params.set('metal', newFilters.metal);
    if (newFilters.primaryGem) params.set('gem', newFilters.primaryGem);
    if (newFilters.style) params.set('style', newFilters.style);
    if (newFilters.sortBy !== 'newest') params.set('sort', newFilters.sortBy);
    if (newFilters.inStockOnly) params.set('inStock', 'true');
    
    // Only set price params if they differ from the full range
    if (rings.length > 0) {
      const prices = rings.map(ring => ring.price);
      const minPrice = Math.min(...prices);
      const maxPrice = Math.max(...prices);
      
      if (newFilters.priceRange[0] !== minPrice) {
        params.set('minPrice', newFilters.priceRange[0].toString());
      }
      if (newFilters.priceRange[1] !== maxPrice) {
        params.set('maxPrice', newFilters.priceRange[1].toString());
      }
    }
    
    const newUrl = `/jewelry/rings${params.toString() ? '?' + params.toString() : ''}`;
    if (newUrl !== location) {
      navigate(newUrl, { replace: true });
    }
  };

  // Handle filter changes
  const handleFiltersChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    setCurrentPage(1); // Reset to first page when filters change
    updateUrl(newFilters, 1);
  };

  // Handle page changes
  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    updateUrl(filters, newPage);
    // Scroll to top on page change
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filter and sort rings
  const filteredAndSortedRings = useMemo(() => {
    let filtered = [...rings];

    // Apply filters
    if (filters.metal) {
      filtered = filtered.filter(ring => ring.metal === filters.metal);
    }
    if (filters.primaryGem) {
      filtered = filtered.filter(ring => ring.primaryGem === filters.primaryGem);
    }
    if (filters.style) {
      filtered = filtered.filter(ring => ring.style === filters.style);
    }
    if (filters.inStockOnly) {
      filtered = filtered.filter(ring => ring.inStock);
    }
    
    // Price range filter
    filtered = filtered.filter(ring => 
      ring.price >= filters.priceRange[0] && ring.price <= filters.priceRange[1]
    );

    // Apply sorting
    switch (filters.sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'oldest':
        filtered.sort((a, b) => new Date(a.addedAt).getTime() - new Date(b.addedAt).getTime());
        break;
      case 'newest':
      default:
        filtered.sort((a, b) => new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime());
        break;
    }

    return filtered;
  }, [rings, filters]);

  // Paginate results
  const paginatedRings = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return filteredAndSortedRings.slice(startIndex, endIndex);
  }, [filteredAndSortedRings, currentPage]);

  const totalPages = Math.ceil(filteredAndSortedRings.length / ITEMS_PER_PAGE);

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Error Loading Rings</h1>
            <p className="text-gray-600">Sorry, we couldn't load the ring collection. Please try again later.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header with Breadcrumbs */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Breadcrumbs 
            items={[
              { label: "Home", href: "/" },
              { label: "Jewelry", href: "/jewelry" },
              { label: "Rings" }
            ]}
          />
          <h1 className="text-3xl font-medium text-gray-900 mb-2" data-testid="rings-page-title">
            Rings
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Sidebar - Filters */}
          <div className="hidden lg:block lg:w-64 flex-shrink-0">
            {!isLoading && rings.length > 0 && (
              <div className="sticky top-4">
                <SidebarFilters 
                  rings={rings}
                  filters={filters}
                  onFiltersChange={handleFiltersChange}
                  totalResults={filteredAndSortedRings.length}
                />
              </div>
            )}
          </div>

          {/* Main Content Area */}
          <div className="flex-1">
            {/* Mobile Filter Button and Top Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
              {/* Mobile Filter Button */}
              <div className="lg:hidden">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="w-full sm:w-auto" data-testid="mobile-filter-toggle">
                      <Filter className="h-4 w-4 mr-2" />
                      Filter & Sort
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80 p-0">
                    <div className="p-6">
                      {!isLoading && rings.length > 0 && (
                        <SidebarFilters 
                          rings={rings}
                          filters={filters}
                          onFiltersChange={handleFiltersChange}
                          totalResults={filteredAndSortedRings.length}
                        />
                      )}
                    </div>
                  </SheetContent>
                </Sheet>
              </div>

              {/* Results Count and Sort */}
              {!isLoading && (
                <div className="flex items-center justify-between w-full lg:w-auto">
                  <p className="text-sm text-gray-600" data-testid="results-count">
                    Showing {((currentPage - 1) * ITEMS_PER_PAGE) + 1}-{Math.min(currentPage * ITEMS_PER_PAGE, filteredAndSortedRings.length)} of {filteredAndSortedRings.length} {filteredAndSortedRings.length === 1 ? 'product' : 'products'}
                  </p>
                  
                  {/* View Toggle (placeholder for future grid/list view) */}
                  <div className="hidden sm:flex items-center space-x-2">
                    <Button variant="ghost" size="sm" className="text-gray-400">
                      <List className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Grid className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Loading State */}
            {isLoading && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {Array.from({ length: ITEMS_PER_PAGE }).map((_, index) => (
                  <div key={index} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                    <Skeleton className="aspect-square w-full" />
                    <div className="p-3 space-y-2">
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-5 w-1/2" />
                      <Skeleton className="h-3 w-2/3" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Ring Grid */}
            {!isLoading && paginatedRings.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4" data-testid="rings-grid">
                {paginatedRings.map((ring) => (
                  <MinimalProductCard key={ring.slug} ring={ring} />
                ))}
              </div>
            )}

            {/* No Results */}
            {!isLoading && filteredAndSortedRings.length === 0 && rings.length > 0 && (
              <div className="text-center py-16" data-testid="no-results">
                <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-600 mb-4">
                  Try adjusting your filters to see more results.
                </p>
                <Button 
                  onClick={() => handleFiltersChange({
                    metal: "",
                    primaryGem: "",
                    style: "",
                    priceRange: [Math.min(...rings.map(r => r.price)), Math.max(...rings.map(r => r.price))],
                    sortBy: "newest",
                    inStockOnly: false
                  })}
                  variant="outline"
                >
                  Clear All Filters
                </Button>
              </div>
            )}

            {/* Pagination */}
            {!isLoading && totalPages > 1 && (
              <div className="mt-12">
                <RingPagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  totalItems={filteredAndSortedRings.length}
                  itemsPerPage={ITEMS_PER_PAGE}
                  onPageChange={handlePageChange}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RingsPage() {
  return (
    <ErrorBoundary>
      <RingsPageContent />
    </ErrorBoundary>
  );
}