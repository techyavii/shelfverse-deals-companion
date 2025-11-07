import React from 'react'

interface Product {
  id?: string;
  _id?: string;
  name: string;
  originalPrice: number;
  matchedPrice: number;
  savings: number;
  category: string;
  image: string;
  inStock: boolean;
  rating: number;
}

interface PriceSaveCardProps {
  product: Product;
  handleProductSelect: (product: Product, isChecked: boolean) => void;
  renderStars: (rating: number) => React.ReactNode;
}

const PriceSaveCard: React.FC<PriceSaveCardProps> = ({ product, handleProductSelect, renderStars }) => {
  const productId = product.id || product._id || '';
  
  return (
    <div key={productId} className="group">
                <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-xl hover:border-[#9FEF00] transition-all duration-300 transform hover:-translate-y-1">
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-3xl bg-gray-50 p-3 rounded-xl">{product.image}</div>
                    <input
                      type="checkbox"
                      data-product-id={productId}
                      className="w-5 h-5 text-[#9FEF00] rounded border-2 border-gray-300 focus:ring-[#9FEF00] focus:ring-2"
                      onChange={(e) => handleProductSelect(product, e.target.checked)}
                    />
                  </div>
                  
                  <h3 className="font-bold text-gray-900 mb-3 text-sm leading-tight line-clamp-2">
                    {product.name}
                  </h3>
                  
                  <div className="flex items-center mb-4">
                    {renderStars(product.rating)}
                    <span className="ml-2 text-xs text-gray-500">({product.rating})</span>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500 line-through text-sm">${product.originalPrice}</span>
                      <span className="font-black text-lg text-gray-900">${product.matchedPrice}</span>
                    </div>
                    <div className="bg-gradient-to-r from-[#9FEF00] to-lime-400 p-3 rounded-xl">
                      <div className="text-gray-900 font-bold text-center text-sm">
                        Save ${product.savings.toFixed(2)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
  )
}


export default PriceSaveCard
