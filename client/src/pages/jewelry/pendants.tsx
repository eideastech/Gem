import { useState, useEffect, useMemo, Component, ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import type { Pendant } from "@shared/schema";
import MinimalProductCard from "@/components/MinimalProductCard";
import SidebarFilters, { type FilterState } from "@/components/SidebarFilters";
import Breadcrumbs from "@/components/Breadcrumbs";
import PendantPagination from "@/components/PendantPagination";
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

function PendantsPageContent() {
  const [location, navigate] = useLocation();
  const [filtersCollapsed, setFiltersCollapsed] = useState(false);
  
  // Fetch pendants data
  const { data: pendants = [], isLoading, error } = useQuery<Pendant[]>({
    queryKey: ['/images/jewelry/pendants/pendants.json'],
    queryFn: async () => {
      const response = await fetch('/images/jewelry/pendants/pendants.json');
      if (!response.ok) {
        throw new Error('Failed to fetch pendants data');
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
    const allPrices = pendants.length > 0 ? pendants.map(p => p.price) : [0, 1000000];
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

  // Update filters when pendants data changes (for price range)
  useEffect(() => {
    if (pendants.length > 0) {
      const allPrices = pendants.map(p => p.price);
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
  }, [pendants, urlParams]);

  // Update URL when filters change
  const updateURL = (newFilters: FilterState, newPage: number = 1) => {
    const params = new URLSearchParams();
    
    if (newFilters.metal) params.set('metal', newFilters.metal);
    if (newFilters.primaryGem) params.set('gem', newFilters.primaryGem);
    if (newFilters.style) params.set('style', newFilters.style);
    if (newFilters.priceRange[0] !== Math.min(...pendants.map(p => p.price))) {
      params.set('priceFrom', newFilters.priceRange[0].toString());
    }
    if (newFilters.priceRange[1] !== Math.max(...pendants.map(p => p.price))) {
      params.set('priceTo', newFilters.priceRange[1].toString());
    }
    if (newFilters.sortBy !== 'featured') params.set('sort', newFilters.sortBy);
    if (newFilters.inStockOnly) params.set('inStock', 'true');
    if (newPage > 1) params.set('page', newPage.toString());

    const queryString = params.toString();
    const newPath = `/jewelry/pendants${queryString ? `?${queryString}` : ''}`;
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

  // Filter pendants based on selected filters
  const filteredPendants = useMemo(() => {
    return pendants.filter(pendant => {
      if (filters.metal && pendant.metal !== filters.metal) return false;
      if (filters.primaryGem && pendant.primaryGem !== filters.primaryGem) return false;
      if (filters.style && pendant.style !== filters.style) return false;
      if (pendant.price < filters.priceRange[0] || pendant.price > filters.priceRange[1]) return false;
      if (filters.inStockOnly && !pendant.inStock) return false;
      return true;
    });
  }, [pendants, filters]);

  // Sort filtered pendants
  const sortedPendants = useMemo(() => {
    const sorted = [...filteredPendants];
    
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
  }, [filteredPendants, filters.sortBy]);

  // Paginate results
  const paginatedPendants = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return sortedPendants.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [sortedPendants, currentPage]);

  const totalPages = Math.ceil(sortedPendants.length / ITEMS_PER_PAGE);

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <h2 className="text-red-800 text-lg font-semibold mb-2">Loading Error</h2>
          <p className="text-red-600">Failed to load pendants collection. Please try again later.</p>
          <Button onClick={() => window.location.reload()} className="mt-4">
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* SEO Meta Tags */}
      <title>Ceylon Pendants Collection | Ceylon Crown Jewels</title>
      <meta 
        name="description" 
        content="Discover our exquisite collection of Ceylon pendant necklaces featuring emeralds, sapphires, and rubies in 18K gold and platinum settings. Handcrafted luxury pendants from Sri Lanka's finest gemstones." 
      />
      <meta property="og:title" content="Ceylon Pendants Collection | Ceylon Crown Jewels" />
      <meta property="og:description" content="Exquisite Ceylon pendant necklaces featuring emeralds, sapphires, and rubies in luxury settings." />
      <meta property="og:image" content="/images/jewelry/pendants/emerald-halo-pendant-1.jpg" />
      <meta property="og:url" content="https://ceyloncrownjewels.com/jewelry/pendants" />

      <div className="container mx-auto px-4 py-6">
        {/* Breadcrumbs */}
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Jewelry", href: "/jewelry" },
            { label: "Pendants", href: "/jewelry/pendants" }
          ]}
          data-testid="breadcrumbs"
        />

        {/* Page Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 
              className="text-3xl font-bold text-gray-900 mb-2"
              data-testid="pendants-title"
            >
              Pendants
            </h1>
            <p className="text-gray-600">
              {isLoading ? 'Loading...' : `${sortedPendants.length} ${sortedPendants.length === 1 ? 'pendant' : 'pendants'}`}
            </p>
          </div>
          
          {/* Mobile Filter Toggle */}
          <Sheet>
            <SheetTrigger asChild>
              <Button 
                variant="outline" 
                className="md:hidden"
                data-testid="mobile-filter-toggle"
              >
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 p-0">
              <div className="p-4">
                <h2 className="text-lg font-semibold mb-4">Filters</h2>
                {!isLoading && (
                  <SidebarFilters
                    rings={pendants as any} // Type conversion for compatibility
                    filters={filters}
                    onFiltersChange={handleFiltersChange}
                    totalResults={filteredPendants.length}
                  />
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <div className="hidden md:block w-64 flex-shrink-0">
            <div className="sticky top-6">
              {isLoading ? (
                <div className="space-y-4">
                  <Skeleton className="h-8 w-full" />
                  <Skeleton className="h-32 w-full" />
                  <Skeleton className="h-24 w-full" />
                </div>
              ) : (
                <SidebarFilters
                  rings={pendants as any} // Type conversion for compatibility
                  filters={filters}
                  onFiltersChange={handleFiltersChange}
                  totalResults={filteredPendants.length}
                />
              )}
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Loading State */}
            {isLoading && (
              <div 
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8"
                data-testid="pendants-grid"
              >
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="space-y-3">
                    <Skeleton className="aspect-square w-full" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                ))}
              </div>
            )}

            {/* Products Grid */}
            {!isLoading && paginatedPendants.length > 0 && (
              <div 
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8"
                data-testid="pendants-grid"
              >
                {paginatedPendants.map((pendant) => (
                  <MinimalProductCard
                    key={pendant.slug}
                    ring={pendant as any} // Type conversion for compatibility with component
                    productType="pendants"
                  />
                ))}
              </div>
            )}

            {/* Empty State */}
            {filteredPendants.length === 0 && !isLoading && (
              <div className="text-center py-12">
                <div className="bg-gray-50 rounded-lg p-8">
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No pendants found</h3>
                  <p className="text-gray-600 mb-4">
                    Try adjusting your filters to see more results.
                  </p>
                  <Button 
                    onClick={() => handleFiltersChange({
                      metal: '',
                      primaryGem: '',
                      style: '',
                      priceRange: [Math.min(...pendants.map(p => p.price)), Math.max(...pendants.map(p => p.price))],
                      sortBy: 'featured',
                      inStockOnly: false,
                    })}
                  >
                    Clear all filters
                  </Button>
                </div>
              </div>
            )}

            {/* Pagination */}
            {!isLoading && sortedPendants.length > ITEMS_PER_PAGE && (
              <PendantPagination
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

export default function PendantsPage() {
  return (
    <ErrorBoundary>
      <PendantsPageContent />
    </ErrorBoundary>
  );
}