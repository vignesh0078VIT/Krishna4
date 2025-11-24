import React from 'react';
import { Plus } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col border border-stone-100 group">
      <div className="relative h-64 overflow-hidden bg-stone-100">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute top-2 right-2">
           <span className="bg-white/90 backdrop-blur-sm text-stone-800 text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wider">
             {product.category}
           </span>
        </div>
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-lg font-bold text-stone-900 mb-2">{product.name}</h3>
        <p className="text-stone-500 text-sm mb-4 line-clamp-3 flex-1">{product.description}</p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-stone-100">
          <span className="text-2xl font-bold text-amber-600">₹{product.price.toFixed(2)}</span>
          <button
            onClick={() => onAddToCart(product)}
            className="flex items-center gap-1 bg-stone-900 text-white px-4 py-2 rounded-lg hover:bg-stone-700 active:scale-95 transition-all"
          >
            <Plus size={16} /> Add to Cart
          </button>
          <a href={`https://api.whatsapp.com/send/?phone=918098333343&text=${encodeURIComponent(`Hello, I am interested in ${product.name} (id:${product.id}).`)}&type=phone_number&app_absent=0`} target="_blank" rel="noreferrer" className="ml-3 inline-flex items-center px-3 py-2 border rounded text-sm">
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};