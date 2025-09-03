import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const gems = pgTable("gems", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  type: text("type").notNull(), // sapphire, ruby, emerald, etc.
  origin: text("origin").notNull().default("Ratnapura, Sri Lanka"),
  caratMin: decimal("carat_min", { precision: 5, scale: 2 }).notNull(),
  caratMax: decimal("carat_max", { precision: 5, scale: 2 }).notNull(),
  color: text("color").notNull(),
  description: text("description").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }),
  imageUrl: text("image_url").notNull(),
  certifications: text("certifications").array().notNull().default(sql`'{}'`),
  tags: text("tags").array().notNull().default(sql`'{}'`),
  isInvestmentGrade: boolean("is_investment_grade").notNull().default(false),
  isAvailable: boolean("is_available").notNull().default(true),
  stockQuantity: integer("stock_quantity").notNull().default(0),
  reservedQuantity: integer("reserved_quantity").notNull().default(0),
  lowStockThreshold: integer("low_stock_threshold").notNull().default(5),
});

export const jewelryPieces = pgTable("jewelry_pieces", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  type: text("type").notNull(), // ring, pendant, earrings, bracelet
  metal: text("metal").notNull(), // 18K Gold, White Gold, Platinum
  gemstone: text("gemstone").notNull(),
  caratWeight: decimal("carat_weight", { precision: 5, scale: 2 }).notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  certifications: text("certifications").array().notNull().default(sql`'{}'`),
  isCustomMade: boolean("is_custom_made").notNull().default(false),
  isAvailable: boolean("is_available").notNull().default(true),
  stockQuantity: integer("stock_quantity").notNull().default(0),
  reservedQuantity: integer("reserved_quantity").notNull().default(0),
  lowStockThreshold: integer("low_stock_threshold").notNull().default(1),
});

export const consultationRequests = pgTable("consultation_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  country: text("country").notNull(),
  interest: text("interest").notNull(),
  message: text("message").notNull(),
  createdAt: text("created_at").notNull().default(sql`NOW()`),
  status: text("status").notNull().default("pending"), // pending, contacted, completed
});

export const inventoryHistory = pgTable("inventory_history", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  itemId: text("item_id").notNull(),
  itemType: text("item_type").notNull(), // gem, jewelry
  action: text("action").notNull(), // add_stock, remove_stock, reserve, release, sold
  quantityChange: integer("quantity_change").notNull(),
  previousQuantity: integer("previous_quantity").notNull(),
  newQuantity: integer("new_quantity").notNull(),
  reason: text("reason"),
  timestamp: text("timestamp").notNull().default(sql`NOW()`),
  performedBy: text("performed_by"), // user who made the change
});

export const insertGemSchema = createInsertSchema(gems).omit({
  id: true,
});

export const insertJewelrySchema = createInsertSchema(jewelryPieces).omit({
  id: true,
});

export const insertConsultationSchema = createInsertSchema(consultationRequests).omit({
  id: true,
  createdAt: true,
  status: true,
});

export const insertInventoryHistorySchema = createInsertSchema(inventoryHistory).omit({
  id: true,
  timestamp: true,
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
});

export type InsertGem = z.infer<typeof insertGemSchema>;
export type Gem = typeof gems.$inferSelect;
export type InsertJewelry = z.infer<typeof insertJewelrySchema>;
export type JewelryPiece = typeof jewelryPieces.$inferSelect;
export type InsertConsultation = z.infer<typeof insertConsultationSchema>;
export type ConsultationRequest = typeof consultationRequests.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertInventoryHistory = z.infer<typeof insertInventoryHistorySchema>;
export type InventoryHistory = typeof inventoryHistory.$inferSelect;
