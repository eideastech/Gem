import { useState, useEffect, Component } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation, Link } from "wouter";
import type { Ring } from "@shared/schema";
import MinimalProductCard from "@/components/MinimalProductCard";
import SidebarFilters, { type FilterState } from "@/components/SidebarFilters";
import Breadcrumbs from "@/components/Breadcrumbs";
import RingPagination from "@/components/RingPagination";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Filter, Grid, List } from "lucide-react";
import emeraldEarringsImage from "@assets/01 18K Yellow Gold 2.80 ct Emerald Stud Earrings_1761145368086.webp";
import rubyEarringsImage from "@assets/2nd 18K White Gold 3.40 ct Ruby Drop Earrings_1761145368087.jpg";
import sapphireEarringsImage from "@assets/3 rd 18K Rose Gold 2.95 ct Sapphire Halo Earrings_1761145368087.webp";
import tanzaniteEarringsImage from "@assets/4th 18K Yellow Gold 1.85 ct Emerald Huggie Earrings_1761145368087.webp";
import tsavoriteEarringsImage from "@assets/5 th 18K White Gold 3.60 ct Tsavorite Cluster Earrings_1761145368087.webp";
import tourmalineEarringsImage from "@assets/6th 18K Rose Gold 2.75 ct Tourmaline Vintage Earrings_1761145368087.webp";
import citrineEarringsImage from "@assets/7 th 18K Yellow Gold 4.50 ct Citrine Geometric_1761145368088.webp";
import amethystEarringsImage from "@assets/8th 18K White Gold 3.85 ct Amethyst Teardrop_1761145368088.webp";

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


