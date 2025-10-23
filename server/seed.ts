import { db } from "./db";
import { gems, jewelryPieces } from "@shared/schema";
import type { InsertGem, InsertJewelry } from "@shared/schema";

async function seed() {
  console.log("Seeding database...");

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
      stockQuantity: 25,
      reservedQuantity: 0,
      lowStockThreshold: 5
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
      stockQuantity: 25,
      reservedQuantity: 0,
      lowStockThreshold: 5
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
      stockQuantity: 25,
      reservedQuantity: 0,
      lowStockThreshold: 5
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
      stockQuantity: 25,
      reservedQuantity: 0,
      lowStockThreshold: 5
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
      stockQuantity: 25,
      reservedQuantity: 0,
      lowStockThreshold: 5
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
      stockQuantity: 25,
      reservedQuantity: 0,
      lowStockThreshold: 5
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
      stockQuantity: 25,
      reservedQuantity: 0,
      lowStockThreshold: 5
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
      stockQuantity: 25,
      reservedQuantity: 0,
      lowStockThreshold: 5
    },
  ];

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
      stockQuantity: 10,
      reservedQuantity: 0,
      lowStockThreshold: 1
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
      stockQuantity: 10,
      reservedQuantity: 0,
      lowStockThreshold: 1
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
      stockQuantity: 10,
      reservedQuantity: 0,
      lowStockThreshold: 1
    },
  ];

  try {
    await db.insert(gems).values(gemData);
    console.log(`✓ Inserted ${gemData.length} gems`);

    await db.insert(jewelryPieces).values(jewelryData);
    console.log(`✓ Inserted ${jewelryData.length} jewelry pieces`);

    console.log("Database seeding completed successfully!");
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  }
}

seed()
  .then(() => {
    console.log("Seed complete");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  });
