import React, { useState, useEffect } from 'react';
import { DollarSign, Check, TrendingDown, Star, Filter, ChevronDown, X, Loader2 } from 'lucide-react';
import { apiClient } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { PlaceholdersAndVanishInput } from '@/components/ui/placeholders-and-vanish-input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import PriceSaveCard from '@/components/PriceSaveCard';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useToast } from '@/hooks/use-toast';

const categories = [
  "All Categories",
  "Electronics",
  "Kitchen",
  "Home & Garden",
  "Health & Fitness",
];

interface Product {
  _id: string;
  id?: string;
  name: string;
  originalPrice: number;
  matchedPrice: number;
  savings: number;
  competitor: string;
  category: string;
  image: string;
  inStock: boolean;
  rating: number;
}

const placeholders = [
  "Search for Samsung TV...",
  "Find Dyson vacuum deals...",
  "Apple AirPods price match...",
  "KitchenAid mixer discounts...",
  "Fitness tracker savings...",
];

interface SelectedProduct {
  id: string;
  productId: string;
  name: string;
  savings: number;
}

const CostcoPriceMatch: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<SelectedProduct[]>([]);
  const [totalSavings, setTotalSavings] = useState(0);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();

  // Fetch products from backend
  useEffect(() => {
    fetchProducts();
    if (isAuthenticated) {
      loadUserPreferences();
    }
  }, [isAuthenticated]);

  // Fetch products when search or category changes
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchProducts();
      if (isAuthenticated && searchTerm.trim()) {
        saveSearchHistory(searchTerm);
      }
    }, 300); // Debounce search

    return () => clearTimeout(timeoutId);
  }, [searchTerm, selectedCategory]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await apiClient.getProducts({
        search: searchTerm || undefined,
        category: selectedCategory !== "All Categories" ? selectedCategory : undefined,
        limit: 100,
      });

      if (response.success && response.data) {
        // Map MongoDB _id to id for compatibility
        const mappedProducts = response.data.products.map((p: Product) => ({
          ...p,
          id: p._id || p.id,
        }));
        setProducts(mappedProducts);
      } else {
        // Fallback to mock data if backend returns empty
        console.warn('Backend returned no products, using fallback data');
        useFallbackProducts();
      }
    } catch (error: any) {
      console.error('Error fetching products:', error);
      // Fallback to mock data if API fails
      console.warn('API request failed, using fallback mock data');
      useFallbackProducts();
      toast({
        title: "Backend Connection Issue",
        description: "Using sample products. Please ensure the backend server is running.",
        variant: "default",
      });
    } finally {
      setLoading(false);
    }
  };

  // Fallback to mock products when backend is unavailable
  const useFallbackProducts = () => {
    const mockProducts: Product[] = [
      {
        _id: '1',
        id: '1',
        name: 'Samsung 65" 4K Smart TV',
        originalPrice: 899.99,
        matchedPrice: 799.99,
        savings: 100.00,
        competitor: 'Best Buy',
        category: 'Electronics',
        image: '📺',
        inStock: true,
        rating: 4.5
      },
      {
        _id: '2',
        id: '2',
        name: 'Dyson V15 Vacuum Cleaner',
        originalPrice: 649.99,
        matchedPrice: 579.99,
        savings: 70.00,
        competitor: 'Amazon',
        category: 'Home & Garden',
        image: '🧹',
        inStock: true,
        rating: 4.8
      },
      {
        _id: '3',
        id: '3',
        name: 'KitchenAid Stand Mixer',
        originalPrice: 449.99,
        matchedPrice: 399.99,
        savings: 50.00,
        competitor: 'Target',
        category: 'Kitchen',
        image: '🥧',
        inStock: false,
        rating: 4.7
      },
      {
        _id: '4',
        id: '4',
        name: 'Apple AirPods Pro 2',
        originalPrice: 249.99,
        matchedPrice: 199.99,
        savings: 50.00,
        competitor: 'Walmart',
        category: 'Electronics',
        image: '🎧',
        inStock: true,
        rating: 4.6
      },
      {
        _id: '5',
        id: '5',
        name: 'Ninja Foodi Pressure Cooker',
        originalPrice: 179.99,
        matchedPrice: 149.99,
        savings: 30.00,
        competitor: 'Home Depot',
        category: 'Kitchen',
        image: '🍲',
        inStock: true,
        rating: 4.4
      },
      {
        _id: '6',
        id: '6',
        name: 'Fitbit Charge 5',
        originalPrice: 199.99,
        matchedPrice: 149.99,
        savings: 50.00,
        competitor: 'Amazon',
        category: 'Health & Fitness',
        image: '⌚',
        inStock: true,
        rating: 4.3
      },
    ];

    // Filter mock products based on search and category
    let filtered = mockProducts;
    
    if (searchTerm.trim()) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (selectedCategory !== "All Categories") {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }
    
    setProducts(filtered);
  };

  const loadUserPreferences = async () => {
    try {
      const response = await apiClient.getPreferences();
      if (response.success && response.data?.preferences) {
        const prefs = response.data.preferences;
        // Map selected products from backend format
        const mapped = prefs.selectedProducts.map((sp: any) => ({
          id: sp.productId?._id || sp.productId,
          productId: sp.productId?._id || sp.productId,
          name: sp.productName,
          savings: sp.savings,
        }));
        setSelectedProducts(mapped);
        setTotalSavings(prefs.totalSavings || 0);
      }
    } catch (error: any) {
      console.error('Error loading preferences:', error);
    }
  };

  const saveSearchHistory = async (query: string) => {
    if (!isAuthenticated || !query.trim()) return;
    try {
      await apiClient.addSearchToHistory(query);
    } catch (error) {
      console.error('Error saving search history:', error);
    }
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    fetchProducts();
    if (isAuthenticated && searchTerm.trim()) {
      saveSearchHistory(searchTerm);
    }
  };

  useEffect(() => {
    const total = selectedProducts.reduce((sum, product) => sum + product.savings, 0);
    setTotalSavings(total);
  }, [selectedProducts]);

  const handleProductSelect = async (product: Product, isChecked: boolean) => {
    if (!isAuthenticated) {
      toast({
        title: "Sign in required",
        description: "Please sign in to save your product selections.",
        variant: "default",
      });
      return;
    }

    if (isChecked) {
      const newProduct = {
        id: product.id || product._id,
        productId: product.id || product._id,
        name: product.name,
        savings: product.savings,
      };

      setSelectedProducts(prev => [...prev, newProduct]);

      // Save to backend
      try {
        setSaving(true);
        await apiClient.addProductToSelections(
          product.id || product._id,
          product.name,
          product.savings
        );
        toast({
          title: "Product added",
          description: `${product.name} has been added to your selections.`,
        });
      } catch (error: any) {
        // Remove from local state if backend save fails
        setSelectedProducts(prev => prev.filter(p => p.id !== newProduct.id));
        toast({
          title: "Error",
          description: error.message || "Failed to save product selection.",
          variant: "destructive",
        });
      } finally {
        setSaving(false);
      }
    } else {
      const productId = product.id || product._id;
      setSelectedProducts(prev => prev.filter(p => p.id !== productId));

      // Remove from backend
      try {
        setSaving(true);
        await apiClient.removeProductFromSelections(productId);
      } catch (error: any) {
        // Re-add to local state if backend removal fails
        setSelectedProducts(prev => [...prev, {
          id: productId,
          productId: productId,
          name: product.name,
          savings: product.savings,
        }]);
        toast({
          title: "Error",
          description: error.message || "Failed to remove product selection.",
          variant: "destructive",
        });
      } finally {
        setSaving(false);
      }
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
      />
    ));
  };

  const handleRemoveProduct = async (productId: string) => {
    if (!isAuthenticated) {
      setSelectedProducts(prev => prev.filter(p => p.id !== productId));
      return;
    }

    setSelectedProducts(prev => prev.filter(p => p.id !== productId));

    // Also uncheck the corresponding checkbox
    const checkbox = document.querySelector(`input[data-product-id="${productId}"]`) as HTMLInputElement;
    if (checkbox) {
      checkbox.checked = false;
    }

    // Remove from backend
    try {
      await apiClient.removeProductFromSelections(productId);
      toast({
        title: "Product removed",
        description: "Product has been removed from your selections.",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to remove product selection.",
        variant: "destructive",
      });
    }
  };

  const frequentPurchases = products.slice(0, 4);
  const filteredProducts = products;

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-lime-50">
        {/* Clean Header */}
        <div className="bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-6 py-6">
            {/* Header Top */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-6">
                <div className="text-3xl font-black text-gray-900 tracking-tight">COSTCO</div>
                <div className="h-6 w-px bg-gray-300"></div>
                <div className="text-lg font-medium text-gray-600">Price Match Guarantee</div>
              </div>
            </div>

            {/* Search Section */}
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                  Find Your Best Price Match
                </h1>
                <p className="text-lg text-gray-600">
                  Search thousands of products and save with our price match guarantee
                </p>
              </div>

              <div className="relative">
                <div className="p-6">
                  <PlaceholdersAndVanishInput
                    placeholders={placeholders}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onSubmit={onSubmit}
                  />
                </div>

                {/* Category Filter */}
                <div className="flex justify-center mt-4">
                  <div className="flex items-center space-x-2 bg-gray-100 rounded-xl px-4 py-2">
                    <Filter className="w-4 h-4 text-gray-600" />

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button className="flex items-center gap-2 text-gray-700 font-medium hover:text-black transition-colors">
                          {selectedCategory}
                          <ChevronDown className="w-4 h-4" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="w-48">
                        {categories.map((category) => (
                          <DropdownMenuItem
                            key={category}
                            onClick={() => {
                              setSelectedCategory(category);
                              setSearchTerm(category == "All Categories" ? '' : category);
                            }}
                          >
                            {category}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="max-w-7xl mx-auto px-6 py-8">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <span className="ml-3 text-gray-600">Loading products...</span>
            </div>
          ) : (
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Left Column - Products */}
              <div className="flex-1 lg:w-3/4">
                {/* Popular Deals Section */}
                <div className={`mb-12 ${searchTerm.length > 0 ? 'hidden' : ''}`}>
                  <div className="text-center mb-8">
                    <div className="inline-flex items-center bg-[#9FEF00]/20 rounded-full px-4 py-2 mb-4">
                      <TrendingDown className="w-5 h-5 mr-2 text-lime-700" />
                      <span className="text-sm font-semibold text-lime-700">HOT DEALS</span>
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Popular Price Matches</h2>
                    <p className="text-gray-600">Most requested items with guaranteed savings</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {frequentPurchases.map((product) => (
                      <div key={product.id || product._id}>
                        <PriceSaveCard
                          product={product}
                          handleProductSelect={handleProductSelect}
                          renderStars={renderStars}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* All Products Section */}
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h2 className="text-3xl font-bold text-gray-900 mb-2">All Price Match Opportunities</h2>
                      <p className="text-gray-600">Browse all available deals and savings</p>
                    </div>
                    <div className="bg-[#9FEF00]/20 px-4 py-2 rounded-xl">
                      <span className="text-sm font-bold text-lime-700">{filteredProducts.length} Products</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredProducts.length > 0 ? filteredProducts.map((product) => {
                      const productId = product.id || product._id;
                      const isSelected = selectedProducts.some(p => p.id === productId);

                      return (
                        <div key={productId} className="group">
                          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl hover:border-[#9FEF00] transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
                            <div className="p-6">
                              {/* Product Header */}
                              <div className="flex items-start justify-between mb-4">
                                {/* Image container */}
                                <div className="text-4xl bg-gray-50 p-4 rounded-2xl shadow-inner">
                                  {product.image}
                                </div>

                                {/* Checkbox + Out of Stock label */}
                                <div className="flex flex-col items-end space-y-3">
                                  <input
                                    type="checkbox"
                                    data-product-id={productId}
                                    checked={isSelected}
                                    className="w-5 h-5 text-[#9FEF00] rounded border-gray-300 focus:ring-[#9FEF00] focus:ring-2 cursor-pointer"
                                    onChange={(e) => handleProductSelect(product, e.target.checked)}
                                    disabled={saving}
                                  />
                                  {!product.inStock && (
                                    <span className="text-xs bg-red-100 text-red-700 px-3 py-1 rounded-full font-medium">
                                      Out of Stock
                                    </span>
                                  )}
                                </div>
                              </div>

                              {/* Product Name */}
                              <h3 className="font-bold text-lg text-gray-900 mb-3 leading-snug line-clamp-2">
                                {product.name}
                              </h3>

                              {/* Rating */}
                              <div className="flex items-center mb-4">
                                {renderStars(product.rating)}
                                <span className="ml-2 text-sm text-gray-500">({product.rating})</span>
                              </div>

                              {/* Pricing Section */}
                              <div className="space-y-4">
                                <div className="flex justify-between items-start">
                                  {/* Original Price */}
                                  <div>
                                    <span className="text-xs text-gray-500 font-medium">Original</span>
                                    <div className="text-gray-500 line-through text-lg font-semibold">${product.originalPrice}</div>
                                  </div>

                                  {/* Match Price */}
                                  <div className="text-right">
                                    <span className="text-xs text-gray-700 font-medium">Match Price</span>
                                    <div className="font-black text-2xl text-gray-900">${product.matchedPrice}</div>
                                  </div>
                                </div>

                                {/* Savings Tag */}
                                <div className="p-[2px] rounded-xl bg-gradient-to-r from-[#9FEF00] to-lime-400">
                                  <div className="bg-white rounded-[10px] text-center px-3 py-2">
                                    <div className="text-gray-900 font-black text-lg">
                                      SAVE ${product.savings.toFixed(2)}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    }) : (
                      <div className="col-span-1 md:col-span-2 xl:col-span-3 text-center p-8 bg-white rounded-2xl shadow-sm">
                        <h3 className="text-xl font-semibold text-gray-700">No products found</h3>
                        <p className="text-gray-500 mt-2">Try adjusting your search or filter options.</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column - Saved Cost Summary (Sticky) */}
              <div className="lg:w-1/4">
                <div className="sticky top-24">
                  <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
                    {/* Total Savings Header */}
                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-bold text-gray-900 flex items-center">
                          <DollarSign className="w-5 h-5 mr-2 text-[#9FEF00]" />
                          Your Savings
                        </h3>
                      </div>
                      <div className="bg-gradient-to-r from-[#9FEF00] to-lime-400 px-6 py-4 rounded-xl shadow-md text-center">
                        <div className="text-sm text-gray-700 font-medium mb-1">Total Saved</div>
                        <div className="text-4xl font-black text-gray-900">${totalSavings.toFixed(2)}</div>
                      </div>
                    </div>

                    {/* Selected Products List */}
                    {selectedProducts.length > 0 ? (
                      <>
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="text-lg font-semibold text-gray-900 flex items-center">
                            <Check className="w-5 h-5 mr-2 text-[#9FEF00]" />
                            Selected Items
                          </h4>
                          <div className="bg-[#9FEF00]/20 px-3 py-1 rounded-lg">
                            <span className="text-xs font-bold text-lime-700">{selectedProducts.length}</span>
                          </div>
                        </div>

                        <div className="space-y-3 mb-6 max-h-[400px] overflow-y-auto">
                          {selectedProducts.map((product) => (
                            <div key={product.id} className="flex justify-between items-start py-3 px-4 bg-gray-50 rounded-xl group hover:bg-gray-100 transition-colors">
                              <div className="flex-1 min-w-0 pr-2">
                                <span className="text-sm text-gray-900 font-medium block truncate">{product.name}</span>
                                <span className="text-xs text-gray-500 mt-1">Savings: ${product.savings.toFixed(2)}</span>
                              </div>
                              <button
                                onClick={() => handleRemoveProduct(product.id)}
                                className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200 flex-shrink-0"
                                title="Remove item"
                                disabled={saving}
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                        </div>

                        <div className="pt-4 border-t border-gray-200">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm text-gray-600">Items Selected:</span>
                            <span className="font-semibold text-gray-900">{selectedProducts.length}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-lg font-bold text-gray-900">Total Savings:</span>
                            <div className="bg-gradient-to-r from-[#9FEF00] to-lime-400 px-3 py-1.5 rounded-lg">
                              <span className="text-lg font-black text-gray-900">${totalSavings.toFixed(2)}</span>
                            </div>
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="text-center py-8">
                        <Check className="w-12 h-12 mx-auto text-gray-300 mb-3" />
                        <p className="text-sm text-gray-500">No products selected yet</p>
                        <p className="text-xs text-gray-400 mt-2">Check products to start saving!</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default CostcoPriceMatch;
