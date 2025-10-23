import { type User, type InsertUser, type Gem, type InsertGem, type JewelryPiece, type InsertJewelry, type ConsultationRequest, type InsertConsultation, type InventoryHistory, type InsertInventoryHistory } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getAllGems(): Promise<Gem[]>;
  getGemById(id: string): Promise<Gem | undefined>;
  getInvestmentGems(): Promise<Gem[]>;
  createGem(gem: InsertGem): Promise<Gem>;
  updateGemStock(id: string, stockQuantity: number, reason?: string): Promise<Gem | undefined>;
  reserveGemStock(id: string, quantity: number): Promise<Gem | undefined>;
  releaseGemStock(id: string, quantity: number): Promise<Gem | undefined>;
  getLowStockGems(): Promise<Gem[]>;
  
  getAllJewelry(): Promise<JewelryPiece[]>;
  getJewelryById(id: string): Promise<JewelryPiece | undefined>;
  createJewelry(jewelry: InsertJewelry): Promise<JewelryPiece>;
  updateJewelryStock(id: string, stockQuantity: number, reason?: string): Promise<JewelryPiece | undefined>;
  reserveJewelryStock(id: string, quantity: number): Promise<JewelryPiece | undefined>;
  releaseJewelryStock(id: string, quantity: number): Promise<JewelryPiece | undefined>;
  getLowStockJewelry(): Promise<JewelryPiece[]>;
  
  createConsultationRequest(request: InsertConsultation): Promise<ConsultationRequest>;
  getAllConsultationRequests(): Promise<ConsultationRequest[]>;
  
  createInventoryHistory(history: InsertInventoryHistory): Promise<InventoryHistory>;
  getInventoryHistory(itemId?: string): Promise<InventoryHistory[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private gems: Map<string, Gem>;
  private jewelry: Map<string, JewelryPiece>;
  private consultationRequests: Map<string, ConsultationRequest>;
  private inventoryHistory: Map<string, InventoryHistory>;

  constructor() {
    this.users = new Map();
    this.gems = new Map();
    this.jewelry = new Map();
    this.consultationRequests = new Map();
    this.inventoryHistory = new Map();
    this.initializeData();
  }

  private initializeData() {
    // Initialize Ceylon gems data
    const gemData: InsertGem[] = [
      {
        name: "Ceylon Blue Sapphire",
        type: "sapphire",
        origin: "Ratnapura, Sri Lanka",
        caratMin: "2.50",
        caratMax: "15.00",
        color: "Cornflower Blue",
        description: "Legendary Ceylon blue sapphires displaying the famous cornflower blue color with exceptional clarity and brilliance.",
        price: "3500.00",
        imageUrl: "/attached_assets/0cfbcfde-5431-42b5-a64e-5ab7d2ba7809 (1)_1758127596723.webp",
        certifications: ["GIA", "SSEF"],
        tags: ["Natural", "Certified", "Investment Grade"],
        isInvestmentGrade: true,
        isAvailable: true,
      },
      {
        name: "Padparadscha Sapphire",
        type: "sapphire",
        origin: "Ratnapura, Sri Lanka",
        caratMin: "1.25",
        caratMax: "8.50",
        color: "Lotus Blossom Pink-Orange",
        description: "Rare padparadscha sapphires with the distinctive lotus blossom color, the most coveted variety of sapphire.",
        price: "8500.00",
        imageUrl: "https://images.unsplash.com/photo-1544376664-80b17f09d399?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        certifications: ["GIA", "SSEF"],
        tags: ["Rare", "GIA Certified", "Collector's Choice"],
        isInvestmentGrade: true,
        isAvailable: true,
      },
      {
        name: "Ceylon Alexandrite",
        type: "alexandrite",
        origin: "Ratnapura, Sri Lanka",
        caratMin: "0.75",
        caratMax: "5.00",
        color: "Green to Purple-Red",
        description: "Ceylon alexandrite displaying remarkable color change from green in daylight to purple-red in incandescent light.",
        price: "12000.00",
        imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        certifications: ["GIA", "SSEF"],
        tags: ["Color Change", "Certified", "Ultra Rare"],
        isInvestmentGrade: true,
        isAvailable: true,
      },
      {
        name: "Cat's Eye Chrysoberyl",
        type: "chrysoberyl",
        origin: "Ratnapura, Sri Lanka",
        caratMin: "3.00",
        caratMax: "12.00",
        color: "Honey Yellow",
        description: "Ceylon cat's eye chrysoberyl showing perfect chatoyancy with a sharp, centered eye effect.",
        price: "2800.00",
        imageUrl: "https://pixabay.com/get/g6055e515c96f45312826c4d46a43ddabf32362c2c0ec8ac4d3abd9c0cc832e98565f5140d8722ec79c6b55088599e85442f7b9594e080366e6fe9e0825d16bb6_1280.jpg",
        certifications: ["GIA"],
        tags: ["Chatoyant", "Natural", "Premium"],
        isInvestmentGrade: false,
        isAvailable: true,
      },
      {
        name: "Star Sapphire",
        type: "sapphire",
        origin: "Ratnapura, Sri Lanka",
        caratMin: "5.00",
        caratMax: "25.00",
        color: "Blue with Star",
        description: "Ceylon star sapphire displaying perfect six-ray asterism with a well-centered, bright star.",
        price: "1800.00",
        imageUrl: "/src/assets/1.jpg",
        certifications: ["GIA"],
        tags: ["Asterism", "Certified", "Phenomenon"],
        isInvestmentGrade: false,
        isAvailable: true,
      },
      {
        name: "Ceylon Ruby",
        type: "ruby",
        origin: "Ratnapura, Sri Lanka",
        caratMin: "1.50",
        caratMax: "10.00",
        color: "Pinkish Red",
        description: "Ceylon ruby with characteristic pinkish-red color and exceptional clarity, untreated and natural.",
        price: "4200.00",
        imageUrl: "https://pixabay.com/get/g8c6b29139d7c6c2ca3c2757e09853b11af1d1f40d5041ceb7d7dedf851e96f7032bd2af514bfada955e4634ee8552fb80ff8a2920e3c93f550b3e674f16387c0_1280.jpg",
        certifications: ["GIA", "SSEF"],
        tags: ["Natural", "Untreated", "Investment"],
        isInvestmentGrade: true,
        isAvailable: true,
      },
      {
        name: "Ceylon Spinel",
        type: "spinel",
        origin: "Ratnapura, Sri Lanka",
        caratMin: "2.00",
        caratMax: "8.00",
        color: "Vibrant Red",
        description: "Vibrant red Ceylon spinel with exceptional clarity and fire, often mistaken for ruby in historical collections.",
        price: "1500.00",
        imageUrl: "https://pixabay.com/get/g6de421c1850ae56cc0b902358a0e79394e12600faa57c973b842b433001c994987847e37af7ff2473bc27c149bc5c91e3173fe8da98bbd551877cdfb4e273b8b_1280.jpg",
        certifications: ["GIA"],
        tags: ["Natural", "Certified", "Collector"],
        isInvestmentGrade: false,
        isAvailable: true,
      },
      {
        name: "Ceylon Tourmaline",
        type: "tourmaline",
        origin: "Ratnapura, Sri Lanka",
        caratMin: "1.00",
        caratMax: "6.00",
        color: "Forest Green",
        description: "Stunning green Ceylon tourmaline with perfect clarity and excellent cut, displaying rich forest green color.",
        price: "650.00",
        imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        certifications: ["GIA"],
        tags: ["Natural", "Certified", "Quality"],
        isInvestmentGrade: false,
        isAvailable: true,
      },
    ];

    gemData.forEach(gem => {
      const id = randomUUID();
      this.gems.set(id, { 
        ...gem, 
        id,
        origin: gem.origin || "Ratnapura, Sri Lanka",
        price: gem.price || null,
        certifications: gem.certifications || [],
        tags: gem.tags || [],
        isInvestmentGrade: gem.isInvestmentGrade || false,
        isAvailable: gem.isAvailable !== undefined ? gem.isAvailable : true,
        stockQuantity: 25,
        reservedQuantity: 0,
        lowStockThreshold: 5
      });
    });

    // Initialize jewelry data
    const jewelryData: InsertJewelry[] = [
      {
        name: "18K White Gold Ceylon Sapphire Ring",
        type: "ring",
        metal: "18K White Gold",
        gemstone: "3.45 ct Ceylon Blue Sapphire",
        caratWeight: "3.45",
        price: "8950.00",
        description: "Elegant white gold ring featuring a center Ceylon blue sapphire surrounded by natural diamonds.",
        imageUrl: "/src/assets/1.jpg",
        certifications: ["GIA Certified"],
        isCustomMade: false,
        isAvailable: true,
      },
      {
        name: "18K Yellow Gold Padparadscha Pendant",
        type: "pendant",
        metal: "18K Yellow Gold",
        gemstone: "2.78 ct Padparadscha Sapphire",
        caratWeight: "2.78",
        price: "12750.00",
        description: "Stunning yellow gold pendant featuring a rare padparadscha sapphire with diamond halo setting.",
        imageUrl: "https://images.unsplash.com/photo-1544376664-80b17f09d399?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        certifications: ["GIA Certified"],
        isCustomMade: false,
        isAvailable: true,
      },
      {
        name: "18K White Gold Star Sapphire Earrings",
        type: "earrings",
        metal: "18K White Gold",
        gemstone: "6.20 ct Total Star Sapphires",
        caratWeight: "6.20",
        price: "6450.00",
        description: "Elegant white gold earrings featuring matching Ceylon star sapphires with perfect asterism.",
        imageUrl: "/src/assets/1.jpg",
        certifications: ["Certified"],
        isCustomMade: false,
        isAvailable: true,
      },
    ];

    jewelryData.forEach(jewelry => {
      const id = randomUUID();
      this.jewelry.set(id, { 
        ...jewelry, 
        id,
        certifications: jewelry.certifications || [],
        isCustomMade: jewelry.isCustomMade || false,
        isAvailable: jewelry.isAvailable !== undefined ? jewelry.isAvailable : true,
        stockQuantity: 10,
        reservedQuantity: 0,
        lowStockThreshold: 1
      });
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllGems(): Promise<Gem[]> {
    return Array.from(this.gems.values()).filter(gem => gem.isAvailable);
  }

  async getGemById(id: string): Promise<Gem | undefined> {
    return this.gems.get(id);
  }

  async getInvestmentGems(): Promise<Gem[]> {
    return Array.from(this.gems.values()).filter(gem => gem.isInvestmentGrade && gem.isAvailable);
  }

  async createGem(insertGem: InsertGem): Promise<Gem> {
    const id = randomUUID();
    const gem: Gem = { 
      ...insertGem, 
      id,
      origin: insertGem.origin || "Ratnapura, Sri Lanka",
      price: insertGem.price || null,
      certifications: insertGem.certifications || [],
      tags: insertGem.tags || [],
      isInvestmentGrade: insertGem.isInvestmentGrade || false,
      isAvailable: insertGem.isAvailable !== undefined ? insertGem.isAvailable : true,
      stockQuantity: insertGem.stockQuantity || 0,
      reservedQuantity: insertGem.reservedQuantity || 0,
      lowStockThreshold: insertGem.lowStockThreshold || 5
    };
    this.gems.set(id, gem);
    return gem;
  }

  async getAllJewelry(): Promise<JewelryPiece[]> {
    return Array.from(this.jewelry.values()).filter(jewelry => jewelry.isAvailable);
  }

  async getJewelryById(id: string): Promise<JewelryPiece | undefined> {
    return this.jewelry.get(id);
  }

  async createJewelry(insertJewelry: InsertJewelry): Promise<JewelryPiece> {
    const id = randomUUID();
    const jewelry: JewelryPiece = { 
      ...insertJewelry, 
      id,
      certifications: insertJewelry.certifications || [],
      isCustomMade: insertJewelry.isCustomMade || false,
      isAvailable: insertJewelry.isAvailable !== undefined ? insertJewelry.isAvailable : true,
      stockQuantity: insertJewelry.stockQuantity || 0,
      reservedQuantity: insertJewelry.reservedQuantity || 0,
      lowStockThreshold: insertJewelry.lowStockThreshold || 1
    };
    this.jewelry.set(id, jewelry);
    return jewelry;
  }

  async createConsultationRequest(insertConsultation: InsertConsultation): Promise<ConsultationRequest> {
    const id = randomUUID();
    const consultation: ConsultationRequest = { 
      ...insertConsultation, 
      id,
      createdAt: new Date().toISOString(),
      status: "pending"
    };
    this.consultationRequests.set(id, consultation);
    return consultation;
  }

  async getAllConsultationRequests(): Promise<ConsultationRequest[]> {
    return Array.from(this.consultationRequests.values());
  }

  // Inventory Management Methods for Gems
  async updateGemStock(id: string, stockQuantity: number, reason?: string): Promise<Gem | undefined> {
    const gem = this.gems.get(id);
    if (!gem) return undefined;

    const previousQuantity = gem.stockQuantity;
    const updatedGem = { ...gem, stockQuantity };
    this.gems.set(id, updatedGem);

    // Log inventory history
    await this.createInventoryHistory({
      itemId: id,
      itemType: "gem",
      action: stockQuantity > previousQuantity ? "add_stock" : "remove_stock",
      quantityChange: stockQuantity - previousQuantity,
      previousQuantity,
      newQuantity: stockQuantity,
      reason: reason || "Manual update",
      performedBy: "system"
    });

    return updatedGem;
  }

  async reserveGemStock(id: string, quantity: number): Promise<Gem | undefined> {
    const gem = this.gems.get(id);
    if (!gem || gem.stockQuantity - gem.reservedQuantity < quantity) return undefined;

    const updatedGem = { ...gem, reservedQuantity: gem.reservedQuantity + quantity };
    this.gems.set(id, updatedGem);

    await this.createInventoryHistory({
      itemId: id,
      itemType: "gem",
      action: "reserve",
      quantityChange: quantity,
      previousQuantity: gem.reservedQuantity,
      newQuantity: gem.reservedQuantity + quantity,
      reason: "Stock reserved for order",
      performedBy: "system"
    });

    return updatedGem;
  }

  async releaseGemStock(id: string, quantity: number): Promise<Gem | undefined> {
    const gem = this.gems.get(id);
    if (!gem || gem.reservedQuantity < quantity) return undefined;

    const updatedGem = { ...gem, reservedQuantity: gem.reservedQuantity - quantity };
    this.gems.set(id, updatedGem);

    await this.createInventoryHistory({
      itemId: id,
      itemType: "gem",
      action: "release",
      quantityChange: -quantity,
      previousQuantity: gem.reservedQuantity,
      newQuantity: gem.reservedQuantity - quantity,
      reason: "Stock released from order",
      performedBy: "system"
    });

    return updatedGem;
  }

  async getLowStockGems(): Promise<Gem[]> {
    return Array.from(this.gems.values()).filter(gem => 
      gem.stockQuantity - gem.reservedQuantity <= gem.lowStockThreshold
    );
  }

  // Inventory Management Methods for Jewelry
  async updateJewelryStock(id: string, stockQuantity: number, reason?: string): Promise<JewelryPiece | undefined> {
    const jewelry = this.jewelry.get(id);
    if (!jewelry) return undefined;

    const previousQuantity = jewelry.stockQuantity;
    const updatedJewelry = { ...jewelry, stockQuantity };
    this.jewelry.set(id, updatedJewelry);

    await this.createInventoryHistory({
      itemId: id,
      itemType: "jewelry",
      action: stockQuantity > previousQuantity ? "add_stock" : "remove_stock",
      quantityChange: stockQuantity - previousQuantity,
      previousQuantity,
      newQuantity: stockQuantity,
      reason: reason || "Manual update",
      performedBy: "system"
    });

    return updatedJewelry;
  }

  async reserveJewelryStock(id: string, quantity: number): Promise<JewelryPiece | undefined> {
    const jewelry = this.jewelry.get(id);
    if (!jewelry || jewelry.stockQuantity - jewelry.reservedQuantity < quantity) return undefined;

    const updatedJewelry = { ...jewelry, reservedQuantity: jewelry.reservedQuantity + quantity };
    this.jewelry.set(id, updatedJewelry);

    await this.createInventoryHistory({
      itemId: id,
      itemType: "jewelry",
      action: "reserve",
      quantityChange: quantity,
      previousQuantity: jewelry.reservedQuantity,
      newQuantity: jewelry.reservedQuantity + quantity,
      reason: "Stock reserved for order",
      performedBy: "system"
    });

    return updatedJewelry;
  }

  async releaseJewelryStock(id: string, quantity: number): Promise<JewelryPiece | undefined> {
    const jewelry = this.jewelry.get(id);
    if (!jewelry || jewelry.reservedQuantity < quantity) return undefined;

    const updatedJewelry = { ...jewelry, reservedQuantity: jewelry.reservedQuantity - quantity };
    this.jewelry.set(id, updatedJewelry);

    await this.createInventoryHistory({
      itemId: id,
      itemType: "jewelry",
      action: "release",
      quantityChange: -quantity,
      previousQuantity: jewelry.reservedQuantity,
      newQuantity: jewelry.reservedQuantity - quantity,
      reason: "Stock released from order",
      performedBy: "system"
    });

    return updatedJewelry;
  }

  async getLowStockJewelry(): Promise<JewelryPiece[]> {
    return Array.from(this.jewelry.values()).filter(jewelry => 
      jewelry.stockQuantity - jewelry.reservedQuantity <= jewelry.lowStockThreshold
    );
  }

  // Inventory History Methods
  async createInventoryHistory(insertHistory: InsertInventoryHistory): Promise<InventoryHistory> {
    const id = randomUUID();
    const history: InventoryHistory = {
      ...insertHistory,
      id,
      timestamp: new Date().toISOString(),
      reason: insertHistory.reason || null,
      performedBy: insertHistory.performedBy || null
    };
    this.inventoryHistory.set(id, history);
    return history;
  }

  async getInventoryHistory(itemId?: string): Promise<InventoryHistory[]> {
    const allHistory = Array.from(this.inventoryHistory.values());
    if (itemId) {
      return allHistory.filter(history => history.itemId === itemId);
    }
    return allHistory.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }
}

import { DbStorage } from "./db-storage";

export const storage = new DbStorage();
