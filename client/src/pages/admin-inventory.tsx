import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useTranslation } from "react-i18next";
import { Package, AlertTriangle, Plus, Minus, History, Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import type { Gem, JewelryPiece, InventoryHistory } from "@shared/schema";

interface LowStockResponse {
  gems: Gem[];
  jewelry: JewelryPiece[];
  totalItems: number;
}

export default function AdminInventory() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTab, setSelectedTab] = useState<"gems" | "jewelry">("gems");
  const [wsConnected, setWsConnected] = useState(false);

  // Fetch all gems and jewelry
  const { data: gems = [], isLoading: gemsLoading } = useQuery({
    queryKey: ['/api/gems'],
  });

  const { data: jewelry = [], isLoading: jewelryLoading } = useQuery({
    queryKey: ['/api/jewelry'],
  });

  // Fetch low stock items
  const { data: lowStock, isLoading: lowStockLoading } = useQuery<LowStockResponse>({
    queryKey: ['/api/inventory/low-stock'],
  });

  // WebSocket connection for real-time updates
  useEffect(() => {
    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const wsUrl = `${protocol}//${window.location.host}/ws`;
    const socket = new WebSocket(wsUrl);

    socket.onopen = () => {
      setWsConnected(true);
      console.log('Connected to inventory WebSocket');
    };

    socket.onmessage = (event) => {
      try {
        const message = JSON.parse(event.data);
        if (message.type === 'inventory_update') {
          // Invalidate queries to refresh data
          queryClient.invalidateQueries({ queryKey: ['/api/gems'] });
          queryClient.invalidateQueries({ queryKey: ['/api/jewelry'] });
          queryClient.invalidateQueries({ queryKey: ['/api/inventory/low-stock'] });
          
          toast({
            title: "Inventory Updated",
            description: `Stock levels updated for ${message.data.itemType} ${message.data.itemId}`,
          });
        }
      } catch (error) {
        console.error('Error parsing WebSocket message:', error);
      }
    };

    socket.onclose = () => {
      setWsConnected(false);
      console.log('Disconnected from inventory WebSocket');
    };

    socket.onerror = (error) => {
      setWsConnected(false);
      console.error('WebSocket error:', error);
    };

    return () => {
      socket.close();
    };
  }, [queryClient, toast]);

  // Stock update mutations
  const updateGemStockMutation = useMutation({
    mutationFn: async ({ id, stockQuantity, reason }: { id: string; stockQuantity: number; reason?: string }) => {
      return apiRequest('PUT', `/api/gems/${id}/stock`, { stockQuantity, reason });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/gems'] });
      toast({
        title: "Success",
        description: "Gem stock updated successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update gem stock",
        variant: "destructive",
      });
    }
  });

  const updateJewelryStockMutation = useMutation({
    mutationFn: async ({ id, stockQuantity, reason }: { id: string; stockQuantity: number; reason?: string }) => {
      return apiRequest('PUT', `/api/jewelry/${id}/stock`, { stockQuantity, reason });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/jewelry'] });
      toast({
        title: "Success",
        description: "Jewelry stock updated successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update jewelry stock",
        variant: "destructive",
      });
    }
  });

  // Filter items based on search
  const filteredGems = (gems as Gem[]).filter((gem: Gem) =>
    gem.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    gem.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredJewelry = (jewelry as JewelryPiece[]).filter((item: JewelryPiece) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStockStatus = (item: Gem | JewelryPiece) => {
    const availableStock = item.stockQuantity - item.reservedQuantity;
    if (availableStock <= 0) return { label: "Out of Stock", color: "destructive" as const };
    if (availableStock <= item.lowStockThreshold) return { label: "Low Stock", color: "secondary" as const };
    return { label: "In Stock", color: "default" as const };
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900" data-testid="admin-inventory-title">
                Inventory Management
              </h1>
              <p className="mt-2 text-gray-600">
                Manage stock levels for gems and jewelry pieces in real-time
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className={`flex items-center space-x-2 ${wsConnected ? 'text-green-600' : 'text-red-600'}`}>
                <div className={`w-2 h-2 rounded-full ${wsConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
                <span className="text-sm font-medium">
                  {wsConnected ? 'Real-time Connected' : 'Disconnected'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Low Stock Alert */}
        {!lowStockLoading && lowStock && lowStock.totalItems > 0 && (
          <Card className="mb-6 border-orange-200 bg-orange-50">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-orange-800">
                <AlertTriangle className="h-5 w-5" />
                <span>Low Stock Alert</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-orange-700">
                {lowStock.totalItems} items are running low on stock ({lowStock.gems.length} gems, {lowStock.jewelry.length} jewelry pieces)
              </p>
            </CardContent>
          </Card>
        )}

        {/* Search and Filter */}
        <div className="mb-6 flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search by name or type..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-80"
                data-testid="inventory-search"
              />
            </div>
          </div>

          <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setSelectedTab("gems")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                selectedTab === "gems" ? "bg-white text-blue-600 shadow-sm" : "text-gray-600 hover:text-gray-900"
              }`}
              data-testid="tab-gems"
            >
              Gems ({filteredGems.length})
            </button>
            <button
              onClick={() => setSelectedTab("jewelry")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                selectedTab === "jewelry" ? "bg-white text-blue-600 shadow-sm" : "text-gray-600 hover:text-gray-900"
              }`}
              data-testid="tab-jewelry"
            >
              Jewelry ({filteredJewelry.length})
            </button>
          </div>
        </div>

        {/* Inventory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {selectedTab === "gems" && 
            filteredGems.map((gem: Gem) => (
              <InventoryCard
                key={gem.id}
                item={gem}
                type="gem"
                onUpdateStock={(stockQuantity, reason) =>
                  updateGemStockMutation.mutate({ id: gem.id, stockQuantity, reason })
                }
                isUpdating={updateGemStockMutation.isPending}
              />
            ))
          }
          
          {selectedTab === "jewelry" && 
            filteredJewelry.map((item: JewelryPiece) => (
              <InventoryCard
                key={item.id}
                item={item}
                type="jewelry"
                onUpdateStock={(stockQuantity, reason) =>
                  updateJewelryStockMutation.mutate({ id: item.id, stockQuantity, reason })
                }
                isUpdating={updateJewelryStockMutation.isPending}
              />
            ))
          }
        </div>

        {/* Loading State */}
        {(gemsLoading || jewelryLoading) && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-gray-600 mt-2">Loading inventory...</p>
          </div>
        )}
      </div>
    </div>
  );
}

interface InventoryCardProps {
  item: Gem | JewelryPiece;
  type: "gem" | "jewelry";
  onUpdateStock: (stockQuantity: number, reason?: string) => void;
  isUpdating: boolean;
}

function InventoryCard({ item, type, onUpdateStock, isUpdating }: InventoryCardProps) {
  const [stockInput, setStockInput] = useState(item.stockQuantity.toString());
  const [reason, setReason] = useState("");
  const [showHistory, setShowHistory] = useState(false);
  const { t } = useTranslation();

  const { data: history = [], isLoading: historyLoading } = useQuery<InventoryHistory[]>({
    queryKey: ['/api/inventory/history', item.id],
    enabled: showHistory,
  });

  const availableStock = item.stockQuantity - item.reservedQuantity;
  const stockStatus = availableStock <= 0 
    ? { label: "Out of Stock", color: "destructive" as const }
    : availableStock <= item.lowStockThreshold 
    ? { label: "Low Stock", color: "secondary" as const }
    : { label: "In Stock", color: "default" as const };

  const handleStockUpdate = () => {
    const newStock = parseInt(stockInput);
    if (isNaN(newStock) || newStock < 0) return;
    onUpdateStock(newStock, reason || undefined);
    setReason("");
  };

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-lg font-semibold text-gray-900 truncate" title={item.name}>
              {item.name}
            </CardTitle>
            <p className="text-sm text-gray-600 capitalize mt-1">{item.type}</p>
          </div>
          <Badge variant={stockStatus.color} className="ml-2">
            {stockStatus.label}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Stock Information */}
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div>
            <Label className="text-xs text-gray-500">Total Stock</Label>
            <p className="font-semibold text-gray-900">{item.stockQuantity}</p>
          </div>
          <div>
            <Label className="text-xs text-gray-500">Reserved</Label>
            <p className="font-semibold text-orange-600">{item.reservedQuantity}</p>
          </div>
          <div>
            <Label className="text-xs text-gray-500">Available</Label>
            <p className={`font-semibold ${availableStock <= 0 ? 'text-red-600' : availableStock <= item.lowStockThreshold ? 'text-orange-600' : 'text-green-600'}`}>
              {availableStock}
            </p>
          </div>
        </div>

        {/* Price */}
        <div>
          <Label className="text-xs text-gray-500">Price</Label>
          <p className="font-semibold text-gray-900">
            {item.price ? `$${parseFloat(item.price).toLocaleString()}` : "Contact for pricing"}
          </p>
        </div>

        {/* Stock Update Controls */}
        <div className="space-y-3 border-t pt-4">
          <div className="flex items-center space-x-2">
            <Input
              type="number"
              min="0"
              value={stockInput}
              onChange={(e) => setStockInput(e.target.value)}
              className="w-20"
              data-testid={`stock-input-${item.id}`}
            />
            <Input
              type="text"
              placeholder="Reason (optional)"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="flex-1"
              data-testid={`reason-input-${item.id}`}
            />
          </div>
          
          <div className="flex space-x-2">
            <Button
              size="sm"
              onClick={handleStockUpdate}
              disabled={isUpdating || stockInput === item.stockQuantity.toString()}
              className="flex-1"
              data-testid={`update-stock-${item.id}`}
            >
              {isUpdating ? "Updating..." : "Update Stock"}
            </Button>
            
            <Dialog>
              <DialogTrigger asChild>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => setShowHistory(true)}
                  data-testid={`view-history-${item.id}`}
                >
                  <History className="h-4 w-4" />
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Inventory History - {item.name}</DialogTitle>
                </DialogHeader>
                <div className="max-h-96 overflow-y-auto">
                  {historyLoading ? (
                    <div className="text-center py-4">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto"></div>
                    </div>
                  ) : history.length > 0 ? (
                    <div className="space-y-2">
                      {history.map((entry: InventoryHistory) => (
                        <div key={entry.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                          <div>
                            <p className="font-medium capitalize">{entry.action.replace('_', ' ')}</p>
                            <p className="text-sm text-gray-600">
                              {entry.previousQuantity} → {entry.newQuantity} ({entry.quantityChange > 0 ? '+' : ''}{entry.quantityChange})
                            </p>
                            {entry.reason && <p className="text-xs text-gray-500">{entry.reason}</p>}
                          </div>
                          <p className="text-xs text-gray-500">
                            {new Date(entry.timestamp).toLocaleString()}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-gray-500 py-4">No history available</p>
                  )}
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex space-x-2 pt-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setStockInput((parseInt(stockInput) + 10).toString());
            }}
            className="flex items-center space-x-1"
            data-testid={`quick-add-${item.id}`}
          >
            <Plus className="h-3 w-3" />
            <span>+10</span>
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              const newStock = Math.max(0, parseInt(stockInput) - 5);
              setStockInput(newStock.toString());
            }}
            className="flex items-center space-x-1"
            data-testid={`quick-subtract-${item.id}`}
          >
            <Minus className="h-3 w-3" />
            <span>-5</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}