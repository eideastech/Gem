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


export default function GoldenPendantsPage() {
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

  // Fetch golden pendants data
  const { data: pendants = [], isLoading, error } = useQuery<Ring[]>({
    queryKey: ["/images/jewelry/golden-pendants/golden-pendants.json"],
    queryFn: async (): Promise<Ring[]> => {
      const response = await fetch("/images/jewelry/golden-pendants/golden-pendants.json");
      if (!response.ok) throw new Error("Failed to load pendants");
      return response.json();
    }
  });

  // Set document title
  useEffect(() => {
    document.title = "Golden Pendants - Ceylon Crown Jewels | Luxury Pendant Collection";
  }, []);

  // Filter and sort pendants
  const filteredPendants = pendants.filter(pendant => {
    if (searchQuery && !pendant.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (filters.metal && !pendant.metal.includes(filters.metal)) {
      return false;
    }
    if (filters.primaryGem && pendant.primaryGem !== filters.primaryGem) {
      return false;
    }
    if (filters.style && pendant.style !== filters.style) {
      return false;
    }
    if (filters.inStockOnly && !pendant.inStock) {
      return false;
    }
    const priceUSD = pendant.currency === 'LKR' ? Math.round(pendant.price / 300) : pendant.price;
    if (priceUSD < filters.priceRange[0] || priceUSD > filters.priceRange[1]) {
      return false;
    }
    return true;
  });

  // Sort pendants
  const sortedPendants = [...filteredPendants].sort((a, b) => {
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
  const totalPages = Math.ceil(sortedPendants.length / itemsPerPage);
  const paginatedPendants = sortedPendants.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Update URL when filters change
  const updateURL = () => {
    const params = new URLSearchParams();
    if (searchQuery) params.set("search", searchQuery);
    if (sortBy !== "featured") params.set("sort", sortBy);
    const newURL = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ""}`;
    window.history.replaceState({}, "", newURL);
  };

  useEffect(() => {
    updateURL();
  }, [searchQuery, sortBy]);

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="space-y-6">
            <Skeleton className="h-8 w-64" />
            <Skeleton className="h-12 w-full" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="aspect-square w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))}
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
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Failed to Load Pendants</h1>
          <p className="text-gray-600">Please check your connection and try again.</p>
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-white">
        {/* Header with Breadcrumbs */}
        <div className="bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <Breadcrumbs 
              items={[
                { label: "Home", href: "/" },
                { label: "Jewelry", href: "/jewelry" },
                { label: "Golden Pendants" }
              ]}
            />
            <h1 className="text-3xl font-medium text-gray-900 mb-2" data-testid="golden-pendants-page-title">
              Golden Pendants
            </h1>
            <p className="text-gray-600 max-w-2xl">
              Discover our exquisite collection of golden pendants featuring rare gemstones in luxurious gold settings. Each piece is crafted with precision and designed to showcase the natural beauty of precious stones.
            </p>
          </div>
        </div>

        {/* Selection by Gemstone Section */}
        <div className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl font-medium text-gray-900 mb-4">Selection by Gemstone</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Choose from our curated collection of pendant styles featuring the world's most coveted gemstones
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { name: "Emerald Pendants", image: "/images/jewelry/golden-pendants/professional_golden__6e080a57.jpg", gemstone: "Emerald" },
                { name: "Ruby Pendants", image: "/images/jewelry/golden-pendants/professional_golden__9c2ade1c.jpg", gemstone: "Ruby" },
                { name: "Sapphire Pendants", image: "/images/jewelry/golden-pendants/professional_golden__64318ab8.jpg", gemstone: "Sapphire" },
                { name: "Tanzanite Pendants", image: "/images/jewelry/golden-pendants/professional_golden__bd120656.jpg", gemstone: "Tanzanite" },
                { name: "Tsavorite Pendants", image: "/images/jewelry/golden-pendants/professional_golden__a5536115.jpg", gemstone: "Tsavorite" },
                { name: "Tourmaline Pendants", image: "/images/jewelry/golden-pendants/professional_golden__3fbfcbe9.jpg", gemstone: "Tourmaline" }
              ].map((category, index) => (
                <div 
                  key={index} 
                  className="group cursor-pointer"
                  onClick={() => setFilters(prev => ({ ...prev, primaryGem: category.gemstone }))}
                >
                  <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 group-hover:scale-105">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="mt-3 text-sm font-medium text-gray-900 text-center group-hover:text-blue-600 transition-colors">
                    {category.name}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Selection by Gemstone Section */}
        <div className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-medium text-gray-900 mb-4">SELECTION BY GEMSTONE</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {/* Emerald Pendants */}
              <Link href="/jewelry/golden-pendants?gem=Emerald" className="group text-center">
                <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group-hover:scale-105 mb-4">
                  <img
                    src="/images/jewelry/golden-pendants/professional_golden__6e080a57.jpg"
                    alt="Emerald Golden Pendant"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-sm font-medium text-gray-900 hover:text-gray-700">Emerald Pendants</h3>
              </Link>
              
              {/* Ruby Pendants */}
              <Link href="/jewelry/golden-pendants?gem=Ruby" className="group text-center">
                <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group-hover:scale-105 mb-4">
                  <img
                    src="/images/jewelry/golden-pendants/professional_golden__9c2ade1c.jpg"
                    alt="Ruby Golden Pendant"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-sm font-medium text-gray-900 hover:text-gray-700">Ruby Pendants</h3>
              </Link>
              
              {/* Sapphire Pendants */}
              <Link href="/jewelry/golden-pendants?gem=Sapphire" className="group text-center">
                <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group-hover:scale-105 mb-4">
                  <img
                    src="/images/jewelry/golden-pendants/professional_golden__64318ab8.jpg"
                    alt="Sapphire Golden Necklace"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-sm font-medium text-gray-900 hover:text-gray-700">Sapphire Pendants</h3>
              </Link>
              
              {/* Tanzanite Pendants */}
              <Link href="/jewelry/golden-pendants?gem=Tanzanite" className="group text-center">
                <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group-hover:scale-105 mb-4">
                  <img
                    src="/images/jewelry/golden-pendants/professional_golden__bd120656.jpg"
                    alt="Tanzanite Golden Pendant"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-sm font-medium text-gray-900 hover:text-gray-700">Tanzanite Pendants</h3>
              </Link>
              
              {/* Tsavorite Pendants */}
              <Link href="/jewelry/golden-pendants?gem=Tsavorite" className="group text-center">
                <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group-hover:scale-105 mb-4">
                  <img
                    src="/images/jewelry/golden-pendants/professional_golden__a5536115.jpg"
                    alt="Tsavorite Gold Pendant"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-sm font-medium text-gray-900 hover:text-gray-700">Tsavorite Pendants</h3>
              </Link>
              
              {/* Tourmaline Pendants */}
              <Link href="/jewelry/golden-pendants?gem=Tourmaline" className="group text-center">
                <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group-hover:scale-105 mb-4">
                  <img
                    src="/images/jewelry/golden-pendants/professional_golden__3fbfcbe9.jpg"
                    alt="Tourmaline Golden Pendant"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-sm font-medium text-gray-900 hover:text-gray-700">Tourmaline Pendants</h3>
              </Link>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters - Desktop */}
            <div className="hidden lg:block lg:w-64 flex-shrink-0">
              <SidebarFilters
                rings={pendants}
                filters={filters}
                onFiltersChange={setFilters}
                totalResults={filteredPendants.length}
              />
            </div>

            {/* Main Content */}
            <div className="flex-1">
              {/* Mobile Filters and Controls */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  {/* Mobile Filter Button */}
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button variant="outline" className="lg:hidden">
                        <Filter className="h-4 w-4 mr-2" />
                        Filters
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-80">
                      <SidebarFilters
                        rings={pendants}
                        filters={filters}
                        onFiltersChange={setFilters}
                        totalResults={filteredPendants.length}
                      />
                    </SheetContent>
                  </Sheet>

                  {/* Sort Dropdown */}
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="name">Name: A to Z</option>
                    <option value="gemstone">Gemstone</option>
                  </select>
                </div>

                {/* View Mode Toggle */}
                <div className="flex items-center space-x-2">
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

              {/* Results Info */}
              <div className="mb-4">
                <p className="text-sm text-gray-600">
                  Showing {paginatedPendants.length} of {filteredPendants.length} pendants
                </p>
              </div>

              {/* Product Grid */}
              {filteredPendants.length === 0 ? (
                <div className="text-center py-12">
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No pendants found</h3>
                  <p className="text-gray-600">Try adjusting your filters or search terms.</p>
                </div>
              ) : (
                <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}>
                  {paginatedPendants.map((pendant) => (
                    <MinimalProductCard
                      key={pendant.slug}
                      ring={pendant}
                      productType="golden-pendants"
                    />
                  ))}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-8">
                  <RingPagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    totalItems={filteredPendants.length}
                    itemsPerPage={itemsPerPage}
                    onPageChange={setCurrentPage}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </ErrorBoundary>
  );
}