require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Stall = require("./models/Stall");
const Product = require("./models/Product");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// MongoDB Connection
const mongoURI = process.env.MONGO_URI;

if (!mongoURI) {
  console.error("❌ ERROR: MONGO_URI is missing in your .env file!");
} else {
  mongoose
    .connect(mongoURI)
    .then(() => console.log("🔥 [Ọjà Ibadan] Connected to MongoDB Atlas"))
    .catch((err) => console.error("❌ MongoDB Connection Error:", err.message));
}

// Health Check Route
app.get("/", (req, res) => {
  res.json({ message: "Ọjà Ibadan Marketplace API is active and running." });
});

// 1. REGISTER STALL (Seller KYC)
app.post("/api/stalls/register", async (req, res) => {
  try {
    const {
      shopName,
      market,
      stallIdentifier,
      landmark,
      whatsappPhone,
      nin,
      coordinates,
      stallPhotoUrl,
      allocationDocUrl,
    } = req.body;

    if (!shopName || !market || !coordinates || !nin) {
      return res.status(400).json({ error: "Missing required KYC fields." });
    }

    const newStall = new Stall({
      shopName,
      market,
      stallIdentifier,
      landmark,
      whatsappPhone,
      nin,
      location: {
        type: "Point",
        coordinates: [coordinates.longitude, coordinates.latitude],
      },
      stallPhotoUrl: stallPhotoUrl || "",
      allocationDocUrl: allocationDocUrl || "",
      isVerified: true,
    });

    const savedStall = await newStall.save();
    res.status(201).json({ success: true, stall: savedStall });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. ADD PRODUCT
app.post("/api/products/add", async (req, res) => {
  try {
    const { stallId, title, category, price, isNegotiable, stock, parcelSize, imageUrls, videoReelUrl } = req.body;

    const newProduct = new Product({
      stallId,
      title,
      category,
      price,
      isNegotiable,
      stock,
      parcelSize,
      imageUrls: imageUrls || [],
      videoReelUrl: videoReelUrl || "",
    });

    const savedProduct = await newProduct.save();
    res.status(201).json({ success: true, product: savedProduct });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. GET PRODUCTS LIST
app.get("/api/products", async (req, res) => {
  try {
    const { market, category } = req.query;
    let filter = { isAvailable: true };
    if (category) filter.category = category;

    const products = await Product.find(filter).populate("stallId").sort({ createdAt: -1 });

    const filtered = market
      ? products.filter((p) => p.stallId && p.stallId.market === market)
      : products;

    res.json({ success: true, count: filtered.length, products: filtered });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start listening (Keeps the Node process running continuously)
app.listen(PORT, () => {
  console.log(`🚀 [Ọjà Ibadan Server] Listening on port ${PORT}`);
});