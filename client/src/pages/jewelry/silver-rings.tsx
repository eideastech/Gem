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
import amethystRingImage from "@assets/Amethyst Rings_1760001822207.webp";
import citrineRingImage from "@assets/Gemini_Generated_Image_lz9azelz9azelz9a_1760008691690.webp";
import garnetRingImage from "@assets/2009655_1760008745250.webp";
import chromeDiopsideRingImage from "@assets/Chrome Dip_1760008786313.webp";
import peridotRingImage from "@assets/images (30)_1760008804790.webp";
import sapphireRingImage from "@assets/Gemini_Generated_Image_e4h08ve4h08ve4h0_1760008823962.png";
import tanzaniteRingImage from "@assets/Tanznite_R_1760008858511.webp";
import topazRingImage from "@assets/Gemini_Generated_Image_6kjdw66kjdw66kjd_1760008878199.webp";
import rubyRingImage from "@assets/Gemini_Generated_Image_1u286b1u286b1u28_1760008901180.webp";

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


export default function SilverRingsPage() {
  // URL parsing for search and filters
  const params = new URLSearchParams(window.location.search);
  const searchQuery = params.get("search") || "";
  
  // State management
  const [filters, setFilters] = useState<FilterState>({
    metal: params.get("metal") || "",
    primaryGem: params.get("gem") || "",
    style: params.get("style") || "",
    priceRange: [0, 1000],
    sortBy: "featured",
    inStockOnly: false
  });
  const [sortBy, setSortBy] = useState(params.get("sort") || "featured");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // Fetch silver rings data
  const { data: rings = [], isLoading, error } = useQuery<Ring[]>({
    queryKey: ["/images/jewelry/silver-rings/silver-rings.json"],
    queryFn: async (): Promise<Ring[]> => {
      const response = await fetch("/images/jewelry/silver-rings/silver-rings.json");
      if (!response.ok) throw new Error("Failed to load silver rings");
      return response.json();
    }
  });

  // Set document title
  useEffect(() => {
    document.title = "Silver Rings - Manidara | Sterling Silver Ring Collection";
  }, []);

  // Filter and sort rings
  const filteredRings = rings.filter(ring => {
    if (searchQuery && !ring.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (filters.metal && !ring.metal.includes(filters.metal)) {
      return false;
    }
    if (filters.primaryGem && ring.primaryGem !== filters.primaryGem) {
      return false;
    }
    if (filters.style && ring.style !== filters.style) {
      return false;
    }
    if (filters.inStockOnly && !ring.inStock) {
      return false;
    }
    const priceUSD = ring.currency === 'LKR' ? Math.round(ring.price / 300) : ring.price;
    if (priceUSD < filters.priceRange[0] || priceUSD > filters.priceRange[1]) {
      return false;
    }
    return true;
  });

  // Sort rings
  const sortedRings = [...filteredRings].sort((a, b) => {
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
  const totalPages = Math.ceil(sortedRings.length / itemsPerPage);
  const paginatedRings = sortedRings.slice(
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
    
    const newURL = params.toString() ? `?${params.toString()}` : '/jewelry/silver-rings';
    window.history.replaceState({}, '', newURL);
  };

  useEffect(() => {
    updateURL();
  }, [filters, sortBy]);

  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Error Loading Silver Rings</h1>
          <p className="text-gray-600">Please try refreshing the page.</p>
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-white">
        {/* SEO Meta Tags */}
        <div dangerouslySetInnerHTML={{
          __html: `
            <meta name="description" content="Sterling silver rings with natural gemstones. Designed for effortless style with real materials and refined detail. Amethyst, citrine, garnet, chrome diopside, peridot, sapphire, tanzanite, topaz, and ruby rings." />
            <meta property="og:title" content="Silver Rings - Manidara" />
            <meta property="og:description" content="Sterling silver rings collection featuring natural gemstones with refined detail and effortless style." />
            <meta property="og:type" content="website" />
          `
        }} />

        {/* Header */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <Breadcrumbs 
              items={[
                { label: "Home", href: "/" },
                { label: "Jewelry", href: "/jewelry" },
                { label: "Silver Rings" }
              ]} 
            />
          </div>
        </div>

        {/* Hero Section */}
        <div className="bg-gradient-to-b from-gray-50 to-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4" data-testid="silver-rings-page-title">
              Silver Rings
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              This collection includes sterling silver rings with natural gemstones. Designed for effortless style with real materials and refined detail.
            </p>
          </div>
        </div>

        {/* Selection by Gemstone Section */}
        <div className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-medium text-gray-900 mb-4">SELECTION BY GEMSTONE</h2>
            </div>
            <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-6">
              {/* Amethyst Rings */}
              <Link href="/jewelry/silver-rings?gem=Amethyst" className="group text-center">
                <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group-hover:scale-105 mb-4">
                  <img
                    src={amethystRingImage}
                    alt="Amethyst Silver Rings"
                    className="w-full h-full object-cover"
                    data-testid="gemstone-amethyst-image"
                  />
                </div>
                <h3 className="text-sm font-medium text-gray-900 hover:text-gray-700" data-testid="gemstone-amethyst-link">Amethyst Rings</h3>
              </Link>
              
              {/* Citrine Rings */}
              <Link href="/jewelry/silver-rings?gem=Citrine" className="group text-center">
                <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group-hover:scale-105 mb-4">
                  <img
                    src={citrineRingImage}
                    alt="Citrine Silver Rings"
                    className="w-full h-full object-cover"
                    data-testid="gemstone-citrine-image"
                  />
                </div>
                <h3 className="text-sm font-medium text-gray-900 hover:text-gray-700" data-testid="gemstone-citrine-link">Citrine Rings</h3>
              </Link>
              
              {/* Garnet Rings */}
              <Link href="/jewelry/silver-rings?gem=Garnet" className="group text-center">
                <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group-hover:scale-105 mb-4">
                  <img
                    src={garnetRingImage}
                    alt="Garnet Silver Rings"
                    className="w-full h-full object-cover"
                    data-testid="gemstone-garnet-image"
                  />
                </div>
                <h3 className="text-sm font-medium text-gray-900 hover:text-gray-700" data-testid="gemstone-garnet-link">Garnet Rings</h3>
              </Link>
              
              {/* Chrome Diopside Rings */}
              <Link href="/jewelry/silver-rings?gem=Chrome Diopside" className="group text-center">
                <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group-hover:scale-105 mb-4">
                  <img
                    src={chromeDiopsideRingImage}
                    alt="Chrome Diopside Silver Rings"
                    className="w-full h-full object-cover"
                    data-testid="gemstone-chrome-diopside-image"
                  />
                </div>
                <h3 className="text-sm font-medium text-gray-900 hover:text-gray-700" data-testid="gemstone-chrome-diopside-link">Chrome Diopside Rings</h3>
              </Link>
              
              {/* Peridot Rings */}
              <Link href="/jewelry/silver-rings?gem=Peridot" className="group text-center">
                <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group-hover:scale-105 mb-4">
                  <img
                    src={peridotRingImage}
                    alt="Peridot Silver Rings"
                    className="w-full h-full object-cover"
                    data-testid="gemstone-peridot-image"
                  />
                </div>
                <h3 className="text-sm font-medium text-gray-900 hover:text-gray-700" data-testid="gemstone-peridot-link">Peridot Rings</h3>
              </Link>
              
              {/* Sapphire Rings */}
              <Link href="/jewelry/silver-rings?gem=Sapphire" className="group text-center">
                <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group-hover:scale-105 mb-4">
                  <img
                    src={sapphireRingImage}
                    alt="Sapphire Silver Rings"
                    className="w-full h-full object-cover"
                    data-testid="gemstone-sapphire-image"
                  />
                </div>
                <h3 className="text-sm font-medium text-gray-900 hover:text-gray-700" data-testid="gemstone-sapphire-link">Sapphire Rings</h3>
              </Link>
              
              {/* Tanzanite Rings */}
              <Link href="/jewelry/silver-rings?gem=Tanzanite" className="group text-center">
                <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group-hover:scale-105 mb-4">
                  <img
                    src={tanzaniteRingImage}
                    alt="Tanzanite Silver Rings"
                    className="w-full h-full object-cover"
                    data-testid="gemstone-tanzanite-image"
                  />
                </div>
                <h3 className="text-sm font-medium text-gray-900 hover:text-gray-700" data-testid="gemstone-tanzanite-link">Tanzanite Rings</h3>
              </Link>
              
              {/* Topaz Rings */}
              <Link href="/jewelry/silver-rings?gem=Topaz" className="group text-center">
                <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group-hover:scale-105 mb-4">
                  <img
                    src={topazRingImage}
                    alt="Topaz Silver Rings"
                    className="w-full h-full object-cover"
                    data-testid="gemstone-topaz-image"
                  />
                </div>
                <h3 className="text-sm font-medium text-gray-900 hover:text-gray-700" data-testid="gemstone-topaz-link">Topaz Rings</h3>
              </Link>
              
              {/* Ruby Rings */}
              <Link href="/jewelry/silver-rings?gem=Ruby" className="group text-center">
                <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group-hover:scale-105 mb-4">
                  <img
                    src={rubyRingImage}
                    alt="Ruby Silver Rings"
                    className="w-full h-full object-cover"
                    data-testid="gemstone-ruby-image"
                  />
                </div>
                <h3 className="text-sm font-medium text-gray-900 hover:text-gray-700" data-testid="gemstone-ruby-link">Ruby Rings</h3>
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
                  rings={rings}
                  filters={filters}
                  onFiltersChange={setFilters}
                  totalResults={filteredRings.length}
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
                      <Button variant="outline" size="sm" className="flex items-center gap-2" data-testid="mobile-filter-button">
                        <Filter className="h-4 w-4" />
                        Filter & Sort
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-80">
                      {!isLoading && (
                        <SidebarFilters
                          rings={rings}
                          filters={filters}
                          onFiltersChange={setFilters}
                          totalResults={filteredRings.length}
                        />
                      )}
                    </SheetContent>
                  </Sheet>

                  <div className="flex items-center gap-2">
                    <Button
                      variant={viewMode === "grid" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setViewMode("grid")}
                      data-testid="view-grid-button"
                    >
                      <Grid className="h-4 w-4" />
                    </Button>
                    <Button
                      variant={viewMode === "list" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setViewMode("list")}
                      data-testid="view-list-button"
                    >
                      <List className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Results Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="text-sm text-gray-500" data-testid="results-count">
                  Showing {paginatedRings.length} of {filteredRings.length} rings
                </div>
                <div className="hidden lg:flex items-center gap-2">
                  <Button
                    variant={viewMode === "grid" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    data-testid="desktop-view-grid-button"
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                    data-testid="desktop-view-list-button"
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
              ) : filteredRings.length === 0 ? (
                <div className="text-center py-12" data-testid="no-results">
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No rings found</h3>
                  <p className="text-gray-500">Try adjusting your filters to see more results.</p>
                </div>
              ) : (
                <>
                  <div className={`grid gap-6 ${
                    viewMode === "grid" 
                      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" 
                      : "grid-cols-1"
                  }`} data-testid="products-grid">
                    {paginatedRings.map((ring) => (
                      <MinimalProductCard
                        key={ring.slug}
                        ring={ring}
                        productType="silver-rings"
                      />
                    ))}
                  </div>

                  {/* Pagination */}
                  <RingPagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    totalItems={filteredRings.length}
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