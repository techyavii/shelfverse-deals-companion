import express from 'express';
import UserPreference from '../models/UserPreference.model.js';
import { protect } from '../middleware/auth.middleware.js';
import { AuthRequest } from '../middleware/auth.middleware.js';

const router = express.Router();

// @route   GET /api/preferences
// @desc    Get user preferences
// @access  Private
router.get('/', protect, async (req: AuthRequest, res) => {
  try {
    let preferences = await UserPreference.findOne({ userId: req.user?.id }).populate(
      'selectedProducts.productId'
    );

    // Create default preferences if none exist
    if (!preferences) {
      preferences = await UserPreference.create({
        userId: req.user?.id,
        selectedProducts: [],
        totalSavings: 0,
        favoriteCategories: [],
        searchHistory: [],
        preferences: {
          notificationsEnabled: true,
          priceDropAlerts: true,
          dealAlerts: true,
        },
      });
    }

    res.json({
      success: true,
      data: { preferences },
    });
  } catch (error: any) {
    console.error('Get preferences error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Server error',
    });
  }
});

// @route   POST /api/preferences/products
// @desc    Add product to user's selected products
// @access  Private
router.post('/products', protect, async (req: AuthRequest, res) => {
  try {
    const { productId, productName, savings } = req.body;

    if (!productId || !productName || savings === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Product ID, name, and savings are required',
      });
    }

    let preferences = await UserPreference.findOne({ userId: req.user?.id });

    if (!preferences) {
      preferences = await UserPreference.create({
        userId: req.user?.id,
        selectedProducts: [],
        totalSavings: 0,
        favoriteCategories: [],
        searchHistory: [],
        preferences: {
          notificationsEnabled: true,
          priceDropAlerts: true,
          dealAlerts: true,
        },
      });
    }

    // Check if product already selected
    const existingProduct = preferences.selectedProducts.find(
      (p) => p.productId.toString() === productId
    );

    if (existingProduct) {
      return res.status(400).json({
        success: false,
        message: 'Product already in your selections',
      });
    }

    // Add product
    preferences.selectedProducts.push({
      productId,
      productName,
      savings,
      selectedAt: new Date(),
    });

    // Recalculate total savings
    preferences.totalSavings = preferences.selectedProducts.reduce(
      (total, product) => total + product.savings,
      0
    );

    await preferences.save();

    res.json({
      success: true,
      message: 'Product added to selections',
      data: { preferences },
    });
  } catch (error: any) {
    console.error('Add product to preferences error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Server error',
    });
  }
});

// @route   DELETE /api/preferences/products/:productId
// @desc    Remove product from user's selected products
// @access  Private
router.delete('/products/:productId', protect, async (req: AuthRequest, res) => {
  try {
    const preferences = await UserPreference.findOne({ userId: req.user?.id });

    if (!preferences) {
      return res.status(404).json({
        success: false,
        message: 'Preferences not found',
      });
    }

    preferences.selectedProducts = preferences.selectedProducts.filter(
      (p) => p.productId.toString() !== req.params.productId
    );

    // Recalculate total savings
    preferences.totalSavings = preferences.selectedProducts.reduce(
      (total, product) => total + product.savings,
      0
    );

    await preferences.save();

    res.json({
      success: true,
      message: 'Product removed from selections',
      data: { preferences },
    });
  } catch (error: any) {
    console.error('Remove product from preferences error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Server error',
    });
  }
});

// @route   POST /api/preferences/search
// @desc    Add search to user's search history
// @access  Private
router.post('/search', protect, async (req: AuthRequest, res) => {
  try {
    const { query } = req.body;

    if (!query || !query.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Search query is required',
      });
    }

    let preferences = await UserPreference.findOne({ userId: req.user?.id });

    if (!preferences) {
      preferences = await UserPreference.create({
        userId: req.user?.id,
        selectedProducts: [],
        totalSavings: 0,
        favoriteCategories: [],
        searchHistory: [],
        preferences: {
          notificationsEnabled: true,
          priceDropAlerts: true,
          dealAlerts: true,
        },
      });
    }

    // Add search to history (limit to last 50 searches)
    preferences.searchHistory.unshift({
      query: query.trim(),
      searchedAt: new Date(),
    });

    if (preferences.searchHistory.length > 50) {
      preferences.searchHistory = preferences.searchHistory.slice(0, 50);
    }

    await preferences.save();

    res.json({
      success: true,
      message: 'Search added to history',
    });
  } catch (error: any) {
    console.error('Add search to history error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Server error',
    });
  }
});

// @route   PUT /api/preferences/categories
// @desc    Update favorite categories
// @access  Private
router.put('/categories', protect, async (req: AuthRequest, res) => {
  try {
    const { categories } = req.body;

    let preferences = await UserPreference.findOne({ userId: req.user?.id });

    if (!preferences) {
      preferences = await UserPreference.create({
        userId: req.user?.id,
        selectedProducts: [],
        totalSavings: 0,
        favoriteCategories: categories || [],
        searchHistory: [],
        preferences: {
          notificationsEnabled: true,
          priceDropAlerts: true,
          dealAlerts: true,
        },
      });
    } else {
      preferences.favoriteCategories = categories || [];
      await preferences.save();
    }

    res.json({
      success: true,
      message: 'Favorite categories updated',
      data: { preferences },
    });
  } catch (error: any) {
    console.error('Update categories error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Server error',
    });
  }
});

// @route   PUT /api/preferences/settings
// @desc    Update user preferences settings
// @access  Private
router.put('/settings', protect, async (req: AuthRequest, res) => {
  try {
    const { notificationsEnabled, priceDropAlerts, dealAlerts } = req.body;

    let preferences = await UserPreference.findOne({ userId: req.user?.id });

    if (!preferences) {
      preferences = await UserPreference.create({
        userId: req.user?.id,
        selectedProducts: [],
        totalSavings: 0,
        favoriteCategories: [],
        searchHistory: [],
        preferences: {
          notificationsEnabled: notificationsEnabled ?? true,
          priceDropAlerts: priceDropAlerts ?? true,
          dealAlerts: dealAlerts ?? true,
        },
      });
    } else {
      if (notificationsEnabled !== undefined) {
        preferences.preferences.notificationsEnabled = notificationsEnabled;
      }
      if (priceDropAlerts !== undefined) {
        preferences.preferences.priceDropAlerts = priceDropAlerts;
      }
      if (dealAlerts !== undefined) {
        preferences.preferences.dealAlerts = dealAlerts;
      }
      await preferences.save();
    }

    res.json({
      success: true,
      message: 'Preferences updated',
      data: { preferences },
    });
  } catch (error: any) {
    console.error('Update preferences settings error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Server error',
    });
  }
});

export default router;

