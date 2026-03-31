import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link to={`/product/${product.id}`} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow border border-gray-100 block">
      <div className="aspect-square relative overflow-hidden bg-gray-100">
        <img 
          src={product.image_url || 'https://picsum.photos/seed/agri/400/400'} 
          alt={product.name}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-bold text-green-700">
          ₹{product.price}
        </div>
      </div>
      
      <div className="p-3">
        <h3 className="font-semibold text-gray-900 truncate">{product.name}</h3>
        <p className="text-xs text-gray-500 mb-2">{product.quantity}</p>
        
        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center gap-1 text-xs text-gray-600">
            <MapPin size={12} className="text-green-600" />
            <span className="truncate max-w-[100px]">{product.location.address}</span>
          </div>
          <div className="flex items-center gap-1 text-xs font-medium text-amber-600">
            <Star size={12} fill="currentColor" />
            <span>4.5</span>
          </div>
        </div>
        
        <div className="mt-2 pt-2 border-t border-gray-50 flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-[10px] font-bold text-green-700">
            {product.farmer?.name?.charAt(0) || 'F'}
          </div>
          <span className="text-[10px] text-gray-500 font-medium truncate">{product.farmer?.name || 'Local Farmer'}</span>
        </div>
      </div>
    </Link>
  );
}
