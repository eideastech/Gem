import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import { insertConsultationSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all gems
  app.get("/api/gems", async (req, res) => {
    try {
      const gems = await storage.getAllGems();
      res.json(gems);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch gems" });
    }
  });

  // Get investment gems
  app.get("/api/gems/investment", async (req, res) => {
    try {
      const gems = await storage.getInvestmentGems();
      res.json(gems);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch investment gems" });
    }
  });

  // Get gem by ID
  app.get("/api/gems/:id", async (req, res) => {
    try {
      const gem = await storage.getGemById(req.params.id);
      if (!gem) {
        return res.status(404).json({ message: "Gem not found" });
      }
      res.json(gem);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch gem" });
    }
  });

  // Get all jewelry
  app.get("/api/jewelry", async (req, res) => {
    try {
      const jewelry = await storage.getAllJewelry();
      res.json(jewelry);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch jewelry" });
    }
  });

  // Get jewelry by ID
  app.get("/api/jewelry/:id", async (req, res) => {
    try {
      const jewelry = await storage.getJewelryById(req.params.id);
      if (!jewelry) {
        return res.status(404).json({ message: "Jewelry not found" });
      }
      res.json(jewelry);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch jewelry" });
    }
  });

  // Submit consultation request
  app.post("/api/consultation", async (req, res) => {
    try {
      const validatedData = insertConsultationSchema.parse(req.body);
      const consultation = await storage.createConsultationRequest(validatedData);
      res.status(201).json({ 
        message: "Consultation request submitted successfully",
        id: consultation.id 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Invalid request data",
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to submit consultation request" });
    }
  });

  // Get all consultation requests (admin)
  app.get("/api/consultation", async (req, res) => {
    try {
      const consultations = await storage.getAllConsultationRequests();
      res.json(consultations);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch consultation requests" });
    }
  });

  // Inventory Management API Endpoints

  // Update gem stock
  app.put("/api/gems/:id/stock", async (req, res) => {
    try {
      const { stockQuantity, reason } = req.body;
      const gem = await storage.updateGemStock(req.params.id, stockQuantity, reason);
      if (!gem) {
        return res.status(404).json({ message: "Gem not found" });
      }
      
      // Broadcast stock update via WebSocket
      broadcastInventoryUpdate({
        itemId: gem.id,
        itemType: "gem",
        stockQuantity: gem.stockQuantity,
        reservedQuantity: gem.reservedQuantity,
        availableQuantity: gem.stockQuantity - gem.reservedQuantity
      });
      
      res.json(gem);
    } catch (error) {
      res.status(500).json({ message: "Failed to update gem stock" });
    }
  });

  // Reserve gem stock
  app.post("/api/gems/:id/reserve", async (req, res) => {
    try {
      const { quantity } = req.body;
      const gem = await storage.reserveGemStock(req.params.id, quantity);
      if (!gem) {
        return res.status(404).json({ message: "Gem not found or insufficient stock" });
      }
      
      broadcastInventoryUpdate({
        itemId: gem.id,
        itemType: "gem",
        stockQuantity: gem.stockQuantity,
        reservedQuantity: gem.reservedQuantity,
        availableQuantity: gem.stockQuantity - gem.reservedQuantity
      });
      
      res.json(gem);
    } catch (error) {
      res.status(500).json({ message: "Failed to reserve gem stock" });
    }
  });

  // Release gem stock
  app.post("/api/gems/:id/release", async (req, res) => {
    try {
      const { quantity } = req.body;
      const gem = await storage.releaseGemStock(req.params.id, quantity);
      if (!gem) {
        return res.status(404).json({ message: "Gem not found or insufficient reserved stock" });
      }
      
      broadcastInventoryUpdate({
        itemId: gem.id,
        itemType: "gem",
        stockQuantity: gem.stockQuantity,
        reservedQuantity: gem.reservedQuantity,
        availableQuantity: gem.stockQuantity - gem.reservedQuantity
      });
      
      res.json(gem);
    } catch (error) {
      res.status(500).json({ message: "Failed to release gem stock" });
    }
  });

  // Update jewelry stock
  app.put("/api/jewelry/:id/stock", async (req, res) => {
    try {
      const { stockQuantity, reason } = req.body;
      const jewelry = await storage.updateJewelryStock(req.params.id, stockQuantity, reason);
      if (!jewelry) {
        return res.status(404).json({ message: "Jewelry not found" });
      }
      
      broadcastInventoryUpdate({
        itemId: jewelry.id,
        itemType: "jewelry",
        stockQuantity: jewelry.stockQuantity,
        reservedQuantity: jewelry.reservedQuantity,
        availableQuantity: jewelry.stockQuantity - jewelry.reservedQuantity
      });
      
      res.json(jewelry);
    } catch (error) {
      res.status(500).json({ message: "Failed to update jewelry stock" });
    }
  });

  // Get low stock items
  app.get("/api/inventory/low-stock", async (req, res) => {
    try {
      const lowStockGems = await storage.getLowStockGems();
      const lowStockJewelry = await storage.getLowStockJewelry();
      res.json({
        gems: lowStockGems,
        jewelry: lowStockJewelry,
        totalItems: lowStockGems.length + lowStockJewelry.length
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch low stock items" });
    }
  });

  // Get inventory history
  app.get("/api/inventory/history/:itemId?", async (req, res) => {
    try {
      const history = await storage.getInventoryHistory(req.params.itemId);
      res.json(history);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch inventory history" });
    }
  });

  const httpServer = createServer(app);
  
  // WebSocket server for real-time inventory updates
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });
  
  const connectedClients = new Set<WebSocket>();

  wss.on('connection', (ws) => {
    connectedClients.add(ws);
    console.log('Client connected to inventory WebSocket');
    
    ws.on('close', () => {
      connectedClients.delete(ws);
      console.log('Client disconnected from inventory WebSocket');
    });
    
    ws.on('error', (error) => {
      console.error('WebSocket error:', error);
      connectedClients.delete(ws);
    });
  });

  // Function to broadcast inventory updates to all connected clients
  function broadcastInventoryUpdate(update: {
    itemId: string;
    itemType: string;
    stockQuantity: number;
    reservedQuantity: number;
    availableQuantity: number;
  }) {
    const message = JSON.stringify({
      type: 'inventory_update',
      data: update
    });
    
    connectedClients.forEach(ws => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(message);
      }
    });
  }

  return httpServer;
}
