import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, MapPin, Phone, ShoppingCart, ArrowLeft, ShieldCheck, MessageSquare, Heart, Share2, CheckCircle2, Sparkles } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Product } from '../types';
import { useCart } from '../contexts/CartContext';
import { motion } from 'motion/react';

export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*, farmer:profiles(*)')
          .eq('id', id)
          .single();
        
        if (error) throw error;
        setProduct(data);
      } catch (error) {
        // Mock data for design
        setProduct({
          id: id || '1',
          name: 'Organic Red Tomatoes',
          price: 45,
          quantity: '1 kg',
          image_url: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=800',
          category: 'vegetables',
          description: 'These organic tomatoes are grown without any synthetic pesticides or fertilizers. They are rich in flavor and perfect for salads, sauces, and everyday cooking. Picked fresh from the farm and delivered directly to you. Our farm uses sustainable practices to ensure the best quality for your family.',
          location: { lat: 17.3850, lng: 78.4867, address: 'Gachibowli, Hyderabad' },
          farmer_id: 'f1',
          created_at: new Date().toISOString(),
          farmer: { id: 'f1', name: 'Anil Kumar', role: 'farmer', phone: '9876543210', created_at: '' }
        });
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <div className="p-10 text-center text-gray-500 animate-pulse">Loading product details...</div>;
  if (!product) return <div className="p-10 text-center text-gray-500">Product not found</div>;

  return (
    <div className="max-w-5xl mx-auto pb-24 md:pb-10">
      {/* Top Navigation */}
      <div className="flex items-center justify-between mb-6">
        <button onClick={() => navigate(-1)} className="p-2 bg-white rounded-xl border border-gray-100 shadow-sm hover:text-primary transition-colors">
          <ArrowLeft size={20} />
        </button>
        <div className="flex gap-2">
          <button onClick={() => setIsLiked(!isLiked)} className={`p-2 rounded-xl border border-gray-100 shadow-sm transition-colors ${isLiked ? 'bg-red-50 text-red-500 border-red-100' : 'bg-white text-gray-400'}`}>
            <Heart size={20} fill={isLiked ? 'currentColor' : 'none'} />
          </button>
          <button className="p-2 bg-white rounded-xl border border-gray-100 shadow-sm text-gray-400">
            <Share2 size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Image Gallery */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-4"
        >
          <div className="aspect-square rounded-[2.5rem] overflow-hidden bg-gray-100 shadow-lg border border-gray-100 relative">
            <img 
              src={product.image_url} 
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl text-sm font-bold text-primary shadow-sm flex items-center gap-2">
              <CheckCircle2 size={16} />
              Farm Fresh
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="aspect-square rounded-2xl overflow-hidden bg-gray-100 border border-gray-100 opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
                <img src={`https://picsum.photos/seed/agri${i}/200/200`} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Info Section */}
        <div className="space-y-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-primary text-[10px] font-bold uppercase tracking-[0.2em]">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              In Stock & Ready to Ship
            </div>
            <h1 className="text-4xl font-bold text-gray-900 leading-tight">{product.name}</h1>
            <div className="flex items-center gap-4">
              <p className="text-gray-500 font-medium">{product.quantity}</p>
              <div className="w-1 h-1 bg-gray-300 rounded-full" />
              <div className="flex items-center gap-1 text-amber-600 font-bold text-sm">
                <Star size={16} fill="currentColor" />
                <span>4.8 (120 reviews)</span>
              </div>
            </div>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-primary">₹{product.price}</span>
            <span className="text-gray-400 line-through text-sm">₹{Math.round(product.price * 1.2)}</span>
            <div className="flex flex-col gap-1 ml-2">
              <span className="bg-orange-100 text-orange-700 text-[10px] font-bold px-2 py-1 rounded-lg w-fit">20% OFF</span>
              <span className="bg-blue-50 text-blue-700 text-[8px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit">
                <Sparkles size={10} /> ✨ AI Suggested Price
              </span>
            </div>
          </div>

          {/* Farmer Card */}
          <div className="p-6 bg-white rounded-[2rem] border border-gray-100 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-bold text-xl border border-primary/10">
                  {product.farmer?.name?.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-gray-900">{product.farmer?.name}</p>
                  <p className="text-xs text-gray-500">Verified Farmer • 4.9 Rating</p>
                </div>
              </div>
              <button className="p-3 bg-gray-50 rounded-xl text-primary hover:bg-primary/5 transition-colors">
                <MessageSquare size={20} />
              </button>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 p-3 rounded-xl">
              <MapPin size={18} className="text-primary" />
              <span className="truncate">{product.location.address}</span>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900">About this product</h3>
            <p className="text-gray-600 leading-relaxed text-sm">{product.description}</p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-primary shadow-sm">
                🌱
              </div>
              <span className="text-[10px] font-bold text-gray-600 uppercase">100% Organic</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-primary shadow-sm">
                🚜
              </div>
              <span className="text-[10px] font-bold text-gray-600 uppercase">Direct From Farm</span>
            </div>
          </div>

          {/* CTAs */}
          <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-xl border-t border-gray-100 md:static md:p-0 md:bg-transparent md:border-t-0 z-40">
            <div className="max-w-5xl mx-auto flex gap-4">
              <button 
                onClick={() => {
                  addItem(product);
                  alert('Added to cart!');
                }}
                className="flex-1 bg-white border-2 border-primary text-primary py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-primary/5 transition-all active:scale-[0.98]"
              >
                <ShoppingCart size={20} />
                Add to Cart
              </button>
              <button 
                onClick={() => {
                  addItem(product);
                  navigate('/checkout');
                }}
                className="flex-1 bg-primary text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-xl shadow-primary/30 hover:bg-primary-dark transition-all active:scale-[0.98]"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
