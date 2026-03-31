import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Auth } from './pages/Auth';
import { ProductDetail } from './pages/ProductDetail';
import { FarmerDashboard } from './pages/FarmerDashboard';
import { Cart } from './pages/Cart';
import { Search } from './pages/Search';
import { Profile } from './pages/Profile';
import { Checkout } from './pages/Checkout';
import { ChatAssistant } from './components/ChatAssistant';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';

function PrivateRoute({ children, role }: { children: React.ReactNode, role?: string }) {
  const { user, loading } = useAuth();
  
  if (loading) return <div className="p-10 text-center">Loading...</div>;
  if (!user) return <Navigate to="/auth" />;
  if (role && user.role !== role) return <Navigate to="/" />;
  
  return <>{children}</>;
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/search" element={<Search />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/checkout" element={<Checkout />} />
              
              {/* Protected Routes */}
              <Route path="/farmer/dashboard" element={
                <PrivateRoute role="farmer">
                  <FarmerDashboard />
                </PrivateRoute>
              } />
              
              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" />} />
            </Route>
          </Routes>
          <ChatAssistant />
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}
