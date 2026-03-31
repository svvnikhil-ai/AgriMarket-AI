import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Search, ShoppingCart, User, PlusCircle, LayoutDashboard, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { APP_NAME } from '../constants';

export function Navbar() {
  const { user, signOut } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 md:top-0 md:bottom-auto md:border-t-0 md:border-b">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="hidden md:flex items-center gap-2 text-green-700 font-bold text-xl">
          <span className="text-2xl">🌱</span> {APP_NAME}
        </Link>

        {/* Mobile Bottom Nav / Desktop Top Nav Links */}
        <div className="flex w-full justify-around md:w-auto md:gap-8">
          <Link to="/" className={`flex flex-col md:flex-row items-center gap-1 ${isActive('/') ? 'text-green-700' : 'text-gray-500 hover:text-green-600'}`}>
            <Home size={24} />
            <span className="text-[10px] md:text-sm font-medium">Home</span>
          </Link>
          
          <Link to="/search" className={`flex flex-col md:flex-row items-center gap-1 ${isActive('/search') ? 'text-green-700' : 'text-gray-500 hover:text-green-600'}`}>
            <Search size={24} />
            <span className="text-[10px] md:text-sm font-medium">Search</span>
          </Link>

          {user?.role === 'farmer' && (
            <Link to="/farmer/dashboard" className={`flex flex-col md:flex-row items-center gap-1 ${isActive('/farmer/dashboard') ? 'text-green-700' : 'text-gray-500 hover:text-green-600'}`}>
              <LayoutDashboard size={24} />
              <span className="text-[10px] md:text-sm font-medium">Dashboard</span>
            </Link>
          )}

          <Link to="/cart" className={`flex flex-col md:flex-row items-center gap-1 relative ${isActive('/cart') ? 'text-green-700' : 'text-gray-500 hover:text-green-600'}`}>
            <ShoppingCart size={24} />
            <span className="text-[10px] md:text-sm font-medium">Cart</span>
          </Link>

          <Link to="/profile" className={`flex flex-col md:flex-row items-center gap-1 ${isActive('/profile') ? 'text-green-700' : 'text-gray-500 hover:text-green-600'}`}>
            <User size={24} />
            <span className="text-[10px] md:text-sm font-medium">Profile</span>
          </Link>
        </div>

        {user && (
          <button onClick={signOut} className="hidden md:flex items-center gap-2 text-gray-500 hover:text-red-600 ml-4">
            <LogOut size={20} />
            <span className="text-sm font-medium">Logout</span>
          </button>
        )}
      </div>
    </nav>
  );
}
