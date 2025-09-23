import { useState, useEffect, useMemo, Component, ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import type { Earring } from "@shared/schema";
import MinimalProductCard from "@/components/MinimalProductCard";
import SidebarFilters, { type FilterState } from "@/components/SidebarFilters";
import Breadcrumbs from "@/components/Breadcrumbs";
import EarringPagination from "../../components/EarringPagination";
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

function EarringsPageContent() {
  const [location, navigate] = useLocation();
  const [filtersCollapsed, setFiltersCollapsed] = useState(false);
  
  // Fetch earrings data
  const { data: earrings = [], isLoading, error } = useQuery<Earring[]>({
    queryKey: ['/images/jewelry/earrings/earrings.json'],
    queryFn: async () => {
      const response = await fetch('/images/jewelry/earrings/earrings.json');
      if (!response.ok) {
        throw new Error('Failed to fetch earrings data');
      }
      return response.json();
    },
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
    const allPrices = earrings.length > 0 ? earrings.map(e => e.price) : [0, 1000000];
    const minPrice = Math.min(...allPrices);
    const maxPrice = Math.max(...allPrices);
    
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

  // Update filters when earrings data changes (for price range)
  useEffect(() => {
    if (earrings.length > 0) {
      const allPrices = earrings.map(e => e.price);
      const minPrice = Math.min(...allPrices);
      const maxPrice = Math.max(...allPrices);
      
      setFilters(prev => ({
        ...prev,
        priceRange: [
          urlParams.priceFrom ? parseInt(urlParams.priceFrom, 10) : minPrice,
          urlParams.priceTo ? parseInt(urlParams.priceTo, 10) : maxPrice
        ] as [number, number]
      }));
    }
  }, [earrings, urlParams.priceFrom, urlParams.priceTo]);

  // Update URL when filters change
  const updateURL = (newFilters: FilterState, newPage: number = 1) => {
    const searchParams = new URLSearchParams();
    
    if (newFilters.metal) searchParams.set('metal', newFilters.metal);
    if (newFilters.primaryGem) searchParams.set('gem', newFilters.primaryGem);
    if (newFilters.style) searchParams.set('style', newFilters.style);
    if (newFilters.priceRange[0] > 0) searchParams.set('priceFrom', newFilters.priceRange[0].toString());
    if (newFilters.priceRange[1] < 1000000) searchParams.set('priceTo', newFilters.priceRange[1].toString());
    if (newFilters.sortBy !== 'featured') searchParams.set('sort', newFilters.sortBy);
    if (newFilters.inStockOnly) searchParams.set('inStock', 'true');
    if (newPage > 1) searchParams.set('page', newPage.toString());
    
    const newUrl = '/jewelry/earrings' + (searchParams.toString() ? `?${searchParams.toString()}` : '');
    navigate(newUrl, { replace: true });
  };

  const handleFiltersChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    setCurrentPage(1);
    updateURL(newFilters, 1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    updateURL(filters, page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filter and sort earrings
  const filteredEarrings = useMemo(() => {
    let result = [...earrings];

    // Apply filters
    if (filters.metal) {
      result = result.filter(earring => earring.metal === filters.metal);
    }
    if (filters.primaryGem) {
      result = result.filter(earring => earring.primaryGem === filters.primaryGem);
    }
    if (filters.style) {
      result = result.filter(earring => earring.style === filters.style);
    }
    if (filters.inStockOnly) {
      result = result.filter(earring => earring.inStock);
    }

    // Apply price filter
    result = result.filter(earring => 
      earring.price >= filters.priceRange[0] && earring.price <= filters.priceRange[1]
    );

    // Apply sorting
    switch (filters.sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort((a, b) => new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime());
        break;
      case 'featured':
      default:
        result.sort((a, b) => {
          if (a.isFeatured && !b.isFeatured) return -1;
          if (!a.isFeatured && b.isFeatured) return 1;
          return new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime();
        });
        break;
    }

    return result;
  }, [earrings, filters]);

  // Pagination
  const totalPages = Math.ceil(filteredEarrings.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedEarrings = filteredEarrings.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // Update document title
  useEffect(() => {
    document.title = "Ceylon Earrings Collection | Ceylon Crown Jewels";
  }, []);

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-8">
          <div className="flex gap-8">
            {/* Sidebar Skeleton */}
            <div className="hidden lg:block w-64 flex-shrink-0">
              <div className="sticky top-4">
                <Skeleton className="h-8 w-32 mb-4" />
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="border-b border-gray-200 py-4">
                    <Skeleton className="h-5 w-24 mb-3" />
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-3/4" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Main Content Skeleton */}
            <div className="flex-1">
              <Skeleton className="h-6 w-48 mb-6" />
              <Skeleton className="h-8 w-64 mb-6" />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="border border-gray-200 rounded-lg overflow-hidden">
                    <Skeleton className="w-full aspect-square" />
                    <div className="p-3 space-y-2">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-2/3" />
                      <Skeleton className="h-4 w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Failed to Load Earrings</h2>
          <p className="text-gray-600 mb-6">There was an error loading the earrings collection.</p>
          <Button onClick={() => window.location.reload()}>
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Jewelry", href: "/jewelry" },
    { label: "Earrings" }
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-4">
              <SidebarFilters
                rings={earrings as any} // Type conversion for compatibility
                filters={filters}
                onFiltersChange={handleFiltersChange}
                totalResults={filteredEarrings.length}
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Breadcrumbs */}
            <Breadcrumbs items={breadcrumbItems} />

            {/* Page Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2" data-testid="earrings-title">
                  Earrings
                </h1>
                <p className="text-gray-600" data-testid="results-count">
                  {filteredEarrings.length} {filteredEarrings.length === 1 ? 'item' : 'items'}
                </p>
              </div>

              {/* Mobile Filter Toggle */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button 
                    variant="outline" 
                    className="lg:hidden"
                    data-testid="mobile-filter-toggle"
                  >
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 overflow-y-auto">
                  <div className="py-4">
                    <h2 className="text-lg font-semibold mb-4">Filter Earrings</h2>
                    <SidebarFilters
                      rings={earrings as any} // Type conversion for compatibility
                      filters={filters}
                      onFiltersChange={handleFiltersChange}
                      totalResults={filteredEarrings.length}
                    />
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            {/* Products Grid */}
            <div 
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8"
              data-testid="earrings-grid"
            >
              {paginatedEarrings.map((earring) => (
                <MinimalProductCard
                  key={earring.slug}
                  ring={earring as any} // Type conversion for compatibility with component
                  productType="earrings"
                />
              ))}
            </div>

            {/* Empty State */}
            {filteredEarrings.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <Filter className="h-12 w-12 mx-auto" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No earrings found</h3>
                <p className="text-gray-600 mb-6">
                  Try adjusting your filters to see more results.
                </p>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    const defaultFilters: FilterState = {
                      metal: '',
                      primaryGem: '',
                      style: '',
                      priceRange: [0, 1000000],
                      sortBy: 'featured',
                      inStockOnly: false,
                    };
                    handleFiltersChange(defaultFilters);
                  }}
                >
                  Clear All Filters
                </Button>
              </div>
            )}

            {/* Pagination */}
            {filteredEarrings.length > ITEMS_PER_PAGE && (
              <EarringPagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalItems={filteredEarrings.length}
                itemsPerPage={ITEMS_PER_PAGE}
                onPageChange={handlePageChange}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EarringsPage() {
  return (
    <ErrorBoundary>
      <EarringsPageContent />
    </ErrorBoundary>
  );
}