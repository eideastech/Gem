import { 
  Pagination, 
  PaginationContent, 
  PaginationEllipsis, 
  PaginationItem, 
  PaginationLink, 
  PaginationNext, 
  PaginationPrevious 
} from "@/components/ui/pagination";
import { useLocation } from "wouter";

interface RingPaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
}

export default function RingPagination({ 
  currentPage, 
  totalPages, 
  totalItems, 
  itemsPerPage,
  onPageChange 
}: RingPaginationProps) {
  const [location] = useLocation();

  // Calculate the range of items being displayed
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  // Generate the URL for a specific page
  const getPageUrl = (page: number) => {
    const url = new URL(location, window.location.origin);
    if (page === 1) {
      url.searchParams.delete('page');
    } else {
      url.searchParams.set('page', page.toString());
    }
    return url.pathname + url.search;
  };

  // Handle page navigation
  const handlePageClick = (page: number, e: React.MouseEvent) => {
    e.preventDefault();
    if (page >= 1 && page <= totalPages && page !== currentPage) {
      onPageChange(page);
    }
  };

  // Calculate which pages to show
  const getVisiblePages = () => {
    const delta = 2; // Number of pages to show on each side of current page
    const range = [];
    const rangeWithDots = [];

    // Calculate the start and end of the visible range
    const start = Math.max(1, currentPage - delta);
    const end = Math.min(totalPages, currentPage + delta);

    // Add pages to range
    for (let i = start; i <= end; i++) {
      range.push(i);
    }

    // Add first page and dots if necessary
    if (start > 1) {
      rangeWithDots.push(1);
      if (start > 2) {
        rangeWithDots.push('...');
      }
    }

    // Add the main range
    rangeWithDots.push(...range);

    // Add last page and dots if necessary
    if (end < totalPages) {
      if (end < totalPages - 1) {
        rangeWithDots.push('...');
      }
      rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
  };

  // Don't render pagination if there's only one page or no items
  if (totalPages <= 1 || totalItems === 0) {
    return null;
  }

  const visiblePages = getVisiblePages();

  return (
    <div className="flex flex-col items-center space-y-4 py-8" data-testid="ring-pagination">
      {/* Items info */}
      <div className="text-sm text-gray-600" data-testid="pagination-info">
        Showing <span className="font-medium">{startItem}</span> to{' '}
        <span className="font-medium">{endItem}</span> of{' '}
        <span className="font-medium">{totalItems}</span> rings
      </div>

      {/* Pagination controls */}
      <Pagination>
        <PaginationContent>
          {/* Previous button */}
          <PaginationItem>
            <PaginationPrevious 
              href={currentPage > 1 ? getPageUrl(currentPage - 1) : '#'}
              onClick={(e) => handlePageClick(currentPage - 1, e)}
              className={currentPage <= 1 ? 'pointer-events-none opacity-50' : ''}
              data-testid="pagination-previous"
            />
          </PaginationItem>

          {/* Page numbers */}
          {visiblePages.map((page, index) => (
            <PaginationItem key={index}>
              {page === '...' ? (
                <PaginationEllipsis data-testid="pagination-ellipsis" />
              ) : (
                <PaginationLink
                  href={getPageUrl(page as number)}
                  onClick={(e) => handlePageClick(page as number, e)}
                  isActive={page === currentPage}
                  data-testid={`pagination-page-${page}`}
                >
                  {page}
                </PaginationLink>
              )}
            </PaginationItem>
          ))}

          {/* Next button */}
          <PaginationItem>
            <PaginationNext 
              href={currentPage < totalPages ? getPageUrl(currentPage + 1) : '#'}
              onClick={(e) => handlePageClick(currentPage + 1, e)}
              className={currentPage >= totalPages ? 'pointer-events-none opacity-50' : ''}
              data-testid="pagination-next"
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>

      {/* Page size info (optional) */}
      <div className="text-xs text-gray-500">
        {itemsPerPage} rings per page
      </div>
    </div>
  );
}