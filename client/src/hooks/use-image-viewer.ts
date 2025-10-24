import { useState, useRef, useEffect, useCallback } from "react";

export function useImageViewer() {
  const [showViewer, setShowViewer] = useState(false);
  const [hoveredElement, setHoveredElement] = useState<HTMLElement | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const hoverTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Detect mobile devices
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => {
      window.removeEventListener("resize", checkMobile);
      // Clean up any pending timers on unmount
      if (hoverTimerRef.current) {
        clearTimeout(hoverTimerRef.current);
        hoverTimerRef.current = null;
      }
    };
  }, []);

  // Close viewer when component unmounts
  useEffect(() => {
    return () => {
      setShowViewer(false);
      setHoveredElement(null);
    };
  }, []);

  const handleHover = useCallback((element: HTMLElement) => {
    if (isMobile) return;
    
    // Clear any existing timer
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
    }
    
    // Set a delay before showing viewer to prevent accidental triggers
    hoverTimerRef.current = setTimeout(() => {
      setShowViewer(true);
      setHoveredElement(element);
    }, 300);
  }, [isMobile]);

  const handleLeave = useCallback(() => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    setShowViewer(false);
    setHoveredElement(null);
  }, []);

  const handleClick = useCallback((e: React.MouseEvent, element: HTMLElement) => {
    if (isMobile) {
      e.preventDefault();
      setShowViewer(true);
      setHoveredElement(element);
    }
  }, [isMobile]);

  const closeViewer = useCallback(() => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    setShowViewer(false);
    setHoveredElement(null);
  }, []);

  return {
    showViewer,
    hoveredElement,
    isMobile,
    handleHover,
    handleLeave,
    handleClick,
    closeViewer,
  };
}
