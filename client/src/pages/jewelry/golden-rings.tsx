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
import { Link } from "wouter";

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

function GoldenRingsPageContent() {
  const [location, navigate] = useLocation();
  const [filtersCollapsed, setFiltersCollapsed] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
  // Fetch golden rings data
  const { data: rings = [], isLoading, error } = useQuery<Ring[]>({
    queryKey: ['/images/jewelry/golden-rings/golden-rings.json'],
    queryFn: async () => {
      const response = await fetch('/images/jewelry/golden-rings/golden-rings.json');
      if (!response.ok) {
        throw new Error('Failed to fetch golden rings data');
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

  // Initialize filters from URL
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
  const updateURL = (newFilters: FilterState, newPage: number = 1) => {
    const params = new URLSearchParams();
    
    if (newFilters.metal) params.set('metal', newFilters.metal);
    if (newFilters.primaryGem) params.set('gem', newFilters.primaryGem);
    if (newFilters.style) params.set('style', newFilters.style);
    if (newFilters.priceRange[0] > 0) params.set('minPrice', newFilters.priceRange[0].toString());
    if (newFilters.priceRange[1] < 999999) params.set('maxPrice', newFilters.priceRange[1].toString());
    if (newFilters.sortBy !== 'newest') params.set('sort', newFilters.sortBy);
    if (newFilters.inStockOnly) params.set('inStock', 'true');
    if (newPage > 1) params.set('page', newPage.toString());
    
    const newURL = params.toString() ? `${location}?${params.toString()}` : location.split('?')[0];
    navigate(newURL);
  };

  // Filter and sort rings
  const filteredAndSortedRings = useMemo(() => {
    let result = [...rings];

    // Apply filters
    if (filters.metal) {
      result = result.filter(ring => 
        ring.metal.toLowerCase().includes(filters.metal.toLowerCase())
      );
    }
    if (filters.primaryGem) {
      result = result.filter(ring => 
        ring.primaryGem.toLowerCase().includes(filters.primaryGem.toLowerCase())
      );
    }
    if (filters.style) {
      result = result.filter(ring => 
        ring.style.toLowerCase().includes(filters.style.toLowerCase())
      );
    }
    if (filters.inStockOnly) {
      result = result.filter(ring => ring.inStock);
    }

    // Price filter
    result = result.filter(ring => 
      ring.price >= filters.priceRange[0] && ring.price <= filters.priceRange[1]
    );

    // Sort
    switch (filters.sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'newest':
      default:
        result.sort((a, b) => new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime());
        break;
    }

    return result;
  }, [rings, filters]);

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedRings.length / ITEMS_PER_PAGE);
  const paginatedRings = filteredAndSortedRings.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleFiltersChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    setCurrentPage(1);
    updateURL(newFilters, 1);
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    updateURL(filters, newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <h2 className="text-red-800 text-lg font-semibold mb-2">Error Loading Golden Rings</h2>
          <p className="text-red-600">Failed to load golden rings data. Please try refreshing the page.</p>
        </div>
      </div>
    );
  }

  // Gemstone categories matching sosnagems.com reference
  const gemstoneCategories = [
    { name: "Emerald Rings", slug: "emerald", image: "/images/jewelry/golden-rings/Emerald_ring_yellow_gold_0deaa2ac.png" },
    { name: "Ruby Rings", slug: "ruby", image: "/images/jewelry/golden-rings/Emerald_ring_yellow_gold_0deaa2ac.png" },
    { name: "Sapphire Rings", slug: "sapphire", image: "/images/jewelry/golden-rings/vintage_yellow_sapphire_ring_e73d310d.png" },
    { name: "Diamond Rings", slug: "diamond", image: "/images/jewelry/golden-rings/Pink_sapphire_vintage_ring_b97d0db0.png" },
    { name: "Padparadscha Rings", slug: "padparadscha", image: "/images/jewelry/golden-rings/padparadscha_sapphire_ring_2c40b85f.png" },
    { name: "Tourmaline Rings", slug: "tourmaline", image: "/images/jewelry/golden-rings/Emerald_ring_yellow_gold_0deaa2ac.png" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Breadcrumbs */}
      <div className="bg-white dark:bg-gray-800 border-b">
        <div className="container mx-auto px-4 py-4">
          <Breadcrumbs 
            items={[
              { label: "Home", href: "/" },
              { label: "Jewelry", href: "/jewelry" },
              { label: "Golden Rings" }
            ]} 
          />
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4" data-testid="page-title">
            Golden Rings
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Discover our exquisite collection of golden rings featuring precious gemstones 
            in luxurious yellow gold, rose gold, and white gold settings
          </p>
        </div>

        {/* Selection by Gemstone - matching sosnagems.com layout */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            SELECTION BY GEMSTONE
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {gemstoneCategories.map((category) => (
              <div 
                key={category.slug}
                className="group cursor-pointer"
                onClick={() => handleFiltersChange({...filters, primaryGem: category.slug})}
                data-testid={`category-${category.slug}`}
              >
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden transition-all duration-300 group-hover:shadow-xl">
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                      {category.name}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="flex gap-8">
          {/* Desktop Filters Sidebar */}
          <aside className={`hidden lg:block w-64 flex-shrink-0 transition-all duration-300 ${filtersCollapsed ? 'w-0 overflow-hidden' : 'w-64'}`}>
            <div className="sticky top-4">
              <SidebarFilters
                rings={rings}
                filters={filters}
                onFiltersChange={handleFiltersChange}
                totalResults={filteredAndSortedRings.length}
              />
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Mobile Filter & Sort Bar */}
            <div className="lg:hidden mb-6 flex items-center justify-between gap-4">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="flex items-center gap-2" data-testid="mobile-filters-trigger">
                    <Filter size={16} />
                    Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 p-0">
                  <div className="p-6">
                    <h2 className="text-lg font-semibold mb-4">Filters</h2>
                    <SidebarFilters
                      rings={rings}
                      filters={filters}
                      onFiltersChange={handleFiltersChange}
                      totalResults={filteredAndSortedRings.length}
                    />
                  </div>
                </SheetContent>
              </Sheet>

              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  data-testid="view-grid"
                >
                  <Grid size={16} />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  data-testid="view-list"
                >
                  <List size={16} />
                </Button>
              </div>
            </div>

            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="text-gray-600 dark:text-gray-300">
                <span data-testid="results-count">
                  Showing {paginatedRings.length} of {filteredAndSortedRings.length} golden rings
                </span>
              </div>

              <div className="hidden lg:flex items-center gap-2">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  data-testid="desktop-view-grid"
                >
                  <Grid size={16} />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  data-testid="desktop-view-list"
                >
                  <List size={16} />
                </Button>
              </div>
            </div>

            {/* Products Grid */}
            {isLoading ? (
              <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}>
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="space-y-3">
                    <Skeleton className="h-64 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                ))}
              </div>
            ) : paginatedRings.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 dark:text-gray-400 text-lg mb-4">No golden rings found matching your criteria</p>
                <Button 
                  onClick={() => handleFiltersChange({
                    metal: '',
                    primaryGem: '',
                    style: '',
                    priceRange: [0, 999999],
                    sortBy: 'newest',
                    inStockOnly: false,
                  })}
                  variant="outline"
                  data-testid="clear-filters"
                >
                  Clear All Filters
                </Button>
              </div>
            ) : (
              <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}>
                {paginatedRings.map((ring) => (
                  <MinimalProductCard
                    key={ring.slug}
                    ring={ring}
                    productType="golden-rings"
                  />
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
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
          </main>
        </div>
      </div>
    </div>
  );
}

export default function GoldenRingsPage() {
  return (
    <ErrorBoundary>
      <GoldenRingsPageContent />
    </ErrorBoundary>
  );
}