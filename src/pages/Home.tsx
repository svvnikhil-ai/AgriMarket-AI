import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, ChevronRight, Leaf, Apple, Wheat, Milk, Flame, TrendingUp, Award, Clock, Star } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { supabase } from '../lib/supabase';
import { Product } from '../types';
import { CATEGORIES } from '../constants';
import { motion } from 'motion/react';

const categoryIcons: Record<string, any> = {
  Leaf, Apple, Wheat, Milk, Flame
};

export function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*, farmer:profiles(*)')
          .order('created_at', { ascending: false })
          .limit(8);
        
        if (error) throw error;
        if (data && data.length > 0) {
          setProducts(data);
        } else {
          throw new Error('No data');
        }
      } catch (error) {
        // Mock data for design preview
        setProducts([
          {
            id: '1', name: 'Organic Red Tomatoes', price: 45, quantity: '1 kg',
            image_url: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=400',
            category: 'vegetables', description: 'Farm fresh organic tomatoes.',
            location: { lat: 17.385, lng: 78.486, address: 'Gachibowli, Hyderabad' },
            farmer_id: 'f1', created_at: '',
            farmer: { id: 'f1', name: 'Anil Kumar', role: 'farmer', phone: '9876543210', created_at: '' }
          },
          {
            id: '2', name: 'Fresh Alphonso Mangoes', price: 450, quantity: '1 dozen',
            image_url: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=400',
            category: 'fruits', description: 'Sweetest mangoes from Ratnagiri.',
            location: { lat: 17.385, lng: 78.486, address: 'Kondapur, Hyderabad' },
            farmer_id: 'f2', created_at: '',
            farmer: { id: 'f2', name: 'Sita Devi', role: 'farmer', phone: '9876543211', created_at: '' }
          },
          {
            id: '3', name: 'Premium Basmati Rice', price: 95, quantity: '1 kg',
            image_url: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400',
            category: 'grains', description: 'Long grain aromatic basmati rice.',
            location: { lat: 17.385, lng: 78.486, address: 'Miyapur, Hyderabad' },
            farmer_id: 'f3', created_at: '',
            farmer: { id: 'f3', name: 'Rajesh G', role: 'farmer', phone: '9876543212', created_at: '' }
          },
          {
            id: '4', name: 'Pure Buffalo Milk', price: 70, quantity: '1 litre',
            image_url: 'https://images.unsplash.com/photo-1550583724-125581f77833?auto=format&fit=crop&q=80&w=400',
            category: 'dairy', description: 'Fresh unadulterated buffalo milk.',
            location: { lat: 17.385, lng: 78.486, address: 'Lingampally, Hyderabad' },
            farmer_id: 'f4', created_at: '',
            farmer: { id: 'f4', name: 'Mohan Lal', role: 'farmer', phone: '9876543213', created_at: '' }
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="space-y-8 pb-10">
      {/* Header & Search */}
      <div className="sticky top-0 z-30 bg-background/80 backdrop-blur-md pt-2 pb-4 -mx-4 px-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-primary font-bold">
            <MapPin size={18} />
            <span className="text-sm">Gachibowli, Hyderabad</span>
            <ChevronRight size={14} />
          </div>
          <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-primary border border-gray-100">
            <Award size={20} />
          </div>
        </div>
        
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={20} />
          <input 
            type="text" 
            placeholder="Search fresh harvest..." 
            className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
          />
        </div>
      </div>

      {/* Hero Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-primary rounded-[2rem] p-8 text-white relative overflow-hidden shadow-xl shadow-primary/20"
      >
        <div className="relative z-10 max-w-[60%]">
          <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-wider mb-3">
            Seasonal Special
          </span>
          <h1 className="text-3xl font-bold leading-tight mb-2">Fresh Mangoes from Ratnagiri</h1>
          <p className="text-primary-foreground/80 text-xs mb-6">Direct from farm to your doorstep. Limited stock available!</p>
          <button className="bg-white text-primary px-6 py-3 rounded-xl font-bold text-sm shadow-lg active:scale-95 transition-transform">
            Shop Now
          </button>
        </div>
        <div className="absolute right-[-20px] bottom-[-20px] text-[10rem] opacity-10 rotate-12 select-none">🥭</div>
      </motion.div>

      {/* Categories */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Categories</h2>
          <Link to="/search" className="text-sm font-bold text-primary">View All</Link>
        </div>
        <div className="flex gap-5 overflow-x-auto pb-4 no-scrollbar -mx-4 px-4">
          {CATEGORIES.map((cat) => {
            const Icon = categoryIcons[cat.icon];
            return (
              <Link 
                key={cat.id} 
                to={`/search?category=${cat.id}`}
                className="flex flex-col items-center gap-3 min-w-[70px]"
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm border border-gray-100 hover:border-primary/30 hover:bg-primary/5 transition-all">
                  <Icon size={28} />
                </div>
                <span className="text-[11px] font-bold text-gray-600">{cat.name}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Nearby Deals */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-gray-900">Nearby Deals</h2>
            <span className="bg-orange-100 text-orange-700 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
              <Clock size={10} /> 2km away
            </span>
          </div>
          <Link to="/search" className="text-sm font-bold text-primary">See All</Link>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {loading ? (
            [1, 2, 3, 4].map(i => (
              <div key={i} className="aspect-[4/5] bg-white animate-pulse rounded-2xl border border-gray-100" />
            ))
          ) : (
            products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          )}
        </div>
      </section>

      {/* Featured Farmers */}
      <section className="bg-white -mx-4 px-4 py-8 border-y border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Top Rated Farmers</h2>
          <button className="text-sm font-bold text-primary">View All</button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="min-w-[140px] bg-gray-50 rounded-2xl p-4 text-center border border-gray-100">
              <div className="w-16 h-16 rounded-full bg-primary/10 mx-auto mb-3 flex items-center justify-center text-primary font-bold text-xl border-2 border-white shadow-sm">
                {['R', 'S', 'M', 'A'][i-1]}
              </div>
              <h3 className="font-bold text-sm text-gray-900 truncate">{['Ramesh K.', 'Sita Devi', 'Mohan Lal', 'Anil G.'][i-1]}</h3>
              <div className="flex items-center justify-center gap-1 text-[10px] text-amber-600 font-bold mt-1">
                <Star size={10} fill="currentColor" />
                <span>4.9 (200+)</span>
              </div>
              <button className="mt-3 w-full py-1.5 bg-white border border-primary/20 text-primary rounded-lg text-[10px] font-bold hover:bg-primary hover:text-white transition-colors">
                View Farm
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Trending Section */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp size={20} className="text-orange-500" />
          <h2 className="text-xl font-bold text-gray-900">Trending Now</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {products.slice(0, 2).map(product => (
            <Link key={product.id} to={`/product/${product.id}`} className="flex gap-4 bg-white p-3 rounded-2xl border border-gray-100 shadow-sm">
              <img src={product.image_url} className="w-24 h-24 rounded-xl object-cover" alt={product.name} referrerPolicy="no-referrer" />
              <div className="flex-1 py-1">
                <h3 className="font-bold text-gray-900">{product.name}</h3>
                <p className="text-xs text-gray-500 mb-2">{product.quantity}</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-primary">₹{product.price}</span>
                  <button className="bg-primary/10 text-primary p-2 rounded-lg">
                    <PlusCircle size={18} />
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function PlusCircle({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="16" />
      <line x1="8" y1="12" x2="16" y2="12" />
    </svg>
  );
}
