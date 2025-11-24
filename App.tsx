import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { AdminDashboard } from './components/AdminDashboard';
import { CartDrawer } from './components/CartDrawer';
import { Product, ProductCategory, CartItem } from './types';
import { INITIAL_PRODUCTS, CATEGORIES, LOGO_URL } from './constants';
import { Filter, Search, MapPin } from 'lucide-react';

const App: React.FC = () => {
  // --- State Management ---
  const [products, setProducts] = useState<Product[]>([]);

  // Fetch products from server
  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products');
      if (!res.ok) throw new Error('Failed to fetch products');
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error('fetchProducts error', err);
    }
  };

  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [isLoaded, setIsLoaded] = useState(false);

  // Load products from LocalStorage on mount
  useEffect(() => {
    fetchProducts();
    const interval = setInterval(fetchProducts, 3000);
    const _h = () => fetchProducts();
    window.addEventListener('productsUpdated', _h);
    return () => { clearInterval(interval); window.removeEventListener('productsUpdated', _h); };

    fetchProducts();
    const _h = () => fetchProducts();
    window.addEventListener('productsUpdated', _h);
    return () => window.removeEventListener('productsUpdated', _h);

    const savedProducts = localStorage.getItem('krishna_products');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      setProducts(INITIAL_PRODUCTS);
      localStorage.setItem('krishna_products', JSON.stringify(INITIAL_PRODUCTS));
    }
    
    // Also load cart if desired (optional)
    const savedCart = localStorage.getItem('krishna_cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }

    setIsLoaded(true);
  }, []);

  // Sync products to LocalStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('krishna_products', JSON.stringify(products));
    }
  }, [products, isLoaded]);

  // Sync cart to LocalStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('krishna_cart', JSON.stringify(cart));
    }
  }, [cart, isLoaded]);

  const handleAddProduct = (newProduct: Product) => {
    setProducts(prev => [newProduct, ...prev]);
  };

  const handleDeleteProduct = (id: string) => {
    if(window.confirm("Are you sure you want to delete this product? This action cannot be undone.")) {
        // Remove from inventory
        setProducts(prev => prev.filter(p => p.id !== id));
        // Remove from cart if present
        setCart(prev => prev.filter(item => item.id !== id));
    }
  };

  const handleAddToCart = (product: Product) => {
    setCart(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        // If item exists, increment quantity
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      // If new, add to cart with quantity 1
      return [...prev, { ...product, quantity: 1 }];
    });
    
    // Open cart drawer to show confirmation/UI
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  const handleRemoveFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  // Filter Logic
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <Router>
      <div className="min-h-screen bg-stone-50 flex flex-col font-sans">
        <Navbar 
          cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)} 
          onCartClick={() => setIsCartOpen(true)}
        />

        <CartDrawer 
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cart}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveFromCart}
        />

        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              
              {/* Featured Section */}
              <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-stone-900 sm:text-4xl">Trending Collections</h2>
                  <p className="mt-4 text-stone-500">Handpicked essentials for the modern culinary expert.</p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {products.slice(0, 4).map(product => (
                    <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
                  ))}
                </div>
                
                <div className="mt-12 text-center">
                  <Link to="/shop" className="text-amber-600 font-semibold hover:text-amber-700 flex items-center justify-center gap-1">
                    View Full Catalog <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </div>

              {/* Trust Features */}
              <div className="bg-stone-900 text-white py-16">
                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div className="p-4">
                        <div className="text-amber-500 font-bold text-xl mb-2">Premium Quality</div>
                        <p className="text-stone-400">Sourced from the finest materials for durability.</p>
                    </div>
                    <div className="p-4">
                        <div className="text-amber-500 font-bold text-xl mb-2">Fast Shipping</div>
                        <p className="text-stone-400">Delivery within 24-48 hours across the region.</p>
                    </div>
                    <div className="p-4">
                        <div className="text-amber-500 font-bold text-xl mb-2"> Warranty</div> 
                        <p className="text-stone-400">We stand by the excellence of our manufacturing.</p> 
                    </div>
                 </div>
              </div>
            </>
          } />

          <Route path="/shop" element={
            <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
                <h1 className="text-3xl font-bold text-stone-900">Shop Kitchenware</h1>
                
                {/* Search and Filter */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-black" size={18} />
                    <input 
                      type="text" 
                      placeholder="Search products..." 
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 pr-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none w-full sm:w-64 bg-white text-black placeholder:text-stone-500"
                    />
                  </div>
                  <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
                    <Filter className="text-stone-400" size={18} />
                    <button 
                      onClick={() => setActiveCategory('All')}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${activeCategory === 'All' ? 'bg-stone-900 text-white' : 'bg-white text-stone-600 hover:bg-stone-100'}`}
                    >
                      All
                    </button>
                    {CATEGORIES.map(cat => (
                      <button 
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${activeCategory === cat ? 'bg-stone-900 text-white' : 'bg-white text-stone-600 hover:bg-stone-100'}`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                  {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-white rounded-2xl border border-stone-200">
                  <p className="text-stone-500 text-lg">No products found matching your criteria.</p>
                  <button 
                    onClick={() => {setSearchTerm(''); setActiveCategory('All');}}
                    className="mt-4 text-amber-600 font-medium hover:underline"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>
          } />

          <Route path="/admin" element={
            <AdminDashboard 
              products={products} 
              onAddProduct={handleAddProduct} 
              onDeleteProduct={handleDeleteProduct}
            />
          } />
        </Routes>

        {/* Footer */}
        <footer className="bg-white border-t border-stone-200 mt-auto">
          <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex flex-col items-center md:items-start gap-4">
                <div className="flex items-center gap-2">
                  <img src={LOGO_URL} alt="Krishna Industries" className="h-8 w-8 rounded object-contain" />
                  <span className="font-bold text-stone-900">Krishna Industries</span>
                </div>
                <div className="flex items-start gap-2 text-stone-500 text-sm max-w-xs text-center md:text-left">
                  <MapPin size={16} className="mt-1 flex-shrink-0" />
                  <p>Peelamedu, Maheshwari Nagar, Coimbatore, Tamil Nadu 641004, India</p>
                </div>
              </div>
              <p className="text-stone-500 text-sm">
                &copy; {new Date().getFullYear()} Krishna Industries. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;