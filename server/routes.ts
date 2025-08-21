import type { Express } from "express";
import { createServer, type Server } from "http";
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

  const httpServer = createServer(app);
  return httpServer;
}