export default function GoldenEarringsPage() {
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

  // Fetch golden earrings data
  const { data: earrings = [], isLoading, error } = useQuery<Ring[]>({
    queryKey: ["/images/jewelry/golden-earrings/golden-earrings.json"],
    queryFn: async (): Promise<Ring[]> => {
      const response = await fetch("/images/jewelry/golden-earrings/golden-earrings.json");
      if (!response.ok) throw new Error("Failed to load earrings");
      return response.json();
    }
  });

  // Set document title
  useEffect(() => {
    document.title = "Golden Earrings - Manidara | Luxury Earring Collection";
  }, []);

  // Filter and sort earrings
  const filteredEarrings = earrings.filter(earring => {
    if (searchQuery && !earring.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (filters.metal && !earring.metal.includes(filters.metal)) {
      return false;
    }
    if (filters.primaryGem && earring.primaryGem !== filters.primaryGem) {
      return false;
    }
    if (filters.style && earring.style !== filters.style) {
      return false;
    }
    if (filters.inStockOnly && !earring.inStock) {
      return false;
    }
    const priceUSD = earring.currency === 'LKR' ? Math.round(earring.price / 300) : earring.price;
    if (priceUSD < filters.priceRange[0] || priceUSD > filters.priceRange[1]) {
      return false;
    }
    return true;
  });

  // Sort earrings
  const sortedEarrings = [...filteredEarrings].sort((a, b) => {
    const getPrice = (item: Ring) => item.currency === 'LKR' ? Math.round(item.price / 300) : item.price;
    switch (sortBy) {
      case "price-low": return getPrice(a) - getPrice(b);
      case "price-high": return getPrice(b) - getPrice(a);
      case "name": return a.name.localeCompare(b.name);
      case "gemstone": return a.primaryGem.localeCompare(b.primaryGem);
      default: return 0;
    }
  });

  // Pagination
  const totalPages = Math.ceil(sortedEarrings.length / itemsPerPage);
  const paginatedEarrings = sortedEarrings.slice(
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
    
    const newURL = params.toString() ? `?${params.toString()}` : '/jewelry/golden-earrings';
    window.history.replaceState({}, '', newURL);
  };

  useEffect(() => {
    updateURL();
  }, [filters, sortBy]);

  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Error Loading Earrings</h1>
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
                { label: "Golden Earrings" }
              ]} 
            />
          </div>
        </div>

        {/* Hero Section */}
        <div className="bg-gradient-to-b from-gray-50 to-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4" data-testid="golden-earrings-page-title">
              Golden Earrings
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Earrings in gold featuring genuine gemstones. From refined studs to dramatic drops, 
              each piece highlights rich color and quality.
            </p>
          </div>
        </div>

        {/* Selection by Gemstone Section */}
        <div className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-medium text-gray-900 mb-4">SELECTION BY GEMSTONE</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
              {/* Emerald Earrings */}
              <Link href="/jewelry/golden-earrings?gem=Emerald" className="group text-center">
                <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group-hover:scale-105 mb-4">
                  <img
                    src={emeraldEarringsImage}
                    alt="Emerald Golden Earrings"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-sm font-medium text-gray-900 hover:text-gray-700">Emerald Earrings</h3>
              </Link>
              
              {/* Ruby Earrings */}
              <Link href="/jewelry/golden-earrings?gem=Ruby" className="group text-center">
                <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group-hover:scale-105 mb-4">
                  <img
                    src={rubyEarringsImage}
                    alt="Ruby Golden Earrings"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-sm font-medium text-gray-900 hover:text-gray-700">Ruby Earrings</h3>
              </Link>
              
              {/* Sapphire Earrings */}
              <Link href="/jewelry/golden-earrings?gem=Sapphire" className="group text-center">
                <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group-hover:scale-105 mb-4">
                  <img
                    src={sapphireEarringsImage}
                    alt="Sapphire Golden Earrings"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-sm font-medium text-gray-900 hover:text-gray-700">Sapphire Earrings</h3>
              </Link>
              
              {/* Tanzanite Earrings */}
              <Link href="/jewelry/golden-earrings?gem=Tanzanite" className="group text-center">
                <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group-hover:scale-105 mb-4">
                  <img
                    src={tanzaniteEarringsImage}
                    alt="Tanzanite Golden Earrings"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-sm font-medium text-gray-900 hover:text-gray-700">Tanzanite Earrings</h3>
              </Link>
              
              {/* Tsavorite Earrings */}
              <Link href="/jewelry/golden-earrings?gem=Tsavorite" className="group text-center">
                <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group-hover:scale-105 mb-4">
                  <img
                    src={tsavoriteEarringsImage}
                    alt="Tsavorite Golden Earrings"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-sm font-medium text-gray-900 hover:text-gray-700">Tsavorite Earrings</h3>
              </Link>
              
              {/* Tourmaline Earrings */}
              <Link href="/jewelry/golden-earrings?gem=Tourmaline" className="group text-center">
                <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group-hover:scale-105 mb-4">
                  <img
                    src={tourmalineEarringsImage}
                    alt="Tourmaline Golden Earrings"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-sm font-medium text-gray-900 hover:text-gray-700">Tourmaline Earrings</h3>
              </Link>
              
              {/* Citrine Earrings */}
              <Link href="/jewelry/golden-earrings?gem=Citrine" className="group text-center">
                <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group-hover:scale-105 mb-4">
                  <img
                    src={citrineEarringsImage}
                    alt="Citrine Golden Earrings"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-sm font-medium text-gray-900 hover:text-gray-700">Citrine Earrings</h3>
              </Link>
              
              {/* Amethyst Earrings */}
              <Link href="/jewelry/golden-earrings?gem=Amethyst" className="group text-center">
                <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group-hover:scale-105 mb-4">
                  <img
                    src={amethystEarringsImage}
                    alt="Amethyst Golden Earrings"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-sm font-medium text-gray-900 hover:text-gray-700">Amethyst Earrings</h3>
              </Link>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters - Desktop */}
            <div className="hidden lg:block w-80 flex-shrink-0">
              {isLoading ? (
                <div className="space-y-4">
                  <Skeleton className="h-8 w-full" />
                  <Skeleton className="h-32 w-full" />
                  <Skeleton className="h-32 w-full" />
                </div>
              ) : (
                <SidebarFilters
                  rings={earrings}
                  filters={filters}
                  onFiltersChange={setFilters}
                  totalResults={filteredEarrings.length}
                />
              )}
            </div>

            {/* Main Content */}
            <div className="flex-1">
              {/* Mobile Filters */}
              <div className="lg:hidden mb-6">
                <div className="flex items-center justify-between">
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button variant="outline" size="sm" className="flex items-center gap-2">
                        <Filter className="h-4 w-4" />
                        Filter & Sort
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-80">
                      {!isLoading && (
                        <SidebarFilters
                          rings={earrings}
                          filters={filters}
                          onFiltersChange={setFilters}
                          totalResults={filteredEarrings.length}
                        />
                      )}
                    </SheetContent>
                  </Sheet>

                  <div className="flex items-center gap-2">
                    <Button
                      variant={viewMode === "grid" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setViewMode("grid")}
                    >
                      <Grid className="h-4 w-4" />
                    </Button>
                    <Button
                      variant={viewMode === "list" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setViewMode("list")}
                    >
                      <List className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Results Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="text-sm text-gray-500">
                  Showing {paginatedEarrings.length} of {filteredEarrings.length} earrings
                </div>
                <div className="hidden lg:flex items-center gap-2">
                  <Button
                    variant={viewMode === "grid" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Products Grid */}
              {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <Skeleton key={i} className="aspect-square" />
                  ))}
                </div>
              ) : filteredEarrings.length === 0 ? (
                <div className="text-center py-12">
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No earrings found</h3>
                  <p className="text-gray-500">Try adjusting your filters to see more results.</p>
                </div>
              ) : (
                <>
                  <div className={`grid gap-6 ${
                    viewMode === "grid" 
                      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" 
                      : "grid-cols-1"
                  }`}>
                    {paginatedEarrings.map((earring) => (
                      <MinimalProductCard
                        key={earring.slug}
                        ring={earring}
                        productType="golden-earrings"
                      />
                    ))}
                  </div>

                  {/* Pagination */}
                  <RingPagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    totalItems={filteredEarrings.length}
                    itemsPerPage={itemsPerPage}
                    onPageChange={setCurrentPage}
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </ErrorBoundary>
  );
}