import React from 'react';
import { useCart } from '../contexts/CartContext';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

export function Cart() {
  const { items, updateQuantity, removeItem, total, clearCart } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="text-center py-24 space-y-8">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-32 h-32 bg-gray-50 rounded-full flex items-center justify-center text-gray-200 mx-auto border-4 border-white shadow-inner"
        >
          <ShoppingBag size={64} />
        </motion.div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-gray-900">Your cart is empty</h2>
          <p className="text-gray-500 max-w-[250px] mx-auto">Add some fresh harvest from nearby farmers to your cart!</p>
        </div>
        <Link to="/" className="inline-block bg-primary text-white px-10 py-4 rounded-2xl font-bold hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 active:scale-95">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-10">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 bg-white rounded-xl border border-gray-100 shadow-sm">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Shopping Cart</h1>
      </div>

      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {items.map(item => (
            <motion.div 
              key={item.id}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="bg-white p-4 rounded-[2rem] shadow-sm border border-gray-100 flex gap-4 group"
            >
              <div className="w-24 h-24 rounded-2xl overflow-hidden bg-gray-100 flex-shrink-0">
                <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                <div>
                  <h3 className="font-bold text-gray-900 truncate">{item.name}</h3>
                  <p className="text-xs text-gray-500">{item.quantity}</p>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="flex items-center bg-gray-50 rounded-xl p-1 border border-gray-100">
                    <button 
                      onClick={() => updateQuantity(item.id, item.cartQuantity - 1)}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-600 hover:bg-white hover:shadow-sm transition-all"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-8 text-center font-bold text-sm text-gray-900">{item.cartQuantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.cartQuantity + 1)}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-600 hover:bg-white hover:shadow-sm transition-all"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
              <div className="text-right flex flex-col justify-between py-1">
                <p className="font-bold text-primary text-lg">₹{item.price * item.cartQuantity}</p>
                <button 
                  onClick={() => removeItem(item.id)}
                  className="p-2 text-gray-300 hover:text-red-500 transition-colors self-end"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-6">
        <div className="space-y-3">
          <div className="flex justify-between items-center text-sm text-gray-500">
            <span>Subtotal</span>
            <span className="font-bold text-gray-900">₹{total}</span>
          </div>
          <div className="flex justify-between items-center text-sm text-gray-500">
            <span>Delivery Fee</span>
            <span className="text-primary font-bold">FREE</span>
          </div>
          <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
            <span className="text-xl font-bold text-gray-900">Total</span>
            <span className="text-3xl font-bold text-primary">₹{total}</span>
          </div>
        </div>
        
        <button 
          onClick={() => navigate('/checkout')}
          className="w-full bg-primary text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 active:scale-[0.98]"
        >
          Checkout Now
          <ArrowRight size={22} />
        </button>
        
        <p className="text-[10px] text-center text-gray-400 font-medium">
          By proceeding, you agree to our Terms of Service
        </p>
      </div>
    </div>
  );
}
