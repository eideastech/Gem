import { useState, useEffect, Component } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useLocation, Link } from 'wouter'
import type { Pendant } from '@shared/schema'
import MinimalProductCard from '@/components/MinimalProductCard'
import SidebarFilters, { type FilterState } from '@/components/SidebarFilters'
import Breadcrumbs from '@/components/Breadcrumbs'
import RingPagination from '@/components/RingPagination'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Filter, Grid, List } from 'lucide-react'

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

const gemstoneCategories = [
  {
    name: "Amethyst",
    image: "/images/jewelry/silver-pendants/sterling_silver_amet_8ff96308.jpg",
    href: "/jewelry/silver-pendants?gem=Amethyst"
  },
  {
    name: "Citrine", 
    image: "/images/jewelry/silver-pendants/sterling_silver_citr_b6cd8752.jpg",
    href: "/jewelry/silver-pendants?gem=Citrine"
  },
  {
    name: "Garnet",
    image: "/images/jewelry/silver-pendants/sterling_silver_garn_77d35c95.jpg", 
    href: "/jewelry/silver-pendants?gem=Garnet"
  },
  {
    name: "Peridot",
    image: "/images/jewelry/silver-pendants/sterling_silver_peri_5f3ea904.jpg",
    href: "/jewelry/silver-pendants?gem=Peridot"
  },
  {
    name: "Sapphire",
    image: "/images/jewelry/silver-pendants/sterling_silver_sapp_c397feb3.jpg",
    href: "/jewelry/silver-pendants?gem=Sapphire"
  },
  {
    name: "Tourmaline",
    image: "/images/jewelry/silver-pendants/sterling_silver_tour_ec9128fe.jpg",
    href: "/jewelry/silver-pendants?gem=Tourmaline"
  },
  {
    name: "Topaz",
    image: "/images/jewelry/silver-pendants/sterling_silver_topa_b4193cc7.jpg",
    href: "/jewelry/silver-pendants?gem=Topaz"
  }
]

