import { useState, useEffect, Component } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation, Link } from "wouter";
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
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(_: Error) {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-white flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Something went wrong</h1>
            <p className="text-gray-600">Please refresh the page to try again.</p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}


export default function GoldenBraceletsPage() {
  // URL parsing for search and filters
  const params = new URLSearchParams(window.location.search);
  const searchQuery = params.get("search") || "";
  
  // State management
  const [filters, setFilters] = useState<FilterState>({
    metal: params.get("metal") || "",
    primaryGem: params.get("gem") || "",
    style: params.get("style") || "",
    priceRange: [0, 10000],
    sortBy: "featured",
    inStockOnly: false
  });
  const [sortBy, setSortBy] = useState(params.get("sort") || "featured");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // Fetch golden bracelets data
  const { data: bracelets = [], isLoading, error } = useQuery<Bracelet[]>({
    queryKey: ["/images/jewelry/golden-bracelets/golden-bracelets.json"],
    queryFn: async (): Promise<Bracelet[]> => {
      const response = await fetch("/images/jewelry/golden-bracelets/golden-bracelets.json");
      if (!response.ok) throw new Error("Failed to load bracelets");
      return response.json();
    }
  });

  // Set document title
  useEffect(() => {
    document.title = "Golden Bracelets - Manidara | Luxury Bracelet Collection";
  }, []);

  // Filter and sort bracelets
  const filteredBracelets = bracelets.filter(bracelet => {
    if (searchQuery && !bracelet.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (filters.metal && !bracelet.metal.includes(filters.metal)) {
      return false;
    }
    if (filters.primaryGem && bracelet.primaryGem !== filters.primaryGem) {
      return false;
    }
    if (filters.style && bracelet.style !== filters.style) {
      return false;
    }
    if (filters.inStockOnly && !bracelet.inStock) {
      return false;
    }
    const priceUSD = bracelet.currency === 'LKR' ? Math.round(bracelet.price / 300) : bracelet.price;
    if (priceUSD < filters.priceRange[0] || priceUSD > filters.priceRange[1]) {
      return false;
    }
    return true;
  });

  // Sort bracelets
  const sortedBracelets = [...filteredBracelets].sort((a, b) => {
    const getPrice = (item: Bracelet) => item.currency === 'LKR' ? Math.round(item.price / 300) : item.price;
    switch (sortBy) {
      case "price-low": return getPrice(a) - getPrice(b);
      case "price-high": return getPrice(b) - getPrice(a);
      case "name": return a.name.localeCompare(b.name);
      case "gemstone": return a.primaryGem.localeCompare(b.primaryGem);
      default: return 0;
    }
  });

  // Pagination
  const totalPages = Math.ceil(sortedBracelets.length / itemsPerPage);
  const paginatedBracelets = sortedBracelets.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Update URL when filters change
  const updateURL = () => {
    const params = new URLSearchParams();
    if (searchQuery) params.set("search", searchQuery);
    if (filters.metal) params.set("metal", filters.metal);
    if (filters.primaryGem) params.set("gem", filters.primaryGem);
    if (filters.style) params.set("style", filters.style);
    if (sortBy !== "featured") params.set("sort", sortBy);
    
    const newURL = params.toString() ? `?${params.toString()}` : '/jewelry/golden-bracelets';
    window.history.replaceState({}, '', newURL);
  };

  useEffect(() => {
    updateURL();
  }, [filters, sortBy]);

  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Error Loading Bracelets</h1>
          <p className="text-gray-600">Please try refreshing the page.</p>
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-white">
        {/* Header */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <Breadcrumbs 
              items={[
                { label: "Home", href: "/" },
                { label: "Jewelry", href: "/jewelry" },
                { label: "Golden Bracelets" }
              ]} 
            />
          </div>
        </div>

        {/* Hero Section */}
        <div className="bg-gradient-to-b from-gray-50 to-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4" data-testid="golden-bracelets-page-title">
              Golden Bracelets
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Luxurious golden bracelets featuring genuine gemstones. From elegant tennis bracelets to stunning bangles, 
              each piece showcases rich color and exceptional quality.
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <aside className="lg:w-64 flex-shrink-0">
              <div className="sticky top-4">
                <SidebarFilters
                  filters={filters}
                  onChange={setFilters}
                  jewelryType="bracelets"
                  items={bracelets}
                />
              </div>
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              {/* Controls */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button variant="outline" size="sm" className="lg:hidden">
                        <Filter className="h-4 w-4 mr-2" />
                        Filters
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-80">
                      <SidebarFilters
                        filters={filters}
                        onChange={setFilters}
                        jewelryType="bracelets"
                        items={bracelets}
                      />
                    </SheetContent>
                  </Sheet>
                  <p className="text-sm text-gray-600">
                    {filteredBracelets.length} {filteredBracelets.length === 1 ? 'bracelet' : 'bracelets'} found
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="text-sm border border-gray-300 rounded-md px-3 py-1.5"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="name">Name: A to Z</option>
                    <option value="gemstone">Gemstone</option>
                  </select>

                  <div className="flex border border-gray-300 rounded-md">
                    <Button
                      variant={viewMode === "grid" ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setViewMode("grid")}
                      className="rounded-r-none"
                    >
                      <Grid className="h-4 w-4" />
                    </Button>
                    <Button
                      variant={viewMode === "list" ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setViewMode("list")}
                      className="rounded-l-none"
                    >
                      <List className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Loading State */}
              {isLoading && (
                <div className={`grid ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"} gap-6`}>
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="space-y-3">
                      <Skeleton className="h-64 w-full" />
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                    </div>
                  ))}
                </div>
              )}

              {/* Products */}
              {!isLoading && (
                <>
                  <div className={`grid ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"} gap-6`}>
                    {paginatedBracelets.map((bracelet) => (
                      <MinimalProductCard
                        key={bracelet.slug}
                        item={bracelet}
                        href={`/jewelry/golden-bracelets/${bracelet.slug}`}
                        viewMode={viewMode}
                      />
                    ))}
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="mt-8">
                      <BraceletPagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                      />
                    </div>
                  )}

                  {/* Empty State */}
                  {paginatedBracelets.length === 0 && (
                    <div className="text-center py-12">
                      <p className="text-gray-600">No bracelets found matching your criteria.</p>
                      <Button
                        onClick={() => setFilters({
                          metal: "",
                          primaryGem: "",
                          style: "",
                          priceRange: [0, 10000],
                          sortBy: "featured",
                          inStockOnly: false
                        })}
                        className="mt-4"
                      >
                        Clear Filters
                      </Button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </ErrorBoundary>
  );
}
