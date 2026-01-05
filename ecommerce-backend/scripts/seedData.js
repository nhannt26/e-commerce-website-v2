const mongoose = require("mongoose");
require("dotenv").config();
const connectDB = require("../config/db");
const Product = require("../models/Product");
const Category = require("../models/Category");

const categories = [
  {
    name: "Electronics",
    description: "Electronic devices and gadgets",
    image: "https://via.placeholder.com/400x200?text=Electronics",
  },
  {
    name: "Clothing",
    description: "Fashion and apparel",
    image: "https://via.placeholder.com/400x200?text=Clothing",
  },
  {
    name: "Home & Garden",
    description: "Home improvement and garden supplies",
    image: "https://via.placeholder.com/400x200?text=Home+Garden",
  },
  {
    name: "Sports",
    description: "Sports equipment and activewear",
    image: "https://via.placeholder.com/400x200?text=Sports",
  },

  // ➕ NEW CATEGORIES
  {
    name: "Books",
    description: "Books, novels, and educational materials",
    image: "https://via.placeholder.com/400x200?text=Books",
  },
  {
    name: "Beauty",
    description: "Beauty and personal care products",
    image: "https://via.placeholder.com/400x200?text=Beauty",
  },
  {
    name: "Toys",
    description: "Toys and games for all ages",
    image: "https://via.placeholder.com/400x200?text=Toys",
  },
  {
    name: "Automotive",
    description: "Car accessories and automotive tools",
    image: "https://via.placeholder.com/400x200?text=Automotive",
  },
  {
    name: "Health",
    description: "Healthcare and wellness products",
    image: "https://via.placeholder.com/400x200?text=Health",
  },
  {
    name: "Furniture",
    description: "Indoor and outdoor furniture",
    image: "https://via.placeholder.com/400x200?text=Furniture",
  },
  {
    name: "Office Supplies",
    description: "Office essentials and stationery",
    image: "https://via.placeholder.com/400x200?text=Office+Supplies",
  },
  {
    name: "Pet Supplies",
    description: "Products for pets and pet care",
    image: "https://via.placeholder.com/400x200?text=Pet+Supplies",
  },
];

