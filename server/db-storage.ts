import { db } from "./db";
import { 
  type User, type InsertUser, 
  type Gem, type InsertGem, 
  type JewelryPiece, type InsertJewelry, 
  type ConsultationRequest, type InsertConsultation, 
  type InventoryHistory, type InsertInventoryHistory,
  users, gems, jewelryPieces, consultationRequests, inventoryHistory
} from "@shared/schema";
import { eq, desc, lte, sql } from "drizzle-orm";
import type { IStorage } from "./storage";

export class DbStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username));
    return result[0];
  }

  async createUser(user: InsertUser): Promise<User> {
    const result = await db.insert(users).values(user).returning();
    return result[0];
  }

  async getAllGems(): Promise<Gem[]> {
    return await db.select().from(gems).where(eq(gems.isAvailable, true));
  }

  async getGemById(id: string): Promise<Gem | undefined> {
    const result = await db.select().from(gems).where(eq(gems.id, id));
    return result[0];
  }

  async getInvestmentGems(): Promise<Gem[]> {
    return await db.select().from(gems)
      .where(sql`${gems.isInvestmentGrade} = true AND ${gems.isAvailable} = true`);
  }

  async createGem(gem: InsertGem): Promise<Gem> {
    const result = await db.insert(gems).values(gem).returning();
    return result[0];
  }

  async updateGemStock(id: string, stockQuantity: number, reason?: string): Promise<Gem | undefined> {
    const gem = await this.getGemById(id);
    if (!gem) return undefined;

    const previousQuantity = gem.stockQuantity;
    const result = await db.update(gems)
      .set({ stockQuantity })
      .where(eq(gems.id, id))
      .returning();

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

    return result[0];
  }

  async reserveGemStock(id: string, quantity: number): Promise<Gem | undefined> {
    const gem = await this.getGemById(id);
    if (!gem || gem.stockQuantity - gem.reservedQuantity < quantity) return undefined;

    const newReservedQuantity = gem.reservedQuantity + quantity;
    const result = await db.update(gems)
      .set({ reservedQuantity: newReservedQuantity })
      .where(eq(gems.id, id))
      .returning();

    await this.createInventoryHistory({
      itemId: id,
      itemType: "gem",
      action: "reserve",
      quantityChange: quantity,
      previousQuantity: gem.reservedQuantity,
      newQuantity: newReservedQuantity,
      reason: "Stock reserved for order",
      performedBy: "system"
    });

    return result[0];
  }

  async releaseGemStock(id: string, quantity: number): Promise<Gem | undefined> {
    const gem = await this.getGemById(id);
    if (!gem || gem.reservedQuantity < quantity) return undefined;

    const newReservedQuantity = gem.reservedQuantity - quantity;
    const result = await db.update(gems)
      .set({ reservedQuantity: newReservedQuantity })
      .where(eq(gems.id, id))
      .returning();

    await this.createInventoryHistory({
      itemId: id,
      itemType: "gem",
      action: "release",
      quantityChange: -quantity,
      previousQuantity: gem.reservedQuantity,
      newQuantity: newReservedQuantity,
      reason: "Stock released from order",
      performedBy: "system"
    });

    return result[0];
  }

  async getLowStockGems(): Promise<Gem[]> {
    return await db.select().from(gems)
      .where(sql`${gems.stockQuantity} - ${gems.reservedQuantity} <= ${gems.lowStockThreshold}`);
  }

  async getAllJewelry(): Promise<JewelryPiece[]> {
    return await db.select().from(jewelryPieces).where(eq(jewelryPieces.isAvailable, true));
  }

  async getJewelryById(id: string): Promise<JewelryPiece | undefined> {
    const result = await db.select().from(jewelryPieces).where(eq(jewelryPieces.id, id));
    return result[0];
  }

  async createJewelry(jewelry: InsertJewelry): Promise<JewelryPiece> {
    const result = await db.insert(jewelryPieces).values(jewelry).returning();
    return result[0];
  }

  async updateJewelryStock(id: string, stockQuantity: number, reason?: string): Promise<JewelryPiece | undefined> {
    const jewelry = await this.getJewelryById(id);
    if (!jewelry) return undefined;

    const previousQuantity = jewelry.stockQuantity;
    const result = await db.update(jewelryPieces)
      .set({ stockQuantity })
      .where(eq(jewelryPieces.id, id))
      .returning();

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

    return result[0];
  }

  async reserveJewelryStock(id: string, quantity: number): Promise<JewelryPiece | undefined> {
    const jewelry = await this.getJewelryById(id);
    if (!jewelry || jewelry.stockQuantity - jewelry.reservedQuantity < quantity) return undefined;

    const newReservedQuantity = jewelry.reservedQuantity + quantity;
    const result = await db.update(jewelryPieces)
      .set({ reservedQuantity: newReservedQuantity })
      .where(eq(jewelryPieces.id, id))
      .returning();

    await this.createInventoryHistory({
      itemId: id,
      itemType: "jewelry",
      action: "reserve",
      quantityChange: quantity,
      previousQuantity: jewelry.reservedQuantity,
      newQuantity: newReservedQuantity,
      reason: "Stock reserved for order",
      performedBy: "system"
    });

    return result[0];
  }

  async releaseJewelryStock(id: string, quantity: number): Promise<JewelryPiece | undefined> {
    const jewelry = await this.getJewelryById(id);
    if (!jewelry || jewelry.reservedQuantity < quantity) return undefined;

    const newReservedQuantity = jewelry.reservedQuantity - quantity;
    const result = await db.update(jewelryPieces)
      .set({ reservedQuantity: newReservedQuantity })
      .where(eq(jewelryPieces.id, id))
      .returning();

    await this.createInventoryHistory({
      itemId: id,
      itemType: "jewelry",
      action: "release",
      quantityChange: -quantity,
      previousQuantity: jewelry.reservedQuantity,
      newQuantity: newReservedQuantity,
      reason: "Stock released from order",
      performedBy: "system"
    });

    return result[0];
  }

  async getLowStockJewelry(): Promise<JewelryPiece[]> {
    return await db.select().from(jewelryPieces)
      .where(sql`${jewelryPieces.stockQuantity} - ${jewelryPieces.reservedQuantity} <= ${jewelryPieces.lowStockThreshold}`);
  }

  async createConsultationRequest(request: InsertConsultation): Promise<ConsultationRequest> {
    const result = await db.insert(consultationRequests).values(request).returning();
    return result[0];
  }

  async getAllConsultationRequests(): Promise<ConsultationRequest[]> {
    return await db.select().from(consultationRequests).orderBy(desc(consultationRequests.createdAt));
  }

  async createInventoryHistory(history: InsertInventoryHistory): Promise<InventoryHistory> {
    const result = await db.insert(inventoryHistory).values(history).returning();
    return result[0];
  }

  async getInventoryHistory(itemId?: string): Promise<InventoryHistory[]> {
    if (itemId) {
      return await db.select().from(inventoryHistory)
        .where(eq(inventoryHistory.itemId, itemId))
        .orderBy(desc(inventoryHistory.timestamp));
    }
    return await db.select().from(inventoryHistory).orderBy(desc(inventoryHistory.timestamp));
  }
}
