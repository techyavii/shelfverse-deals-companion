import mongoose, { Schema, Document } from 'mongoose';

export interface IUserPreference extends Document {
  userId: mongoose.Types.ObjectId;
  selectedProducts: Array<{
    productId: mongoose.Types.ObjectId;
    productName: string;
    savings: number;
    selectedAt: Date;
  }>;
  totalSavings: number;
  favoriteCategories: string[];
  searchHistory: Array<{
    query: string;
    searchedAt: Date;
  }>;
  preferences: {
    notificationsEnabled: boolean;
    priceDropAlerts: boolean;
    dealAlerts: boolean;
  };
  createdAt: Date;
  updatedAt: Date;
}

const userPreferenceSchema = new Schema<IUserPreference>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    selectedProducts: [
      {
        productId: {
          type: Schema.Types.ObjectId,
          ref: 'Product',
          required: true,
        },
        productName: {
          type: String,
          required: true,
        },
        savings: {
          type: Number,
          required: true,
        },
        selectedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    totalSavings: {
      type: Number,
      default: 0,
      min: [0, 'Total savings cannot be negative'],
    },
    favoriteCategories: [
      {
        type: String,
        enum: ['Electronics', 'Kitchen', 'Home & Garden', 'Health & Fitness', 'Other'],
      },
    ],
    searchHistory: [
      {
        query: {
          type: String,
          required: true,
        },
        searchedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    preferences: {
      notificationsEnabled: {
        type: Boolean,
        default: true,
      },
      priceDropAlerts: {
        type: Boolean,
        default: true,
      },
      dealAlerts: {
        type: Boolean,
        default: true,
      },
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
userPreferenceSchema.index({ userId: 1 });

// Method to recalculate total savings
userPreferenceSchema.methods.calculateTotalSavings = function () {
  this.totalSavings = this.selectedProducts.reduce(
    (total: number, product: any) => total + product.savings,
    0
  );
};

const UserPreference = mongoose.model<IUserPreference>('UserPreference', userPreferenceSchema);

export default UserPreference;

