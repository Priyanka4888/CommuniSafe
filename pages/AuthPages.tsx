
import React, { useState } from 'react';
import { useData } from '../context/DataContext';

interface AuthProps {
  type: 'login' | 'signup';
  onSwitch: (type: 'login' | 'signup') => void;
}

export const AuthPage: React.FC<AuthProps> = ({ type, onSwitch }) => {
  const { login, signup } = useData();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg('');

    // Simulate API call
    setTimeout(() => {
      if (type === 'login') {
        login(formData.email);
      } else {
        signup(formData.name, formData.email);
        setSuccessMsg('Account created successfully! Please log in with your credentials.');
        // Clear form for next step
        setFormData({ ...formData, password: '' });
        // Switch to login view
        onSwitch('login');
      }
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row overflow-hidden">
      {/* Visual Side */}
      <div className="hidden md:flex md:w-1/2 bg-blue-600 p-12 flex-col justify-between text-white">
        <div>
          <h1 className="text-4xl font-black tracking-tight mb-4">CommuniSafe</h1>
          <p className="text-blue-100 text-lg max-w-md">Empowering neighborhoods with technology to stay safe, connected, and informed.</p>
        </div>
        <div className="space-y-8">
          <div className="flex gap-4 items-start">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-2xl shrink-0"><i className="fa-solid fa-shield-heart"></i></div>
            <div>
              <p className="font-bold text-xl">Real-time Safety</p>
              <p className="text-blue-100 text-sm">Instant alerts about what matters most in your immediate vicinity.</p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-2xl shrink-0"><i className="fa-solid fa-users"></i></div>
            <div>
              <p className="font-bold text-xl">Community Strong</p>
              <p className="text-blue-100 text-sm">Join thousands of neighbors helping each other every day.</p>
            </div>
          </div>
        </div>
        <p className="text-blue-200 text-xs font-bold uppercase tracking-widest">© 2024 CommuniSafe Digital Systems</p>
      </div>

      {/* Form Side */}
      <div className="flex-1 flex items-center justify-center p-8 md:p-16 bg-gray-50">
        <div className="w-full max-w-md space-y-8 animate-fadeIn">
          <div className="md:hidden text-center mb-8">
            <h1 className="text-3xl font-black text-blue-600">CommuniSafe</h1>
          </div>
          
          <div>
            <h2 className="text-4xl font-black text-gray-900 mb-2">{type === 'login' ? 'Welcome Back' : 'Join Your Community'}</h2>
            <p className="text-gray-600 font-medium">{type === 'login' ? 'Enter your details to access the neighborhood hub.' : 'Create your account and start contributing today.'}</p>
          </div>

          {successMsg && (
            <div className="bg-green-100 border-2 border-green-200 text-green-800 px-4 py-3 rounded-2xl font-bold text-sm animate-slideUp">
              <i className="fa-solid fa-circle-check mr-2"></i>
              {successMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {type === 'signup' && (
              <div className="space-y-2">
                <label className="text-sm font-black text-gray-900 uppercase tracking-wide">Full Name</label>
                <div className="relative">
                  <i className="fa-solid fa-user absolute left-4 top-4 text-gray-700"></i>
                  <input 
                    required
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-300 bg-white text-gray-900 font-bold placeholder:text-gray-500 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
              </div>
            )}
            
            <div className="space-y-2">
              <label className="text-sm font-black text-gray-900 uppercase tracking-wide">Email Address</label>
              <div className="relative">
                <i className="fa-solid fa-envelope absolute left-4 top-4 text-gray-700"></i>
                <input 
                  required
                  type="email"
                  placeholder="name@example.com"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-300 bg-white text-gray-900 font-bold placeholder:text-gray-500 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-black text-gray-900 uppercase tracking-wide">Password</label>
              <div className="relative">
                <i className="fa-solid fa-lock absolute left-4 top-4 text-gray-700"></i>
                <input 
                  required
                  type="password"
                  placeholder="Enter your password"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-300 bg-white text-gray-900 font-bold placeholder:text-gray-500 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                  value={formData.password}
                  onChange={e => setFormData({...formData, password: e.target.value})}
                />
              </div>
            </div>

            {type === 'login' && (
              <div className="flex justify-end">
                <button type="button" className="text-sm font-bold text-blue-600 hover:text-blue-800 hover:underline transition-colors">Forgot Password?</button>
              </div>
            )}

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-2xl transition-all shadow-xl shadow-blue-200 flex items-center justify-center space-x-2 disabled:bg-blue-300"
            >
              {loading ? (
                <i className="fa-solid fa-circle-notch animate-spin text-xl"></i>
              ) : (
                <span>{type === 'login' ? 'LOG IN NOW' : 'CREATE MY ACCOUNT'}</span>
              )}
            </button>
          </form>

          <div className="text-center text-sm font-medium text-gray-600 pt-4 border-t border-gray-200">
            {type === 'login' ? (
              <p>Don't have an account? <button onClick={() => { setSuccessMsg(''); onSwitch('signup'); }} className="text-blue-600 font-black hover:text-blue-800 hover:underline px-2 transition-colors">Sign Up for Free</button></p>
            ) : (
              <p>Already have an account? <button onClick={() => { setSuccessMsg(''); onSwitch('login'); }} className="text-blue-600 font-black hover:text-blue-800 hover:underline px-2 transition-colors">Log In Here</button></p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
