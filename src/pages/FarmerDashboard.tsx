import React, { useState, useEffect } from 'react';
import { Plus, TrendingUp, Package, DollarSign, Sparkles, Image as ImageIcon, MapPin, ChevronRight, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Product } from '../types';
import { CATEGORIES } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockSalesData = [
  { name: 'Mon', sales: 1200 },
  { name: 'Tue', sales: 1900 },
  { name: 'Wed', sales: 1500 },
  { name: 'Thu', sales: 2100 },
  { name: 'Fri', sales: 2400 },
  { name: 'Sat', sales: 3200 },
  { name: 'Sun', sales: 2800 },
];

export function FarmerDashboard() {
  const { user } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0].id);
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  useEffect(() => {
    if (user) fetchFarmerProducts();
  }, [user]);

  const fetchFarmerProducts = async () => {
    const { data } = await supabase
      .from('products')
      .select('*')
      .eq('farmer_id', user?.id)
      .order('created_at', { ascending: false });
    
    if (data && data.length > 0) {
      setProducts(data);
    } else {
      // Mock products for design
      setProducts([
        {
          id: '1', name: 'Organic Tomatoes', price: 40, quantity: '1 kg',
          image_url: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=200',
          category: 'vegetables', description: 'Fresh tomatoes.',
          location: { lat: 0, lng: 0, address: 'Farm' }, farmer_id: '1', created_at: ''
        },
        {
          id: '2', name: 'Green Chillies', price: 60, quantity: '500g',
          image_url: 'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&q=80&w=200',
          category: 'vegetables', description: 'Spicy chillies.',
          location: { lat: 0, lng: 0, address: 'Farm' }, farmer_id: '1', created_at: ''
        }
      ]);
    }
  };

  const handleGenerateDescription = async () => {
    if (!name) return;
    setAiLoading(true);
    try {
      const res = await fetch('/api/ai/generate-description', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cropName: name, location: user?.location?.address || 'local area' })
      });
      const data = await res.json();
      setDescription(data.description);
    } catch (err) {
      console.error(err);
    } finally {
      setAiLoading(false);
    }
  };

  const handleSuggestPrice = async () => {
    if (!name || !quantity) return;
    setAiLoading(true);
    try {
      const res = await fetch('/api/ai/suggest-price', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cropName: name, location: user?.location?.address || 'local area', quantity })
      });
      const data = await res.json();
      setPrice(data.price.toString());
      alert(`AI Suggestion: ₹${data.price}\nReason: ${data.reasoning}`);
    } catch (err) {
      console.error(err);
    } finally {
      setAiLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await supabase.from('products').insert({
        farmer_id: user?.id,
        name,
        price: parseFloat(price),
        quantity,
        category,
        description,
        image_url: imageUrl || 'https://picsum.photos/seed/agri/400/400',
        location: user?.location || { lat: 0, lng: 0, address: 'Farm Location' }
      });
      if (error) throw error;
      setShowAddForm(false);
      fetchFarmerProducts();
      setName(''); setPrice(''); setQuantity(''); setDescription(''); setImageUrl('');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Hello, {user?.name?.split(' ')[0] || 'Farmer'}!</h1>
          <p className="text-sm text-gray-500">Here's how your farm is doing today.</p>
        </div>
        <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary border border-primary/10">
          <TrendingUp size={24} />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-[2rem] shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-primary">
              <DollarSign size={20} />
            </div>
            <span className="text-[10px] font-bold text-green-600 flex items-center gap-0.5">
              <ArrowUpRight size={12} /> +12%
            </span>
          </div>
          <p className="text-xs text-gray-500 font-medium">Total Earnings</p>
          <p className="text-2xl font-bold text-gray-900">₹12,450</p>
        </div>
        <div className="bg-white p-5 rounded-[2rem] shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
              <Package size={20} />
            </div>
            <span className="text-[10px] font-bold text-blue-600 flex items-center gap-0.5">
              <ArrowUpRight size={12} /> +5
            </span>
          </div>
          <p className="text-xs text-gray-500 font-medium">Active Orders</p>
          <p className="text-2xl font-bold text-gray-900">08</p>
        </div>
      </div>

      {/* Sales Chart */}
      <section className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-bold text-gray-900">Sales Overview</h2>
          <select className="text-xs font-bold text-primary bg-primary/5 px-2 py-1 rounded-lg outline-none">
            <option>This Week</option>
            <option>Last Week</option>
          </select>
        </div>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mockSalesData}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2E7D32" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#2E7D32" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#999'}} dy={10} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                itemStyle={{ fontSize: '12px', fontWeight: 'bold', color: '#2E7D32' }}
              />
              <Area type="monotone" dataKey="sales" stroke="#2E7D32" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={() => setShowAddForm(true)}
          className="bg-primary text-white p-6 rounded-[2rem] font-bold flex flex-col items-center gap-3 shadow-xl shadow-primary/20 active:scale-95 transition-transform"
        >
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
            <Plus size={24} />
          </div>
          <span>Add Product</span>
        </button>
        <button className="bg-white text-gray-900 p-6 rounded-[2rem] font-bold flex flex-col items-center gap-3 border border-gray-100 shadow-sm active:scale-95 transition-transform">
          <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400">
            <Package size={24} />
          </div>
          <span>Manage Orders</span>
        </button>
      </div>

      {/* Recent Products */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Your Harvest</h2>
          <button className="text-sm font-bold text-primary">See All</button>
        </div>
        <div className="space-y-4">
          {products.map(p => (
            <div key={p.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 group">
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-100">
                <img src={p.image_url} alt={p.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-gray-900 truncate">{p.name}</h3>
                <p className="text-xs text-gray-500">{p.quantity} • ₹{p.price}</p>
              </div>
              <button className="p-2 text-gray-400 hover:text-primary transition-colors">
                <ChevronRight size={20} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Add Product Modal */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-end md:items-center justify-center p-4"
          >
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-white w-full max-w-lg rounded-t-[2.5rem] md:rounded-[2.5rem] p-8 max-h-[90vh] overflow-y-auto no-scrollbar"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold text-gray-900">New Listing</h3>
                <button onClick={() => setShowAddForm(false)} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-600">✕</button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Product Name</label>
                  <input 
                    type="text" required placeholder="e.g. Fresh Organic Tomatoes"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    value={name} onChange={e => setName(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Price (₹)</label>
                    <div className="relative">
                      <input 
                        type="number" required placeholder="0.00"
                        className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                        value={price} onChange={e => setPrice(e.target.value)}
                      />
                      <button 
                        type="button" onClick={handleSuggestPrice}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-primary p-2 bg-primary/10 rounded-xl hover:bg-primary/20 transition-colors"
                      >
                        <Sparkles size={18} />
                      </button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Quantity</label>
                    <input 
                      type="text" required placeholder="e.g. 1 kg"
                      className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      value={quantity} onChange={e => setQuantity(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Category</label>
                  <div className="grid grid-cols-3 gap-2">
                    {CATEGORIES.map(c => (
                      <button
                        key={c.id} type="button"
                        onClick={() => setCategory(c.id)}
                        className={`py-3 rounded-xl text-xs font-bold border transition-all ${category === c.id ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20' : 'bg-white border-gray-100 text-gray-500'}`}
                      >
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between ml-1">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Description</label>
                    <button 
                      type="button" onClick={handleGenerateDescription}
                      className="text-[10px] font-bold text-primary flex items-center gap-1 bg-primary/5 px-2 py-1 rounded-lg"
                    >
                      <Sparkles size={12} /> AI Write
                    </button>
                  </div>
                  <textarea 
                    rows={4} placeholder="Describe your harvest quality..."
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                    value={description} onChange={e => setDescription(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Image URL</label>
                  <div className="relative">
                    <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input 
                      type="url" placeholder="Paste image link here"
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      value={imageUrl} onChange={e => setImageUrl(e.target.value)}
                    />
                  </div>
                </div>

                <button 
                  type="submit" disabled={loading || aiLoading}
                  className="w-full bg-primary text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-primary/20 active:scale-[0.98] transition-transform disabled:opacity-50"
                >
                  {loading ? 'Publishing...' : 'List Product Now'}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
