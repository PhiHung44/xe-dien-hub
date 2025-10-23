import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  brand: {
    type: String,
    required: true,
    trim: true,
  },
  model: {
    type: String,
    required: true,
    trim: true,
  },
  category: {
    type: String,
    required: true,
    enum: ['SUV', 'Sedan', 'Truck', 'Hatchback', 'Electric', 'Hybrid', 'Other'],
    default: 'Electric',
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  description: {
    type: String,
    default: '',
    trim: true,
  },
  image: {
    type: String, // URL hoặc path tới ảnh
    default: '',
  },
  images: [String], // mảng hình ảnh phụ
  specs: {
    batteryCapacity: String,
    range: String,
    chargingTime: String,
    topSpeed: String,
    horsepower: String,
    torque: String,
  },
  inStock: {
    type: Boolean,
    default: true,
  },
  quantity: {
    type: Number,
    default: 0,
    min: 0,
  },
  ratings: {
    average: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    count: {
      type: Number,
      default: 0,
    }
  },
  isFeatured: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true
});

const Product = mongoose.model('Product', productSchema);

export default Product;
