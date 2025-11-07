interface Product {
  id: string;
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


// Mock product data
  const products: Product[] = [
    {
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
    }
  ];

  export default products;