function SilverPendantsPageContent() {
  const [location] = useLocation()
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 12

  // Parse URL parameters for filtering
  const searchParams = new URLSearchParams(location.split('?')[1] || '')
  const [filters, setFilters] = useState<FilterState>({
    metal: searchParams.get('metal') || '',
    primaryGem: searchParams.get('gem') || '',
    style: searchParams.get('style') || '',
    priceRange: [
      parseInt(searchParams.get('minPrice') || '0'),
      parseInt(searchParams.get('maxPrice') || '1000')
    ],
    sortBy: searchParams.get('sortBy') || 'featured',
    inStockOnly: searchParams.get('inStock') === 'true'
  })
  const [sortBy, setSortBy] = useState(searchParams.get('sortBy') || 'featured')

  const { data: pendants = [], isLoading, error } = useQuery<Pendant[]>({
    queryKey: ['silver-pendants'],
    queryFn: async () => {
      const response = await fetch('/images/jewelry/silver-pendants/silver-pendants.json')
      if (!response.ok) {
        throw new Error('Failed to load silver pendants')
      }
      return response.json()
    }
  })

  // Filter and sort pendants
  const filteredPendants = pendants.filter(pendant => {
    if (filters.metal && pendant.metal !== filters.metal) return false
    if (filters.primaryGem && pendant.primaryGem !== filters.primaryGem) return false
    if (filters.style && pendant.style !== filters.style) return false
    if (pendant.price < filters.priceRange[0] || pendant.price > filters.priceRange[1]) return false
    if (filters.inStockOnly && !pendant.inStock) return false
    return true
  })

  const sortedPendants = [...filteredPendants].sort((a, b) => {
    switch (sortBy) {
      case 'price-low': return a.price - b.price
      case 'price-high': return b.price - a.price
      case 'name': return a.name.localeCompare(b.name)
      case 'gemstone': return a.primaryGem.localeCompare(b.primaryGem)
      default: return 0 // featured
    }
  })

  const totalPages = Math.ceil(sortedPendants.length / itemsPerPage)
  const currentPendants = sortedPendants.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams()
    if (filters.metal) params.set('metal', filters.metal)
    if (filters.primaryGem) params.set('gem', filters.primaryGem)
    if (filters.style) params.set('style', filters.style)
    if (filters.priceRange[0] > 0) params.set('minPrice', filters.priceRange[0].toString())
    if (filters.priceRange[1] < 1000) params.set('maxPrice', filters.priceRange[1].toString())
    if (filters.inStockOnly) params.set('inStock', 'true')
    if (sortBy !== 'featured') params.set('sortBy', sortBy)
    
    const newUrl = `/jewelry/silver-pendants${params.toString() ? `?${params.toString()}` : ''}`
    window.history.replaceState({}, '', newUrl)
  }, [filters, sortBy])

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Unable to load pendants</h2>
          <p className="text-gray-600">Please try refreshing the page.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* SEO Meta Tags */}
      <div style={{ display: 'none' }}>
        <title>Silver Pendants | Ceylon Crown Jewels</title>
        <meta name="description" content="Explore silver pendants featuring natural gemstones. From minimal everyday necklaces to eye-catching accents. Sterling silver pendants with Amethyst, Citrine, Garnet, Peridot, Sapphire, Tourmaline, and Topaz." />
        <meta property="og:title" content="Silver Pendants | Ceylon Crown Jewels" />
        <meta property="og:description" content="Explore silver pendants featuring natural gemstones. From minimal everyday necklaces to eye-catching accents." />
        <meta property="og:image" content="/images/jewelry/silver-pendants/sterling_silver_amet_8ff96308.jpg" />
        <meta property="og:type" content="product.group" />
      </div>

      {/* Header with Breadcrumbs */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <Breadcrumbs 
            items={[
              { label: "Home", href: "/" },
              { label: "Jewelry", href: "/jewelry" },
              { label: "Silver Pendants" }
            ]} 
          />
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4" data-testid="silver-pendants-page-title">
            Silver Pendants
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore silver pendants featuring natural gemstones. From minimal everyday necklaces to eye-catching accents.
          </p>
        </div>

        {/* SELECTION BY GEMSTONE Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">SELECTION BY GEMSTONE</h2>
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4 max-w-5xl mx-auto">
            {gemstoneCategories.map((category) => (
              <Link key={category.name} href={category.href} className="group">
                <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg group-hover:scale-105">
                  <div className="aspect-square overflow-hidden bg-white">
                    <img
                      src={category.image}
                      alt={`${category.name} Silver Pendants`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      data-testid={`gemstone-${category.name.toLowerCase()}-image`}
                    />
                  </div>
                  <CardContent className="p-3">
                    <h3 className="text-sm font-semibold text-center text-gray-900 group-hover:text-gray-700" data-testid={`gemstone-${category.name.toLowerCase()}-link`}>
                      {category.name} Pendants
                    </h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        <div className="flex gap-6">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <SidebarFilters
              rings={pendants as Pendant[]}
              filters={filters}
              onFiltersChange={setFilters}
              totalResults={filteredPendants.length}
            />
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Mobile Filter Button & View Controls */}
            <div className="flex items-center justify-between mb-6 lg:justify-end">
              <div className="flex items-center gap-2 lg:hidden">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="sm" className="gap-2" data-testid="mobile-filter-button">
                      <Filter className="h-4 w-4" />
                      Filter & Sort
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80">
                    <div className="mt-6">
                      <SidebarFilters
                        rings={pendants as Pendant[]}
                        filters={filters}
                        onFiltersChange={setFilters}
                        totalResults={filteredPendants.length}
                      />
                    </div>
                  </SheetContent>
                </Sheet>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="gap-2"
                  data-testid="view-grid-button"
                >
                  <Grid className="h-4 w-4" />
                  <span className="hidden sm:inline">Grid</span>
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="gap-2"
                  data-testid="view-list-button"
                >
                  <List className="h-4 w-4" />
                  <span className="hidden sm:inline">List</span>
                </Button>
              </div>
            </div>

            {/* Results Count */}
            <div className="mb-6">
              <div className="flex items-center justify-between">
                <p className="text-gray-600" data-testid="results-count">
                  Showing {currentPendants.length} of {filteredPendants.length} pendants
                </p>
                {filters.primaryGem && (
                  <div className="flex gap-2">
                    <Badge variant="secondary">
                      {filters.primaryGem}
                    </Badge>
                  </div>
                )}
              </div>
            </div>

            {/* Loading State */}
            {isLoading && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" data-testid="loading-skeleton">
                {Array.from({ length: 8 }).map((_, i) => (
                  <Card key={i} className="overflow-hidden">
                    <Skeleton className="aspect-square w-full" />
                    <CardContent className="p-4">
                      <Skeleton className="h-4 w-3/4 mb-2" />
                      <Skeleton className="h-4 w-1/2" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Products Grid */}
            {!isLoading && currentPendants.length > 0 && (
              <div 
                className={
                  viewMode === 'grid'
                    ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                    : "space-y-4"
                }
                data-testid="products-grid"
              >
                {currentPendants.map((pendant) => (
                  <MinimalProductCard
                    key={pendant.slug}
                    ring={pendant as any}
                    productType="silver-pendants"
                  />
                ))}
              </div>
            )}

            {/* No Results */}
            {!isLoading && currentPendants.length === 0 && (
              <div className="text-center py-12" data-testid="no-results">
                <p className="text-gray-500 mb-4">No pendants found matching your criteria.</p>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setFilters({
                      metal: '',
                      primaryGem: '',
                      style: '',
                      priceRange: [0, 1000],
                      sortBy: 'featured',
                      inStockOnly: false
                    })
                    setSortBy('featured')
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}

            {/* Pagination */}
            {!isLoading && totalPages > 1 && (
              <div className="mt-12">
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
  )
}

export default function SilverPendantsPage() {
  return (
    <ErrorBoundary>
      <SilverPendantsPageContent />
    </ErrorBoundary>
  )
}