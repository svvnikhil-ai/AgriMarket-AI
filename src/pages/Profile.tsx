import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { User, Phone, MapPin, Settings, LogOut, Package, Star, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Profile() {
  const { user, signOut } = useAuth();

  if (!user) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Please sign in to view your profile</h2>
        <Link to="/auth" className="bg-green-700 text-white px-8 py-3 rounded-xl font-bold">Sign In</Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Header */}
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center">
        <div className="w-24 h-24 bg-green-100 rounded-3xl flex items-center justify-center text-green-700 mx-auto mb-4 text-3xl font-bold">
          {user.name.charAt(0)}
        </div>
        <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
        <p className="text-gray-500 font-medium capitalize">{user.role}</p>
        
        <div className="flex items-center justify-center gap-4 mt-6">
          <div className="text-center px-4 border-r border-gray-100">
            <p className="text-lg font-bold text-gray-900">12</p>
            <p className="text-xs text-gray-500 uppercase tracking-wider">Orders</p>
          </div>
          <div className="text-center px-4">
            <p className="text-lg font-bold text-gray-900">4.9</p>
            <p className="text-xs text-gray-500 uppercase tracking-wider">Rating</p>
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="divide-y divide-gray-50">
          <button className="w-full p-5 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                <User size={20} />
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-900">Personal Info</p>
                <p className="text-xs text-gray-500">{user.phone}</p>
              </div>
            </div>
            <ChevronRight size={20} className="text-gray-300" />
          </button>

          <button className="w-full p-5 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600">
                <MapPin size={20} />
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-900">Saved Addresses</p>
                <p className="text-xs text-gray-500">{user.location?.address || 'No address saved'}</p>
              </div>
            </div>
            <ChevronRight size={20} className="text-gray-300" />
          </button>

          <Link to="/orders" className="w-full p-5 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600">
                <Package size={20} />
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-900">Order History</p>
                <p className="text-xs text-gray-500">Track and view past orders</p>
              </div>
            </div>
            <ChevronRight size={20} className="text-gray-300" />
          </Link>

          <button className="w-full p-5 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-pink-50 rounded-xl flex items-center justify-center text-pink-600">
                <Star size={20} />
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-900">My Reviews</p>
                <p className="text-xs text-gray-500">View reviews you've written</p>
              </div>
            </div>
            <ChevronRight size={20} className="text-gray-300" />
          </button>

          <button className="w-full p-5 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-600">
                <Settings size={20} />
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-900">Settings</p>
                <p className="text-xs text-gray-500">App preferences and language</p>
              </div>
            </div>
            <ChevronRight size={20} className="text-gray-300" />
          </button>
        </div>
      </div>

      <button 
        onClick={signOut}
        className="w-full bg-red-50 text-red-600 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-red-100 transition-colors"
      >
        <LogOut size={20} />
        Logout
      </button>
    </div>
  );
}
