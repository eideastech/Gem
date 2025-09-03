import { Package, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Gem, JewelryPiece } from "@shared/schema";

interface StockIndicatorProps {
  item: Gem | JewelryPiece;
  className?: string;
  showIcon?: boolean;
}

export function StockIndicator({ item, className = "", showIcon = true }: StockIndicatorProps) {
  const availableStock = item.stockQuantity - item.reservedQuantity;
  
  const getStockInfo = () => {
    if (availableStock <= 0) {
      return {
        label: "Out of Stock",
        variant: "destructive" as const,
        icon: AlertTriangle
      };
    }
    
    if (availableStock <= item.lowStockThreshold) {
      return {
        label: "Low Stock",
        variant: "secondary" as const,
        icon: AlertTriangle
      };
    }
    
    return {
      label: `${availableStock} Available`,
      variant: "default" as const,
      icon: Package
    };
  };

  const stockInfo = getStockInfo();
  const Icon = stockInfo.icon;

  return (
    <div className={`flex items-center space-x-1 ${className}`}>
      {showIcon && <Icon className="h-3 w-3" />}
      <Badge variant={stockInfo.variant} className="text-xs">
        {stockInfo.label}
      </Badge>
    </div>
  );
}