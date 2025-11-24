import React, { useState, useRef } from 'react';
import { Plus, Wand2, Trash2, LogOut, Package, Upload, X, Image as ImageIcon, Search } from 'lucide-react';
import { Product, ProductCategory } from '../types';
import { generateProductDescription } from '../services/geminiService';
import { ADMIN_PASSWORD } from '../constants';

interface AdminDashboardProps {
  products: Product[];
  onAddProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ products, onAddProduct, onDeleteProduct }) => {
  const [isAuthenticated, setIsAuthenticated]
  // API helpers
  const addProductApi = async (product: Product) => {
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product)
    });
    if (!res.ok) throw new Error('Add product failed');
    return res.json();
  };

  const deleteProductApi = async (id: string) => {
    const res = await fetch('/api/products?id=' + encodeURIComponent(id), { method: 'DELETE' });
    if (!res.ok) throw new Error('Delete product failed');
    return res.json();
  };
 = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Form State
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState<ProductCategory>(ProductCategory.COOKWARE);
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  
  // Search State
  const [searchTerm, setSearchTerm] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setErrorMsg('');
    } else {
      setErrorMsg('Invalid password. Hint: admin');
    }
  };

  const handleGenerateDescription = async () => {
    if (!name) return;
    setIsGenerating(true);
    const desc = await generateProductDescription(name, category);
    setDescription(desc);
    setIsGenerating(false);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Basic size check (limit to ~1MB to prevent LocalStorage quota issues)
      if (file.size > 1024 * 1024) {
        alert("File size is too large. Please select an image under 1MB.");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newProduct: Product = {
      id: Date.now().toString(),
      name,
      price: parseFloat(price),
      category,
      imageUrl: imageUrl || 'https://picsum.photos/400/300', // Fallback
      description,
      addedAt: Date.now()
    };
    try {
                      await addProductApi(newProduct);
                      window.dispatchEvent(new Event('productsUpdated'));
                    } catch(err) {
                      console.error('addProductApi error', err);
                    }
    
    // Reset form
    setName('');
    setPrice('');
    setDescription('');
    setImageUrl('');
    alert("Product added successfully!");
  };

  // Filter Logic
  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!isAuthenticated) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-stone-50 px-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full border border-stone-200">
          <div className="text-center mb-8">
            <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <LogOut className="text-amber-600" size={32} />
            </div>
            <h2 className="text-2xl font-bold text-stone-900">Admin Access</h2>
            <p className="text-stone-500 mt-2">Please enter the owner password to manage inventory.</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Enter Password"
                className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            {errorMsg && <p className="text-red-500 text-sm text-center">{errorMsg}</p>}
            <button
              type="submit"
              className="w-full bg-stone-900 text-white font-bold py-3 rounded-lg hover:bg-stone-800 transition-colors"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-stone-900">Inventory Management</h1>
        <button onClick={() => setIsAuthenticated(false)} className="text-stone-500 hover:text-red-500 flex items-center gap-2">
          <LogOut size={20} /> Logout
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Add Product Form */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200 sticky top-24">
            <h2 className="text-xl font-bold text-stone-800 mb-6 flex items-center gap-2">
              <Plus className="text-amber-600" /> Add New Item
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Product Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 outline-none"
                  placeholder="e.g. Copper Kadai"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Price (₹)</label>
                  <input
                    type="number"
                    required
                    step="0.01"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 outline-none"
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ProductCategory)}
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 outline-none"
                  >
                    {Object.values(ProductCategory).map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Product Image</label>
                
                {/* Image Preview & Selection Area */}
                <div className="space-y-3">
                  {imageUrl && (
                    <div className="relative w-full h-48 bg-stone-50 rounded-lg border-2 border-dashed border-amber-200 overflow-hidden group">
                      <img 
                        src={imageUrl} 
                        alt="Product Preview" 
                        className="w-full h-full object-contain" 
                      />
                      <button 
                        type="button"
                        onClick={() => setImageUrl('')}
                        className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                        title="Remove image"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  )}

                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <input
                        type="text"
                        value={imageUrl.startsWith('data:') ? '' : imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                        disabled={imageUrl.startsWith('data:')}
                        className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 outline-none text-sm disabled:bg-stone-50 disabled:text-stone-400"
                        placeholder={imageUrl.startsWith('data:') ? "Image uploaded" : "Paste image URL..."}
                      />
                      <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                    </div>
                    
                    <input 
                      type="file" 
                      ref={fileInputRef}
                      onChange={handleImageUpload}
                      accept="image/*"
                      className="hidden"
                    />
                    
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="bg-stone-900 text-white px-4 py-2 rounded-lg hover:bg-stone-800 transition-colors flex items-center gap-2 text-sm font-medium whitespace-nowrap"
                    >
                      <Upload size={18} /> Upload
                    </button>
                  </div>
                  <p className="text-xs text-stone-500">
                    Upload from device or paste a URL. Max file size: 1MB.
                  </p>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-sm font-medium text-stone-700">Description</label>
                  <button
                    type="button"
                    onClick={handleGenerateDescription}
                    disabled={!name || isGenerating}
                    className="text-xs flex items-center gap-1 text-amber-600 hover:text-amber-700 disabled:opacity-50"
                  >
                    <Wand2 size={12} /> {isGenerating ? 'Thinking...' : 'AI Generate'}
                  </button>
                </div>
                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 outline-none resize-none"
                  placeholder="Enter detailed product description..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-amber-600 text-white font-bold py-3 rounded-lg hover:bg-amber-700 transition-colors shadow-lg shadow-amber-600/20"
              >
                Publish Product
              </button>
            </form>
          </div>
        </div>

        {/* Existing Products List */}
        <div className="lg:col-span-2">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200">
             <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <h2 className="text-xl font-bold text-stone-800 flex items-center gap-2">
                  <Package className="text-stone-600" /> Current Inventory ({products.length})
                </h2>
                
                {/* Search Bar - Styled with Black Text and White Background */}
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-black" size={18} />
                  <input 
                    type="text" 
                    placeholder="Search inventory..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none bg-white text-black placeholder:text-stone-500"
                  />
                </div>
             </div>

            <div className="space-y-4">
              {filteredProducts.length === 0 ? (
                <div className="text-center py-10 text-stone-400">
                  {searchTerm ? "No products match your search." : "No products available. Add one!"}
                </div>
              ) : (
                filteredProducts.map((product) => (
                  <div key={product.id} className="flex items-start gap-4 p-4 rounded-xl border border-stone-100 hover:border-amber-200 transition-colors bg-stone-50/50">
                    <img src={product.imageUrl} alt={product.name} className="w-20 h-20 object-cover rounded-lg bg-stone-200" />
                    <div className="flex-1">
                      <h3 className="font-bold text-stone-900">{product.name}</h3>
                      <div className="flex items-center gap-2 text-sm text-stone-500 mb-1">
                        <span className="bg-stone-200 px-2 py-0.5 rounded text-xs text-stone-700">{product.category}</span>
                        <span>₹{product.price.toFixed(2)}</span>
                      </div>
                      <p className="text-sm text-stone-600 line-clamp-1">{product.description}</p>
                    </div>
                    <button
                      onClick={() => onDeleteProduct(product.id)}
                      className="text-stone-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors"
                      title="Delete Product"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
