import React from 'react';
import { X, Minus, Plus, Trash2, MessageCircle } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, newQuantity: number) => void;
  onRemoveItem: (id: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem
}) => {
  const totalAmount = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleWhatsAppCheckout = () => {
    const phoneNumber = "918098933343";
    
    let message = `*New Order Request - Krishna Industries*\n\n`;
    message += `Hello, I would like to purchase the following items:\n\n`;
    
    cartItems.forEach((item, index) => {
      message += `${index + 1}. *${item.name}*\n   Qty: ${item.quantity} | Price: ₹${(item.price * item.quantity).toFixed(2)}\n`;
    });

    message += `\n*Total Order Value: ₹${totalAmount.toFixed(2)}*`;
    message += `\n\nPlease confirm availability and payment details.`;

    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(url, '_blank');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] overflow-hidden">
      <div className="absolute inset-0 bg-stone-900/50 backdrop-blur-sm" onClick={onClose} />
      
      <div className="absolute inset-y-0 right-0 max-w-md w-full flex">
        <div className="h-full w-full flex flex-col bg-white shadow-xl animate-slide-in">
          
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100">
            <h2 className="text-xl font-bold text-stone-900">Your Cart ({cartItems.length})</h2>
            <button onClick={onClose} className="p-2 hover:bg-stone-100 rounded-full transition-colors">
              <X size={24} className="text-stone-500" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <div className="bg-stone-100 p-4 rounded-full">
                  <MessageCircle size={32} className="text-stone-400" />
                </div>
                <div>
                  <p className="text-stone-900 font-medium">Your cart is empty</p>
                  <p className="text-stone-500 text-sm mt-1">Add some premium kitchenware to get started.</p>
                </div>
                <button 
                  onClick={onClose}
                  className="text-amber-600 font-semibold hover:text-amber-700"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border border-stone-200">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>

                  <div className="flex flex-1 flex-col">
                    <div>
                      <div className="flex justify-between text-base font-medium text-stone-900">
                        <h3 className="line-clamp-2 pr-4">{item.name}</h3>
                        <p className="ml-4">₹{(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                      <p className="mt-1 text-sm text-stone-500">{item.category}</p>
                    </div>
                    <div className="flex flex-1 items-end justify-between text-sm">
                      <div className="flex items-center border border-stone-300 rounded-lg">
                        <button 
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:bg-stone-100 rounded-l-lg disabled:opacity-50"
                          disabled={item.quantity <= 1}
                        >
                          <Minus size={14} />
                        </button>
                        <span className="px-2 font-medium text-stone-900">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:bg-stone-100 rounded-r-lg"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        className="font-medium text-red-500 hover:text-red-600 flex items-center gap-1"
                      >
                        <Trash2 size={14} /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {cartItems.length > 0 && (
            <div className="border-t border-stone-100 px-6 py-6 bg-stone-50">
              <div className="flex justify-between text-base font-medium text-stone-900 mb-4">
                <p>Subtotal</p>
                <p>₹{totalAmount.toFixed(2)}</p>
              </div>
              <p className="mt-0.5 text-sm text-stone-500 mb-6">
                Shipping and taxes calculated at checkout via WhatsApp.
              </p>
              <button
                onClick={handleWhatsAppCheckout}
                className="w-full flex items-center justify-center gap-2 rounded-xl border border-transparent bg-[#25D366] px-6 py-4 text-base font-medium text-white shadow-sm hover:bg-[#20bd5a] transition-colors"
              >
                <MessageCircle size={20} />
                Checkout on WhatsApp
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};