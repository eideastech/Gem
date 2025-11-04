import { useState, useRef, useEffect, MouseEvent, TouchEvent } from "react";

interface ProductImageMagnifierProps {
  src: string;
  alt: string;
  className?: string;
}

export function ProductImageMagnifier({ src, alt, className = "" }: ProductImageMagnifierProps) {
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoom, setZoom] = useState(2);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  // Detect mobile
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Preload high-res image
  useEffect(() => {
    const img = new Image();
    img.src = src;
  }, [src]);

  // Handle scroll zoom
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (!containerRef.current?.contains(e.target as Node) || !isZoomed) return;
      
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.2 : 0.2;
      setZoom((prev) => Math.max(1.5, Math.min(4, prev + delta)));
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [isZoomed]);

  // Handle Escape key to exit zoom
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isZoomed) {
        setIsZoomed(false);
        setIsPanning(false);
        setZoom(2);
        setPosition({ x: 0, y: 0 });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isZoomed]);

  // Global mouseup/leave cleanup for panning
  useEffect(() => {
    if (!isPanning) return;

    const handleGlobalMouseUp = () => {
      setIsPanning(false);
    };

    const handleGlobalMouseLeave = (e: MouseEvent) => {
      // Reset panning if mouse leaves the viewport
      if (e.clientY <= 0 || e.clientX <= 0 || 
          e.clientX >= window.innerWidth || e.clientY >= window.innerHeight) {
        setIsPanning(false);
      }
    };

    window.addEventListener("mouseup", handleGlobalMouseUp);
    window.addEventListener("mouseleave", handleGlobalMouseLeave as EventListener);
    
    return () => {
      window.removeEventListener("mouseup", handleGlobalMouseUp);
      window.removeEventListener("mouseleave", handleGlobalMouseLeave as EventListener);
    };
  }, [isPanning]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || isMobile) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    if (isPanning && isZoomed) {
      // Panning mode
      const deltaX = e.clientX - panStart.x;
      const deltaY = e.clientY - panStart.y;
      setPosition((prev) => ({
        x: Math.max(-50, Math.min(50, prev.x + deltaX * 0.5)),
        y: Math.max(-50, Math.min(50, prev.y + deltaY * 0.5)),
      }));
      setPanStart({ x: e.clientX, y: e.clientY });
    } else if (isZoomed) {
      // Magnifier follows cursor
      setPosition({ x, y });
    }
  };

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    if (!isMobile && isZoomed) {
      setIsPanning(true);
      setPanStart({ x: e.clientX, y: e.clientY });
      e.preventDefault();
    }
  };

  const handleMouseUp = () => {
    setIsPanning(false);
  };

  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    if (!isMobile && !isPanning) {
      e.preventDefault();
      setIsZoomed(!isZoomed);
      if (isZoomed) {
        setZoom(2);
        setPosition({ x: 0, y: 0 });
      }
    }
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (isMobile) {
      e.preventDefault();
      setIsZoomed(!isZoomed);
      if (isZoomed) {
        setZoom(2);
        setPosition({ x: 0, y: 0 });
      }
    }
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (!isMobile || !isZoomed || !containerRef.current) return;

    const touch = e.touches[0];
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((touch.clientX - rect.left) / rect.width) * 100;
    const y = ((touch.clientY - rect.top) / rect.height) * 100;
    setPosition({ x, y });
  };

  // Calculate transform for zoomed image
  const getImageTransform = () => {
    if (!isZoomed) return "scale(1)";
    
    if (isPanning || isMobile) {
      return `scale(${zoom}) translate(${position.x}px, ${position.y}px)`;
    }
    
    // Calculate transform origin based on cursor position
    const offsetX = (position.x - 50) * (zoom - 1);
    const offsetY = (position.y - 50) * (zoom - 1);
    return `scale(${zoom}) translate(${-offsetX}%, ${-offsetY}%)`;
  };

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${isZoomed ? 'cursor-crosshair' : 'cursor-pointer'} select-none ${className}`}
      onMouseMove={handleMouseMove}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onClick={handleClick}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      data-testid="product-image-magnifier"
      style={{ touchAction: isZoomed ? "none" : "auto" }}
    >
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-200 ease-out"
        style={{
          transform: getImageTransform(),
          transformOrigin: isZoomed && !isPanning ? `${position.x}% ${position.y}%` : "center",
        }}
        data-testid="magnifier-image"
        draggable={false}
      />
      
      {/* Zoom indicator */}
      {isZoomed && (
        <div className="absolute top-4 right-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm font-medium">
          {zoom.toFixed(1)}x
          <div className="text-xs opacity-75 mt-0.5">
            {isMobile ? "Tap to close" : isPanning ? "Dragging..." : "Scroll to zoom"}
          </div>
        </div>
      )}
      
      {/* Instructions overlay */}
      {!isZoomed && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 hover:opacity-100 transition-opacity">
          <div className="bg-black/50 text-white px-4 py-2 rounded-lg text-sm">
            {isMobile ? "Tap to zoom" : "Click to zoom"}
          </div>
        </div>
      )}
    </div>
  );
}
