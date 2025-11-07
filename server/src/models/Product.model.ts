import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  originalPrice: number;
  matchedPrice: number;
  savings: number;
  competitor: string;
  category: string;
  image: string;
  inStock: boolean;
  rating: number;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

const productSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    originalPrice: {
      type: Number,
      required: [true, 'Original price is required'],
      min: [0, 'Price cannot be negative'],
    },
    matchedPrice: {
      type: Number,
      required: [true, 'Matched price is required'],
      min: [0, 'Price cannot be negative'],
    },
    savings: {
      type: Number,
      required: true,
      min: [0, 'Savings cannot be negative'],
    },
    competitor: {
      type: String,
      required: [true, 'Competitor name is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Electronics', 'Kitchen', 'Home & Garden', 'Health & Fitness', 'Other'],
    },
    image: {
      type: String,
      default: '📦',
    },
    inStock: {
      type: Boolean,
      default: true,
    },
    rating: {
      type: Number,
      min: [0, 'Rating cannot be less than 0'],
      max: [5, 'Rating cannot be more than 5'],
      default: 0,
    },
    description: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Index for search functionality
productSchema.index({ name: 'text', category: 'text', description: 'text' });

const Product = mongoose.model<IProduct>('Product', productSchema);

export default Product;

