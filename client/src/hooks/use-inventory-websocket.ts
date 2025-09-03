import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

interface InventoryUpdate {
  itemId: string;
  itemType: string;
  stockQuantity: number;
  reservedQuantity: number;
  availableQuantity: number;
}

export function useInventoryWebSocket() {
  const [isConnected, setIsConnected] = useState(false);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  useEffect(() => {
    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const wsUrl = `${protocol}//${window.location.host}/ws`;
    const socket = new WebSocket(wsUrl);

    socket.onopen = () => {
      setIsConnected(true);
      console.log('Connected to inventory WebSocket');
    };

    socket.onmessage = (event) => {
      try {
        const message = JSON.parse(event.data);
        if (message.type === 'inventory_update') {
          const update: InventoryUpdate = message.data;
          
          // Invalidate related queries to refresh data
          queryClient.invalidateQueries({ queryKey: ['/api/gems'] });
          queryClient.invalidateQueries({ queryKey: ['/api/jewelry'] });
          queryClient.invalidateQueries({ queryKey: ['/api/inventory/low-stock'] });
          
          // Show notification for low stock
          if (update.availableQuantity <= 1) {
            toast({
              title: "Low Stock Alert",
              description: `${update.itemType} ${update.itemId} is running low on stock (${update.availableQuantity} available)`,
              variant: "destructive",
            });
          }
        }
      } catch (error) {
        console.error('Error parsing WebSocket message:', error);
      }
    };

    socket.onclose = () => {
      setIsConnected(false);
      console.log('Disconnected from inventory WebSocket');
    };

    socket.onerror = (error) => {
      setIsConnected(false);
      console.error('WebSocket error:', error);
    };

    return () => {
      socket.close();
    };
  }, [queryClient, toast]);

  return { isConnected };
}