import express from 'express';
import Product from '../models/product.model.js';
import { protect, isAdmin } from '../middleware/authMiddleware.js';
import { storage } from '../utils/cloudinary.js';
import multer from "multer";

const router = express.Router();
const upload = multer({ storage }); 

// ✅ GET all products (public)
// product.routes.js
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json({ success: true, products });  // ✅ frontend đọc data.products
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET related products by brand
router.get("/:id/related", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Không tìm thấy sản phẩm" });

    const related = await Product.find({
      brand: product.brand,
      _id: { $ne: product._id } // loại trừ sản phẩm hiện tại
    }).limit(4); // lấy tối đa 4 sản phẩm liên quan

    res.json(related);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// ✅ GET single product by id (public)
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.status(200).json(product);
  } catch (err) {
    res.status(500).json({ error: 'Server error: ' + err.message });
  }
});

// ✅ POST create new product (admin only)
router.post('/', protect, isAdmin, upload.array('images', 5), async (req, res) => {
  try {
    const {
      name, brand, model, category, price, description,
      inStock, quantity, isFeatured,
      batteryCapacity, range, chargingTime, topSpeed, horsepower, torque,
    } = req.body;

    if (!name || !brand || !model || !category || !price) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const imageUrls = req.files.map(file => file.path); // Cloudinary URLs

    const newProduct = new Product({
      name,
      brand,
      model,
      category,
      price,
      description,
      image: imageUrls[0] || "",
      images: imageUrls,
      specs: { batteryCapacity, range, chargingTime, topSpeed, horsepower, torque },
      inStock,
      quantity,
      isFeatured,
    });

    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (err) {
    res.status(400).json({ error: 'Create failed: ' + err.message });
  }
});

// ✅ PUT update product (admin only)
router.put('/:id', protect, isAdmin, async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.status(200).json(updatedProduct);
  } catch (err) {
    res.status(400).json({ error: 'Update failed: ' + err.message });
  }
});

// ✅ DELETE product (admin only)
router.delete('/:id', protect, isAdmin, async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);

    if (!deletedProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.status(200).json({ message: 'Product deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Delete failed: ' + err.message });
  }
});

export default router;
