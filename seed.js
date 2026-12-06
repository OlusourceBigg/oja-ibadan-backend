require("dotenv").config();
const mongoose = require("mongoose");

let StallImport = require("./models/Stall");
let ProductImport = require("./models/Product");

// Normalize whether imported as default model or object wrapper
const Stall = StallImport.modelName ? StallImport : (StallImport.Stall || StallImport.default || StallImport);
const Product = ProductImport.modelName ? ProductImport : (ProductImport.Product || ProductImport.default || ProductImport);

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error("❌ MONGO_URI missing in .env");
  process.exit(1);
}

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("🔥 Connected to MongoDB Atlas for seeding...");

    // Clear existing test records
    await Stall.deleteMany({});
    await Product.deleteMany({});
    console.log("🧹 Cleared old test stalls and products.");

    // 1. SEED AUTHENTIC IBADAN STALLS
    const stallsData = [
      {
        shopName: "Iya Moria Tuber & Grains Depot",
        market: "Bodija Market",
        stallIdentifier: "Line 4, Shed 18, Yam Section",
        landmark: "Beside Railway Track, near Mosque",
        whatsappPhone: "08032437380",
        nin: "12345678901",
        location: { type: "Point", coordinates: [3.9167, 7.4333] },
        isVerified: true,
      },
      {
        shopName: "Alhaji Ganiyu Fabrics & Lace Empire",
        market: "Bola Ige International (New Gbagi)",
        stallIdentifier: "Block C, Shop 42",
        landmark: "Gate 2, Old Ife Road Express",
        whatsappPhone: "08123456789",
        nin: "23456789012",
        location: { type: "Point", coordinates: [3.9667, 7.3833] },
        isVerified: true,
      },
      {
        shopName: "Dugbe Prime Tech & Gadgets",
        market: "Dugbe Commercial Hub",
        stallIdentifier: "Suite 12, Cocoa House Complex",
        landmark: "Opposite General Post Office",
        whatsappPhone: "07098765432",
        nin: "34567890123",
        location: { type: "Point", coordinates: [3.8833, 7.3833] },
        isVerified: true,
      },
      {
        shopName: "Mama Titi Wholesale Provisions",
        market: "Agbeni Market",
        stallIdentifier: "Line 1, Shop 05",
        landmark: "Near Gege River Bridge",
        whatsappPhone: "08087654321",
        nin: "45678901234",
        location: { type: "Point", coordinates: [3.8850, 7.3750] },
        isVerified: true,
      },
    ];

    const createdStalls = await Stall.insertMany(stallsData);
    console.log(`✅ Seeded ${createdStalls.length} verified market stalls.`);

    // 2. SEED REAL INVENTORY LINKED TO THOSE STALLS
    const productsData = [
      // Bodija Market Products
      {
        stallId: createdStalls[0]._id,
        title: "Bumper Yam Tubers (Set of 5 Huge Abuja Yams)",
        category: "Foodstuff & Tubers (Bodija)",
        price: 28500,
        isNegotiable: true,
        stock: 45,
        parcelSize: "heavy",
        imageUrls: [
          "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=600&q=80",
        ],
      },
      {
        stallId: createdStalls[0]._id,
        title: "Bag of Mama Gold Parboiled Rice (50kg)",
        category: "Foodstuff & Tubers (Bodija)",
        price: 88000,
        isNegotiable: false,
        stock: 20,
        parcelSize: "heavy",
        imageUrls: [
          "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80",
        ],
      },
      {
        stallId: createdStalls[0]._id,
        title: "Pure Opoji Red Palm Oil (25 Litres Keg)",
        category: "Foodstuff & Tubers (Bodija)",
        price: 36000,
        isNegotiable: true,
        stock: 14,
        parcelSize: "heavy",
        imageUrls: [
          "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80",
        ],
      },

      // New Gbagi Market Products
      {
        stallId: createdStalls[1]._id,
        title: "Royal Voile Swiss Lace (5 Yards - Emerald Green)",
        category: "Fabrics & Textiles (Gbagi)",
        price: 45000,
        isNegotiable: true,
        stock: 8,
        parcelSize: "small",
        imageUrls: [
          "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=600&q=80",
        ],
      },
      {
        stallId: createdStalls[1]._id,
        title: "Original Hollandis Ankara Fabric (6 Yards Block Print)",
        category: "Fabrics & Textiles (Gbagi)",
        price: 22000,
        isNegotiable: false,
        stock: 30,
        parcelSize: "small",
        imageUrls: [
          "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=600&q=80",
        ],
      },

      // Dugbe Market Products
      {
        stallId: createdStalls[2]._id,
        title: "Oraimo 30,000mAh Heavy Duty Fast Charging Power Bank",
        category: "Phones & Electronics (Dugbe/Iwo Rd)",
        price: 32000,
        isNegotiable: false,
        stock: 15,
        parcelSize: "small",
        imageUrls: [
          "https://images.unsplash.com/photo-1609592426508-cc813134608c?auto=format&fit=crop&w=600&q=80",
        ],
      },
      {
        stallId: createdStalls[2]._id,
        title: "Foldable Solar Home Lighting System (3 LED Bulbs + Radio)",
        category: "Phones & Electronics (Dugbe/Iwo Rd)",
        price: 54000,
        isNegotiable: true,
        stock: 6,
        parcelSize: "medium",
        imageUrls: [
          "https://images.unsplash.com/photo-1508873696983-2df5293cb32f?auto=format&fit=crop&w=600&q=80",
        ],
      },

      // Agbeni Wholesale Provisions
      {
        stallId: createdStalls[3]._id,
        title: "Carton of Peak Evaporated Milk (160g x 48 Tins)",
        category: "Provisions & Wholesale (Agbeni)",
        price: 49500,
        isNegotiable: false,
        stock: 25,
        parcelSize: "medium",
        imageUrls: [
          "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80",
        ],
      },
      {
        stallId: createdStalls[3]._id,
        title: "Carton of Golden Penny Spaghetti (500g x 20 Packs)",
        category: "Provisions & Wholesale (Agbeni)",
        price: 28000,
        isNegotiable: false,
        stock: 50,
        parcelSize: "medium",
        imageUrls: [
          "https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&w=600&q=80",
        ],
      },
    ];

    await Product.insertMany(productsData);
    console.log(`✅ Seeded ${productsData.length} genuine commercial products.`);

    console.log("🎉 Seeding completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding Error:", error.message);
    process.exit(1);
  }
};

seedDatabase();