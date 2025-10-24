import { useEffect, useState, useRef, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ImageViewerProps {
  images: string[];
  initialIndex?: number;
  onClose: () => void;
  triggerElement?: HTMLElement | null;
  isMobile?: boolean;
}

export function ImageViewer({
  images,
  initialIndex = 0,
  onClose,
  triggerElement,
  isMobile = false,
}: ImageViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [viewerPosition, setViewerPosition] = useState({ top: 0, left: 0 });
  const [touchStart, setTouchStart] = useState({ x: 0, y: 0 });
  
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  // Calculate viewer position with collision detection
  useEffect(() => {
    if (triggerElement && !isMobile) {
      const rect = triggerElement.getBoundingClientRect();
      const viewerWidth = 500;
      const viewerHeight = Math.min(600, window.innerHeight - 40); // Cap height to viewport
      const spacing = 20;

      let left = rect.right + spacing;
      let top = rect.top;

      // Horizontal positioning with collision detection
      if (left + viewerWidth > window.innerWidth - spacing) {
        // Try left side
        left = rect.left - viewerWidth - spacing;
      }

      // If still not enough space, center it horizontally
      if (left < spacing) {
        left = Math.max(spacing, (window.innerWidth - viewerWidth) / 2);
      }

      // Vertical positioning with collision detection
      // Try to center vertically with the trigger element
      const preferredTop = rect.top + (rect.height / 2) - (viewerHeight / 2);
      
      // Check if it fits
      if (preferredTop >= spacing && preferredTop + viewerHeight <= window.innerHeight - spacing) {
        top = preferredTop;
      } else if (preferredTop < spacing) {
        // Too high, align to top
        top = spacing;
      } else {
        // Too low, align to bottom
        top = window.innerHeight - viewerHeight - spacing;
      }

      // Final clamp to ensure it's always within viewport
      top = Math.max(spacing, Math.min(top, window.innerHeight - viewerHeight - spacing));
      left = Math.max(spacing, Math.min(left, window.innerWidth - viewerWidth - spacing));

      setViewerPosition({ top, left });
    }
  }, [triggerElement, isMobile]);

  // Navigation functions
  const navigateToNext = useCallback(() => {
    if (currentIndex < images.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setZoom(1);
      setPosition({ x: 0, y: 0 });
    }
  }, [currentIndex, images.length]);

  const navigateToPrevious = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setZoom(1);
      setPosition({ x: 0, y: 0 });
    }
  }, [currentIndex]);

  // Preload adjacent images
  useEffect(() => {
    const preloadImage = (src: string) => {
      const img = new Image();
      img.src = src;
    };

    if (currentIndex > 0) {
      preloadImage(images[currentIndex - 1]);
    }
    if (currentIndex < images.length - 1) {
      preloadImage(images[currentIndex + 1]);
    }
  }, [currentIndex, images]);

  // Handle keyboard events with cleanup
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft" && currentIndex > 0) {
        navigateToPrevious();
      } else if (e.key === "ArrowRight" && currentIndex < images.length - 1) {
        navigateToNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentIndex, images.length, onClose, navigateToPrevious, navigateToNext]);

  // Handle scroll zoom with proper cleanup
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (containerRef.current?.contains(e.target as Node)) {
        e.preventDefault();
        const delta = e.deltaY > 0 ? -0.1 : 0.1;
        setZoom((prev) => Math.max(1, Math.min(4, prev + delta)));
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      window.removeEventListener("wheel", handleWheel);
    };
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoom > 1) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && zoom > 1) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      setTouchStart({ x: e.touches[0].clientX, y: e.touches[0].clientY });
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (e.changedTouches.length === 1) {
      const deltaX = e.changedTouches[0].clientX - touchStart.x;
      
      // Swipe threshold
      if (Math.abs(deltaX) > 50) {
        if (deltaX > 0 && currentIndex > 0) {
          navigateToPrevious();
        } else if (deltaX < 0 && currentIndex < images.length - 1) {
          navigateToNext();
        }
      }
    }
  };

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(4, prev + 0.5));
  };

  const handleZoomOut = () => {
    setZoom((prev) => {
      const newZoom = Math.max(1, prev - 0.5);
      if (newZoom === 1) {
        setPosition({ x: 0, y: 0 });
      }
      return newZoom;
    });
  };

  const viewerStyle = isMobile
    ? {
        position: "fixed" as const,
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 9999,
      }
    : {
        position: "fixed" as const,
        top: `${viewerPosition.top}px`,
        left: `${viewerPosition.left}px`,
        zIndex: 9999,
      };

  return (
    <>
      {/* Backdrop for mobile */}
      {isMobile && (
        <div
          className="fixed inset-0 bg-black/80 z-[9998]"
          onClick={onClose}
          data-testid="viewer-backdrop"
        />
      )}

      {/* Image Viewer */}
      <div
        ref={containerRef}
        style={viewerStyle}
        className={`bg-white dark:bg-gray-900 shadow-2xl border border-gray-200 dark:border-gray-700 ${
          isMobile ? "w-full h-full" : "rounded-lg w-[500px] h-[600px]"
        }`}
        onMouseLeave={!isMobile ? onClose : undefined}
        data-testid="image-viewer"
        role="dialog"
        aria-modal="true"
        aria-label="Product image viewer"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {currentIndex + 1} / {images.length}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleZoomOut}
              disabled={zoom <= 1}
              data-testid="button-zoom-out"
            >
              <ZoomOut className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleZoomIn}
              disabled={zoom >= 4}
              data-testid="button-zoom-in"
            >
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              data-testid="button-close-viewer"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Image Container */}
        <div
          className={`relative ${
            isMobile ? "h-[calc(100%-64px)]" : "h-[calc(100%-64px)]"
          } overflow-hidden bg-gray-50 dark:bg-gray-800`}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          style={{ cursor: zoom > 1 ? (isDragging ? "grabbing" : "grab") : "default" }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <img
              ref={imageRef}
              src={images[currentIndex]}
              alt={`Product image ${currentIndex + 1}`}
              className="max-w-full max-h-full object-contain transition-transform"
              style={{
                transform: `scale(${zoom}) translate(${position.x / zoom}px, ${position.y / zoom}px)`,
                transformOrigin: "center",
              }}
              draggable={false}
              data-testid="viewer-image"
            />
          </div>

          {/* Navigation Arrows */}
          {images.length > 1 && (
            <>
              <Button
                variant="secondary"
                size="icon"
                className="absolute left-4 top-1/2 -translate-y-1/2 shadow-lg"
                onClick={navigateToPrevious}
                disabled={currentIndex === 0}
                data-testid="button-previous-image"
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>
              <Button
                variant="secondary"
                size="icon"
                className="absolute right-4 top-1/2 -translate-y-1/2 shadow-lg"
                onClick={navigateToNext}
                disabled={currentIndex === images.length - 1}
                data-testid="button-next-image"
              >
                <ChevronRight className="h-6 w-6" />
              </Button>
            </>
          )}
        </div>

        {/* Image Thumbnails */}
        {images.length > 1 && (
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border-t border-gray-200 dark:border-gray-700">
            <div className="flex gap-2 overflow-x-auto">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setCurrentIndex(idx);
                    setZoom(1);
                    setPosition({ x: 0, y: 0 });
                  }}
                  className={`flex-shrink-0 w-16 h-16 rounded border-2 overflow-hidden ${
                    idx === currentIndex
                      ? "border-blue-500"
                      : "border-gray-300 dark:border-gray-600"
                  }`}
                  data-testid={`thumbnail-${idx}`}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
