import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search as SearchIcon, Filter, SlidersHorizontal, MapPin } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { supabase } from '../lib/supabase';
import { Product } from '../types';
import { CATEGORIES } from '../constants';

export function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');

  useEffect(() => {
    fetchProducts();
  }, [searchParams]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      let q = supabase.from('products').select('*, farmer:profiles(*)');
      
      const categoryParam = searchParams.get('category');
      const queryParam = searchParams.get('q');

      if (categoryParam) q = q.eq('category', categoryParam);
      if (queryParam) q = q.ilike('name', `%${queryParam}%`);

      const { data, error } = await q.order('created_at', { ascending: false });
      if (error) throw error;
      setProducts(data || []);
    } catch (error) {
      console.error(error);
      // Mock data for demo
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params: any = {};
    if (query) params.q = query;
    if (category) params.category = category;
    setSearchParams(params);
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSearch} className="flex gap-2">
        <div className="relative flex-1">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="Search products..." 
            className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </div>
        <button type="submit" className="bg-green-700 text-white px-6 rounded-xl font-bold">
          Search
        </button>
      </form>

      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        <button 
          onClick={() => {
            setCategory('');
            setSearchParams(query ? { q: query } : {});
          }}
          className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap border ${!category ? 'bg-green-700 border-green-700 text-white' : 'bg-white border-gray-200 text-gray-600'}`}
        >
          All
        </button>
        {CATEGORIES.map(cat => (
          <button 
            key={cat.id}
            onClick={() => {
              setCategory(cat.id);
              setSearchParams(query ? { q: query, category: cat.id } : { category: cat.id });
            }}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap border ${category === cat.id ? 'bg-green-700 border-green-700 text-white' : 'bg-white border-gray-200 text-gray-600'}`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between text-sm text-gray-500">
        <p>{products.length} products found</p>
        <button className="flex items-center gap-1 font-medium text-green-700">
          <SlidersHorizontal size={16} />
          Filter
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="aspect-[4/5] bg-gray-200 animate-pulse rounded-xl" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mx-auto mb-4">
            <SearchIcon size={32} />
          </div>
          <p className="text-gray-500 font-medium">No products found matching your search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
