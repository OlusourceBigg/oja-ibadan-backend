require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const cloudinary = require("cloudinary").v2;

const Stall = require("./models/Stall");
const Product = require("./models/Product");

const stallRoutes = require("./routes/stallRoutes");
const productRoutes = require("./routes/productRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// 1. Global Middleware FIRST (before any routes)
app.use(cors());
app.use(express.json({ limit: "25mb" }));
app.use(express.urlencoded({ extended: true, limit: "25mb" }));

// 2. Cloudinary Configuration (strictly from environment variables)
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// 3. Multer In-Memory Storage
const storage = multer.memoryStorage();
const upload = multer({ storage });

// 4. MongoDB Connection
const mongoURI = process.env.MONGO_URI;
if (!mongoURI) {
  console.error("❌ ERROR: MONGO_URI is missing in your environment variables!");
} else {
  mongoose
    .connect(mongoURI)
    .then(() => console.log("🔥 [Ọjà Ibadan] Connected to MongoDB Atlas"))
    .catch((err) => console.error("❌ MongoDB Connection Error:", err.message));
}

// 5. Health Check
app.get("/", (req, res) => {
  res.json({ message: "Ọjà Ibadan Marketplace API is active and running." });
});

// 6. Mounted Modular Routes
app.use("/api/stalls", stallRoutes);
app.use("/api/products", productRoutes);

// 7. Standalone Image Upload Endpoint (used by mobile app)
app.post("/api/upload", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No image file provided." });
    }

    const uploadStream = cloudinary.uploader.upload_stream(
      { folder: "oja_ibadan_products" },
      (error, result) => {
        if (error) {
          return res.status(500).json({ error: error.message });
        }
        res.status(200).json({
          success: true,
          imageUrl: result.secure_url,
          publicId: result.public_id,
        });
      }
    );

    uploadStream.end(req.file.buffer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 8. Register Stall (Seller KYC)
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

// 9. Add Product (JSON route)
app.post("/api/products/add", async (req, res) => {
  try {
    const {
      stallId,
      title,
      category,
      price,
      isNegotiable,
      stock,
      parcelSize,
      imageUrls,
      videoReelUrl,
    } = req.body;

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

// 10. Request HappyHour Dispatch
app.post("/api/dispatch/request", async (req, res) => {
  try {
    const { stallId, dropoffAddress, dropoffCoordinates, recipientPhone } = req.body;

    let stall = null;
    if (mongoose.Types.ObjectId.isValid(stallId)) {
      stall = await Stall.findById(stallId);
    }

    const pickupDetails = stall
      ? {
          shopName: stall.shopName,
          market: stall.market,
          stallAddress: stall.stallIdentifier,
          landmark: stall.landmark,
          phone: stall.whatsappPhone,
          coordinates: stall.location?.coordinates || [3.9167, 7.4333],
        }
      : {
          shopName: "Mama Funke Provisions",
          market: "Bodija Market",
          stallAddress: "Line 3, Block B, Shop 10",
          landmark: "Beside Central Mosque",
          phone: "08032437380",
          coordinates: [3.9167, 7.4333],
        };

    const trackingCode = `HH-IBD-${Math.floor(1000 + Math.random() * 9000)}`;

    const dispatchTicket = {
      trackingCode,
      pickup: pickupDetails,
      dropoff: {
        address: dropoffAddress || "University of Ibadan (UI)",
        coordinates: dropoffCoordinates || null,
        phone: recipientPhone || "08032437380",
      },
      status: "ASSIGNED",
      rider: {
        name: "Segun A.",
        phone: "08032437380",
        vehicle: "Bajaj Boxer (OYO-243-BDJ)",
      },
      estimatedFee: 1500,
      createdAt: new Date(),
    };

    res.status(201).json({
      success: true,
      message: "HappyHour dispatch rider assigned successfully.",
      dispatch: dispatchTicket,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 [Ọjà Ibadan Server] Listening on port ${PORT}`);
});