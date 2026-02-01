import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';

const LoginPage = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('Please enter both username and password');
      return;
    }

    // Mock login - accept any credentials for demo
    if (username && password) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="w-full bg-[#3f4d7d] py-4 px-6 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <img 
              src="https://cdn-icons-png.flaticon.com/512/3595/3595455.png" 
              alt="AISSMS Logo" 
              className="h-12 w-12 bg-white p-1 rounded-full"
            />
            <div className="text-white">
              <div className="text-xs font-semibold">AISSMS</div>
              <div className="text-[10px] opacity-90">ALL INDIA SHRI SHIVAJI MEMORIAL SOCIETY</div>
              <div className="text-[10px] opacity-90">INFORMATION TECHNOLOGY CENTER (AITC)</div>
            </div>
          </div>
        </div>
        <div className="text-white text-right">
          <div className="text-2xl font-bold tracking-wide">College Administration System</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {/* CAS-ERP Logo/Graphic */}
          <div className="text-center mb-8">
            <div className="inline-block bg-white p-6 rounded-full shadow-lg mb-4">
              <div className="text-[#3f4d7d] font-bold text-3xl">CAS</div>
              <div className="text-[#3f4d7d] font-semibold text-sm">ERP</div>
            </div>
          </div>

          {/* Login Card */}
          <div className="bg-white rounded-xl shadow-2xl p-8 border border-gray-200">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-[#3f4d7d] mb-2">Login</h2>
              <p className="text-gray-600 text-sm">Please login to your Account</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded-md text-sm">
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="username" className="text-gray-700 font-medium">
                  User id
                </Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter your user id"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3f4d7d] focus:border-transparent transition-all"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-gray-700 font-medium">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3f4d7d] focus:border-transparent transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <div className="flex justify-end">
                <a 
                  href="#" 
                  className="text-sm text-[#3f4d7d] hover:text-[#2e3a5f] font-medium hover:underline transition-colors"
                >
                  Forgot Password?
                </a>
              </div>

              <Button
                type="submit"
                className="w-full bg-[#3f4d7d] hover:bg-[#2e3a5f] text-white py-3 rounded-lg font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Login
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-[#2d2d2d] text-white py-4 px-6">
        <div className="flex items-center justify-center gap-2 text-sm">
          <span>Copyright © 2021</span>
          <div className="flex items-center gap-2">
            <img 
              src="https://cdn-icons-png.flaticon.com/512/2920/2920277.png" 
              alt="Wordpro Logo" 
              className="h-5 w-5"
            />
            <span className="font-medium">Wordpro Computer Consultancy Services Pvt. Ltd.</span>
          </div>
        </div>
      </div>

      {/* Self Services Icon */}
      <div className="fixed bottom-6 right-6">
        <button className="bg-[#3f4d7d] hover:bg-[#2e3a5f] text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default LoginPage;
