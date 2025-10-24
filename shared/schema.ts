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

// Ring schema for frontend-only rings collection (no database table)
export const ringSchema = z.object({
  slug: z.string(),
  name: z.string(),
  price: z.number().positive(),
  currency: z.string().default("USD"),
  metal: z.string(), // e.g., "18K White Gold", "Platinum", "18K Yellow Gold"
  primaryGem: z.string(), // e.g., "Blue Sapphire", "Ruby", "Emerald"
  style: z.string(), // e.g., "Solitaire", "Halo", "Three-Stone", "Vintage"
  images: z.array(z.string()).min(1), // Array of image URLs
  thumbnail: z.string(), // Main thumbnail image
  description: z.string(),
  sku: z.string().optional(),
  inStock: z.boolean().default(true),
  addedAt: z.string(), // ISO date string for "Newest" sorting
  tags: z.array(z.string()).optional(),
  details: z.object({
    gemWeightCt: z.number().optional(),
    ringSize: z.string().optional(),
    certificate: z.string().optional(),
  }).optional(),
  isFeatured: z.boolean().default(false),
});

export type Ring = z.infer<typeof ringSchema>;

// Earring schema for frontend-only earrings collection (no database table)
export const earringSchema = z.object({
  slug: z.string(),
  name: z.string(),
  price: z.number().positive(),
  currency: z.string().default("USD"),
  metal: z.string(), // e.g., "18K White Gold", "Platinum", "18K Yellow Gold"
  primaryGem: z.string(), // e.g., "Blue Sapphire", "Ruby", "Emerald"
  style: z.string(), // e.g., "Stud", "Drop", "Hoop", "Chandelier", "Huggie"
  images: z.array(z.string()).min(1), // Array of image URLs
  thumbnail: z.string(), // Main thumbnail image
  description: z.string(),
  sku: z.string().optional(),
  inStock: z.boolean().default(true),
  addedAt: z.string(), // ISO date string for "Newest" sorting
  tags: z.array(z.string()).optional(),
  details: z.object({
    gemWeightCt: z.number().optional(),
    earringType: z.string().optional(), // "Post", "Lever-back", "Wire", "Clip-on"
    certificate: z.string().optional(),
  }).optional(),
  isFeatured: z.boolean().default(false),
});

export type Earring = z.infer<typeof earringSchema>;

// Pendant schema for frontend-only pendants collection (no database table)
export const pendantSchema = z.object({
  slug: z.string(),
  name: z.string(),
  price: z.number().positive(),
  currency: z.string().default("USD"),
  metal: z.string(), // e.g., "18K White Gold", "Platinum", "18K Yellow Gold"
  primaryGem: z.string(), // e.g., "Blue Sapphire", "Ruby", "Emerald"
  style: z.string(), // e.g., "Solitaire", "Halo", "Drop", "Geometric", "Vintage"
  images: z.array(z.string()).min(1), // Array of image URLs
  thumbnail: z.string(), // Main thumbnail image
  description: z.string(),
  sku: z.string().optional(),
  inStock: z.boolean().default(true),
  addedAt: z.string(), // ISO date string for "Newest" sorting
  tags: z.array(z.string()).optional(),
  details: z.object({
    gemWeightCt: z.number().optional(),
    chainLength: z.string().optional(), // "16 inches", "18 inches", "20 inches"
    certificate: z.string().optional(),
  }).optional(),
  isFeatured: z.boolean().default(false),
});

export type Pendant = z.infer<typeof pendantSchema>;

// Bracelet schema for frontend-only bracelets collection (no database table)
export const braceletSchema = z.object({
  slug: z.string(),
  name: z.string(),
  price: z.number().positive(),
  currency: z.string().default("USD"),
  metal: z.string(), // e.g., "18K White Gold", "Platinum", "18K Yellow Gold", "Silver"
  primaryGem: z.string(), // e.g., "Diamond", "Blue Sapphire", "Ruby", "Emerald", "Tanzanite"
  style: z.string(), // e.g., "Tennis", "Chain", "Bangle", "Charm", "Cuff"
  images: z.array(z.string()).min(1), // Array of image URLs
  thumbnail: z.string(), // Main thumbnail image
  description: z.string(),
  sku: z.string().optional(),
  inStock: z.boolean().default(true),
  addedAt: z.string(), // ISO date string for "Newest" sorting
  tags: z.array(z.string()).optional(),
  details: z.object({
    gemWeightCt: z.number().optional(),
    length: z.string().optional(), // "7 inches", "8 inches"
    width: z.string().optional(), // Width of bracelet band
    certificate: z.string().optional(),
  }).optional(),
  isFeatured: z.boolean().default(false),
});

export type Bracelet = z.infer<typeof braceletSchema>;
