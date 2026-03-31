import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { UserRole } from '../types';

export function Auth() {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [role, setRole] = useState<UserRole>('buyer');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { signIn, verifyOtp } = useAuth();
  const navigate = useNavigate();

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await signIn(phone);
      setStep('otp');
    } catch (err: any) {
      setError(err.message || 'Failed to send OTP');
      // For demo purposes, allow moving to OTP step if Supabase is not configured
      if (err.message?.includes('credentials missing')) {
        setStep('otp');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await verifyOtp(phone, otp, role, name);
      navigate('/');
    } catch (err: any) {
      setError(err.message || 'Invalid OTP');
      // For demo purposes, mock successful login if Supabase is not configured
      if (err.message?.includes('credentials missing')) {
        console.log('Demo login successful');
        navigate('/');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto pt-10">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
        <div className="text-center mb-8">
          <div className="flex justify-center gap-2 mb-4">
            {['English', 'Hindi', 'Telugu'].map(lang => (
              <button key={lang} className="text-[10px] font-bold text-gray-400 hover:text-primary transition-colors">
                {lang}
              </button>
            ))}
          </div>
          <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-green-700 mx-auto mb-4">
            <ShieldCheck size={32} />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome to AgriMarket</h1>
          <p className="text-gray-500 mt-2">Sign in to start trading</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm mb-6 border border-red-100">
            {error}
          </div>
        )}

        {step === 'phone' ? (
          <form onSubmit={handleSignIn} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="tel" 
                  required
                  placeholder="+91 98765 43210"
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-green-700 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-green-800 transition-colors disabled:opacity-50"
            >
              {loading ? 'Sending...' : 'Send OTP'}
              <ArrowRight size={20} />
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerify} className="space-y-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">I am a...</label>
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    type="button"
                    onClick={() => setRole('buyer')}
                    className={`py-3 rounded-xl font-medium border ${role === 'buyer' ? 'bg-green-50 border-green-500 text-green-700' : 'bg-white border-gray-200 text-gray-600'}`}
                  >
                    Buyer
                  </button>
                  <button 
                    type="button"
                    onClick={() => setRole('farmer')}
                    className={`py-3 rounded-xl font-medium border ${role === 'farmer' ? 'bg-green-50 border-green-500 text-green-700' : 'bg-white border-gray-200 text-gray-600'}`}
                  >
                    Farmer
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">OTP Code</label>
                <input 
                  type="text" 
                  required
                  placeholder="Enter 6-digit code"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-center tracking-[0.5em] font-bold text-xl"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-green-700 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-green-800 transition-colors disabled:opacity-50"
            >
              {loading ? 'Verifying...' : 'Complete Sign In'}
              <ArrowRight size={20} />
            </button>
            
            <button 
              type="button" 
              onClick={() => setStep('phone')}
              className="w-full text-sm text-gray-500 font-medium"
            >
              Change Phone Number
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
