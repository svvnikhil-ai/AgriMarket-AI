import React from 'react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { MapPin, CreditCard, ChevronRight, ShieldCheck, Truck, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Checkout() {
  const { items, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = React.useState(1);

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 mb-4">Your cart is empty</p>
        <button onClick={() => navigate('/')} className="text-primary font-bold">Go Shopping</button>
      </div>
    );
  }

  const handlePlaceOrder = () => {
    alert('Order placed successfully! Redirecting to home...');
    clearCart();
    navigate('/');
  };

  return (
    <div className="max-w-2xl mx-auto pb-10">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate(-1)} className="p-2 bg-white rounded-xl border border-gray-100 shadow-sm">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Checkout</h1>
      </div>

      {/* Progress Bar */}
      <div className="flex items-center gap-2 mb-8">
        {[1, 2, 3].map(i => (
          <div key={i} className="flex-1 flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= i ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'}`}>
              {i}
            </div>
            {i < 3 && <div className={`flex-1 h-1 rounded-full ${step > i ? 'bg-primary' : 'bg-gray-200'}`} />}
          </div>
        ))}
      </div>

      <div className="space-y-6">
        {/* Delivery Address */}
        <section className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-900 flex items-center gap-2">
              <MapPin size={18} className="text-primary" />
              Delivery Address
            </h2>
            <button className="text-xs font-bold text-primary">Change</button>
          </div>
          <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
            <p className="font-bold text-gray-900">{user?.name || 'Guest User'}</p>
            <p className="text-sm text-gray-600 mt-1">{user?.location?.address || '123 Farm Lane, Gachibowli, Hyderabad, 500032'}</p>
            <p className="text-sm text-gray-600 mt-1">{user?.phone || '+91 98765 43210'}</p>
          </div>
        </section>

        {/* Order Summary */}
        <section className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Truck size={18} className="text-primary" />
            Order Summary
          </h2>
          <div className="space-y-4">
            {items.map(item => (
              <div key={item.id} className="flex items-center gap-4">
                <img src={item.image_url} className="w-12 h-12 rounded-lg object-cover" alt="" referrerPolicy="no-referrer" />
                <div className="flex-1">
                  <p className="text-sm font-bold text-gray-900">{item.name}</p>
                  <p className="text-xs text-gray-500">{item.cartQuantity} x {item.quantity}</p>
                </div>
                <p className="text-sm font-bold text-gray-900">₹{item.price * item.cartQuantity}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-gray-100 space-y-3">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Subtotal</span>
              <span>₹{total}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Delivery Fee</span>
              <span className="text-primary font-bold">FREE</span>
            </div>
            <div className="flex justify-between text-lg font-bold text-gray-900 pt-2">
              <span>Total Amount</span>
              <span className="text-primary">₹{total}</span>
            </div>
          </div>
        </section>

        {/* Payment Method */}
        <section className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <CreditCard size={18} className="text-primary" />
            Payment Method
          </h2>
          <div className="space-y-3">
            <label className="flex items-center justify-between p-4 bg-primary/5 border border-primary/20 rounded-2xl cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-primary shadow-sm">
                  <span className="font-bold">UPI</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">UPI / PhonePe / GPay</p>
                  <p className="text-[10px] text-gray-500">Pay using any UPI app</p>
                </div>
              </div>
              <input type="radio" name="payment" defaultChecked className="w-5 h-5 accent-primary" />
            </label>
            
            <label className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-2xl cursor-pointer hover:bg-gray-50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400">
                  <Truck size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Cash on Delivery</p>
                  <p className="text-[10px] text-gray-500">Pay when you receive</p>
                </div>
              </div>
              <input type="radio" name="payment" className="w-5 h-5 accent-primary" />
            </label>
          </div>
        </section>

        <div className="pt-4">
          <div className="flex items-center gap-2 text-[10px] text-gray-500 mb-4 justify-center">
            <ShieldCheck size={14} className="text-primary" />
            Your payment is secure and encrypted
          </div>
          <button 
            onClick={handlePlaceOrder}
            className="w-full bg-primary text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-primary/20 active:scale-[0.98] transition-transform"
          >
            Place Order • ₹{total}
          </button>
        </div>
      </div>
    </div>
  );
}