// Utility: random helpers
const random = (arr) => arr[Math.floor(Math.random() * arr.length)];
const randomFloat = (min, max) => +(Math.random() * (max - min) + min).toFixed(2);
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// Generate sample products per category
const generateProducts = (categoryName) => {
  const productTemplates = {
    Electronics: [
      {
        name: "Wireless Mouse",
        brand: "TechGear",
        features: ["2.4GHz wireless", "6 buttons", "Ergonomic design"],
      },
      {
        name: "Bluetooth Headphones",
        brand: "SoundMax",
        features: ["Noise-cancelling", "20-hour battery life", "Wireless"],
      },
      {
        name: "Smartwatch Pro",
        brand: "TimeTech",
        features: ["Heart rate monitor", "GPS tracking", "Water-resistant"],
      },
    ],
    Clothing: [
      {
        name: "Men’s Cotton T-Shirt",
        brand: "UrbanWear",
        features: ["100% cotton", "Regular fit", "Machine washable"],
      },
      {
        name: "Women’s Denim Jacket",
        brand: "StyleZone",
        features: ["Blue denim", "Button closure", "Classic fit"],
      },
      {
        name: "Unisex Hoodie",
        brand: "ComfyLife",
        features: ["Fleece lining", "Front pocket", "Drawstring hood"],
      },
    ],
    "Home & Garden": [
      {
        name: "Ceramic Vase Set",
        brand: "HomeStyle",
        features: ["Handmade", "Matte finish", "Set of 3"],
      },
      {
        name: "LED Desk Lamp",
        brand: "BrightHome",
        features: ["Touch control", "3 brightness levels", "Energy efficient"],
      },
      {
        name: "Garden Watering Can",
        brand: "GreenThumb",
        features: ["2-liter capacity", "Durable plastic", "Easy-pour spout"],
      },
    ],
    Sports: [
      {
        name: "Yoga Mat Pro",
        brand: "FitLine",
        features: ["Non-slip surface", "6mm thickness", "Eco-friendly"],
      },
      {
        name: "Football",
        brand: "ProSport",
        features: ["PU leather", "Official size 5", "Durable stitching"],
      },
      {
        name: "Running Shoes",
        brand: "SprintX",
        features: ["Breathable mesh", "Rubber sole", "Lightweight design"],
      },
    ],
    // ➕ BOOKS
    Books: [
      {
        name: "Clean Code",
        brand: "Prentice Hall",
        features: ["Programming best practices", "Robert C. Martin", "Paperback"],
      },
      {
        name: "Atomic Habits",
        brand: "Penguin",
        features: ["Self-improvement", "James Clear", "Bestseller"],
      },
      {
        name: "Deep Work",
        brand: "Grand Central",
        features: ["Productivity", "Cal Newport", "Focus techniques"],
      },
    ],

    // ➕ BEAUTY
    Beauty: [
      {
        name: "Vitamin C Serum",
        brand: "GlowUp",
        features: ["Brightening", "Anti-aging", "Paraben-free"],
      },
      {
        name: "Aloe Vera Face Wash",
        brand: "PureSkin",
        features: ["Gentle cleansing", "Hydrating", "For all skin types"],
      },
      {
        name: "Matte Lipstick",
        brand: "LuxeBeauty",
        features: ["Long-lasting", "Rich color", "Moisturizing"],
      },
    ],

    // ➕ TOYS
    Toys: [
      {
        name: "Remote Control Car",
        brand: "SpeedToy",
        features: ["Rechargeable", "High speed", "Durable build"],
      },
      {
        name: "Building Blocks Set",
        brand: "CreativeKids",
        features: ["Educational", "100 pieces", "Safe materials"],
      },
      {
        name: "Plush Teddy Bear",
        brand: "SoftJoy",
        features: ["Ultra soft", "Machine washable", "Kids friendly"],
      },
    ],

    // ➕ AUTOMOTIVE
    Automotive: [
      {
        name: "Car Phone Holder",
        brand: "AutoGrip",
        features: ["360° rotation", "Dashboard mount", "Strong suction"],
      },
      {
        name: "Portable Air Compressor",
        brand: "RoadMate",
        features: ["Digital display", "Fast inflation", "Compact design"],
      },
      {
        name: "Car Vacuum Cleaner",
        brand: "CleanRide",
        features: ["High suction", "Lightweight", "Corded"],
      },
    ],

    // ➕ HEALTH
    Health: [
      {
        name: "Digital Thermometer",
        brand: "HealthPlus",
        features: ["Fast reading", "Accurate", "LCD display"],
      },
      {
        name: "Blood Pressure Monitor",
        brand: "MediCare",
        features: ["Automatic", "Arm cuff", "Memory storage"],
      },
      {
        name: "Vitamin D Supplements",
        brand: "WellLife",
        features: ["Immune support", "60 capsules", "High potency"],
      },
    ],
    // ➕ FURNITURE
    Furniture: [
      {
        name: "Wooden Coffee Table",
        brand: "HomeCraft",
        features: ["Solid wood", "Modern design", "Easy assembly"],
      },
      {
        name: "Office Chair",
        brand: "ComfortSeat",
        features: ["Ergonomic", "Adjustable height", "Breathable mesh"],
      },
      {
        name: "Bookshelf 5-Tier",
        brand: "SpacePlus",
        features: ["Large capacity", "Sturdy frame", "Minimalist style"],
      },
    ],

    // ➕ OFFICE SUPPLIES
    "Office Supplies": [
      {
        name: "Notebook A5",
        brand: "PaperPro",
        features: ["100 pages", "Smooth paper", "Hard cover"],
      },
      {
        name: "Ballpoint Pen Set",
        brand: "WriteOn",
        features: ["Pack of 10", "Smooth ink", "Long-lasting"],
      },
      {
        name: "Desk Organizer",
        brand: "OfficeEase",
        features: ["Multi-compartment", "Durable plastic", "Compact size"],
      },
    ],

    // ➕ PET SUPPLIES
    "Pet Supplies": [
      {
        name: "Dog Food Premium",
        brand: "PetNutrition",
        features: ["High protein", "No artificial colors", "5kg pack"],
      },
      {
        name: "Cat Scratching Post",
        brand: "PurrPlay",
        features: ["Durable sisal", "Stable base", "Cat-friendly"],
      },
      {
        name: "Pet Water Fountain",
        brand: "AquaPet",
        features: ["Automatic circulation", "Quiet pump", "Easy to clean"],
      },
    ],
  };

  return productTemplates[categoryName].map((item, i) => ({
    name: item.name,
    description: `${item.name} by ${item.brand} — premium quality for everyday use.`,
    price: randomFloat(10, 199),
    compareAtPrice: randomFloat(200, 299),
    brand: item.brand,
    stock: randomInt(50, 200),
    images: [`https://source.unsplash.com/600x400/?${encodeURIComponent(`${item.name} ${item.brand}`)}`],
    features: item.features,
    specifications: {
      Material: "Varies",
      Warranty: "1 year",
      Origin: "Imported",
    },
    rating: randomFloat(3.5, 5),
    numReviews: randomInt(10, 500),
    featured: Math.random() < 0.3, // ~30% featured
    category: categoryName,
  }));
};

const seedData = async () => {
  try {
    await connectDB();

    console.log("🗑️ Clearing existing data...");
    await Product.deleteMany({});
    await Category.deleteMany({});

    console.log("📦 Creating categories...");
    const createdCategories = await Category.insertMany(categories);
    console.log(`✅ ${createdCategories.length} categories created`);

    // Map category names → ObjectIds
    const categoryMap = {};
    createdCategories.forEach((cat) => {
      categoryMap[cat.name.toLowerCase()] = cat._id;
    });

    console.log("📦 Generating products...");
    const allProducts = categories.flatMap((cat) => generateProducts(cat.name));

    const slugify = (str) =>
      str
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");

    // Assign category ObjectIds + SKU
    const productsWithCategoryIds = allProducts.map((p, index) => {
      const categoryId = categoryMap[p.category.toLowerCase()];
      if (!categoryId) throw new Error(`Category not found: ${p.category}`);
      return {
        ...p,
        category: categoryId,
        sku: `SKU-${index + 1}-${Date.now()}`,
        slug: `${slugify(p.name)}-${index + 1}`,
      };
    });

    const createdProducts = await Product.insertMany(productsWithCategoryIds);

    console.log(`✅ ${createdProducts.length} products created`);
    console.log("🎉 Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
};

seedData();
