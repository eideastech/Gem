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


export default function SilverEarringsPage() {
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

  // Fetch silver earrings data
  const { data: earrings = [], isLoading, error } = useQuery<Ring[]>({
    queryKey: ["/images/jewelry/silver-earrings/silver-earrings.json"],
    queryFn: async (): Promise<Ring[]> => {
      const response = await fetch("/images/jewelry/silver-earrings/silver-earrings.json");
      if (!response.ok) throw new Error("Failed to load silver earrings");
      return response.json();
    }
  });

  // Set document title and meta tags
  useEffect(() => {
    document.title = "Silver Earrings - Ceylon Crown Jewels | Sterling Silver Earring Collection";
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Sterling silver earrings set with vibrant gemstones. Classic studs and modern drops for timeless wearability. Shop Ceylon Crown Jewels silver earrings collection.");
    }

    // Update Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute("content", "Silver Earrings - Ceylon Crown Jewels");
    }

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute("content", "Sterling silver earrings set with vibrant gemstones. Classic studs and modern drops for timeless wearability.");
    }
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
    
    const newURL = window.location.pathname + (params.toString() ? `?${params.toString()}` : '');
    window.history.replaceState({}, '', newURL);
  };

  // Update URL when filters change
  useEffect(() => {
    updateURL();
  }, [filters, sortBy]);

  // Handle filter change and update filters state
  const handleFiltersChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  // Handle sort change
  const handleSortChange = (newSort: string) => {
    setSortBy(newSort);
    setCurrentPage(1);
  };

  // Handle gemstone filter from URL
  const handleGemstoneFilter = (gemstone: string) => {
    const newFilters = { ...filters, primaryGem: gemstone };
    setFilters(newFilters);
    setCurrentPage(1);
  };

  // Loading state
  if (isLoading) {
    return (
      <ErrorBoundary>
        <div className="min-h-screen bg-white">
          {/* Header */}
          <div className="bg-white border-b">
            <div className="container mx-auto px-4 py-4">
              <Breadcrumbs 
                items={[
                  { label: "Home", href: "/" },
                  { label: "Jewelry", href: "/jewelry" },
                  { label: "Silver Earrings" }
                ]} 
              />
            </div>
          </div>

          <div className="container mx-auto px-4 py-8">
            <div className="space-y-4">
              <Skeleton className="h-12 w-64" />
              <Skeleton className="h-6 w-96" />
            </div>
          </div>
        </div>
      </ErrorBoundary>
    );
  }

  // Error state
  if (error) {
    return (
      <ErrorBoundary>
        <div className="min-h-screen bg-white flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Error Loading Silver Earrings</h1>
            <p className="text-gray-600 mb-4">We're having trouble loading the earrings collection.</p>
            <Button onClick={() => window.location.reload()}>
              Try Again
            </Button>
          </div>
        </div>
      </ErrorBoundary>
    );
  }

  // Gemstone categories for the selection section
  const gemstoneCategories = [
    { name: "Amethyst", image: "/images/jewelry/silver-earrings/sterling_silver_amethyst_earrings_f8d18865.jpg" },
    { name: "Citrine", image: "/images/jewelry/silver-earrings/sterling_silver_citrine_earrings_063b78fa.jpg" },
    { name: "Garnet", image: "/images/jewelry/silver-earrings/sterling_silver_garnet_earrings_c45796eb.jpg" },
    { name: "Chrome Diopside", image: "/images/jewelry/silver-earrings/sterling_silver_earrings_30d0cc9f.jpg" },
    { name: "Ruby", image: "/images/jewelry/silver-earrings/sterling_silver_ruby_earrings_1c2b5af0.jpg" },
    { name: "Sapphire", image: "/images/jewelry/silver-earrings/sterling_silver_sapphire_earrings_d45a9de8.jpg" },
    { name: "Tanzanite", image: "/images/jewelry/silver-earrings/sterling_silver_tanzanite_earrings_c7e5c684.jpg" },
    { name: "Topaz", image: "/images/jewelry/silver-earrings/sterling_silver_topaz_earrings_5686c233.jpg" },
    { name: "Black Spinel", image: "/images/jewelry/silver-earrings/sterling_silver_spinel_earrings_c54a07a6.jpg" }
  ];

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-white">
        {/* Header with Breadcrumbs */}
        <div className="bg-white border-b">
          <div className="container mx-auto px-4 py-4">
            <Breadcrumbs 
              items={[
                { label: "Home", href: "/" },
                { label: "Jewelry", href: "/jewelry" },
                { label: "Silver Earrings" }
              ]} 
            />
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          {/* Page Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4" data-testid="silver-earrings-page-title">
              Silver Earrings
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Sterling silver earrings set with vibrant gemstones. Classic studs and modern drops for timeless wearability.
            </p>
          </div>

          {/* Selection by Gemstone */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
              SELECTION BY GEMSTONE
            </h2>
            <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-4 max-w-6xl mx-auto">
              {gemstoneCategories.map((category) => (
                <button
                  key={category.name}
                  onClick={() => handleGemstoneFilter(category.name)}
                  className={`group relative overflow-hidden rounded-lg bg-white border-2 transition-all duration-300 hover:border-gray-400 hover:shadow-lg ${
                    filters.primaryGem === category.name ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-200'
                  }`}
                  data-testid={`gemstone-${category.name.toLowerCase().replace(/\s+/g, '-')}-link`}
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={category.image}
                      alt={`${category.name} Silver Earrings`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      data-testid={`gemstone-${category.name.toLowerCase().replace(/\s+/g, '-')}-image`}
                    />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                    <p className="text-white text-xs font-medium text-center">
                      {category.name}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Filter and Sort Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              {/* Mobile Filter Button */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="lg:hidden" data-testid="mobile-filter-button">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter & Sort
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80">
                  <div className="py-6">
                    <h3 className="text-lg font-semibold mb-4">Filter & Sort</h3>
                    <SidebarFilters
                      rings={earrings}
                      filters={filters}
                      onFiltersChange={handleFiltersChange}
                      totalResults={sortedEarrings.length}
                    />
                  </div>
                </SheetContent>
              </Sheet>

              {/* Desktop Filter & Sort */}
              <div className="hidden lg:flex items-center gap-4">
                <select
                  value={sortBy}
                  onChange={(e) => handleSortChange(e.target.value)}
                  className="border border-gray-300 rounded-md px-3 py-1 text-sm"
                  data-testid="sort-select"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name">Name: A to Z</option>
                  <option value="gemstone">Gemstone</option>
                </select>
              </div>
            </div>

            {/* View Mode Toggle & Results Count */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600" data-testid="results-count">
                {sortedEarrings.length} earring{sortedEarrings.length !== 1 ? 's' : ''}
              </span>
              
              <div className="flex border border-gray-300 rounded-md overflow-hidden">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 ${viewMode === "grid" ? "bg-gray-100" : ""}`}
                  data-testid="view-grid-button"
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 ${viewMode === "list" ? "bg-gray-100" : ""}`}
                  data-testid="view-list-button"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex gap-8">
            {/* Desktop Sidebar */}
            <div className="hidden lg:block w-64 flex-shrink-0">
              <div className="sticky top-8">
                <SidebarFilters
                  rings={earrings}
                  filters={filters}
                  onFiltersChange={handleFiltersChange}
                  totalResults={sortedEarrings.length}
                />
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1">
              {sortedEarrings.length === 0 ? (
                <div className="text-center py-12" data-testid="no-results">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No earrings found</h3>
                  <p className="text-gray-600">Try adjusting your filters to see more results.</p>
                </div>
              ) : (
                <>
                  {/* Products Grid */}
                  <div 
                    className={`
                      ${viewMode === "grid" 
                        ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" 
                        : "flex flex-col gap-4"
                      }
                    `}
                    data-testid="products-grid"
                  >
                    {paginatedEarrings.map((earring) => (
                      <MinimalProductCard
                        key={earring.slug}
                        ring={earring}
                        productType="silver-earrings"
                      />
                    ))}
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="mt-12">
                      <RingPagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        totalItems={sortedEarrings.length}
                        itemsPerPage={itemsPerPage}
                        onPageChange={setCurrentPage}
                      />
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Footer Call to Action */}
          <div className="mt-16 bg-gray-50 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              We Create Jewelry That's Uniquely Yours
            </h2>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Discover our bespoke jewelry creation service. Work with our master craftsmen to design 
              silver earrings that perfectly reflect your personal style and preferences.
            </p>
            <Link href="/consultation">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                Design Your Own Jewellery
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </ErrorBoundary>
  );
}