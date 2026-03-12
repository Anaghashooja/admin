import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = ()=> {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

 const handleLogin = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();// stop the form from submitting the default way
    setLoading(true);  //shows authenticating state
    setError('');

    try {
      console.log("Attempting login..."); 
      const response = await axios.post('http://localhost:5000/api/auth/admin/login', {
        email,
        password,
      });//Sends POST request to backend

      console.log("Login Success! Token:", response.data.token); // Debug
      
      localStorage.setItem('adminToken', response.data.token);
      
      console.log("Navigating to dashboard..."); // Debug
      navigate('/admin-dashboard'); 
      
    } catch (err: any) { 
      console.error("Login Error:", err); // Debug
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);  //Stops loading spinner / enables button
    }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 font-sans">
      <div className="max-w-md w-full bg-white p-10 rounded-2xl shadow-xl border border-gray-100">
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-blue-600 tracking-tight">
            relax<span className="text-gray-800">plzz</span>
          </h1>
          <p className="text-gray-500 mt-2 font-medium">Admin Portal</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-sm border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Email Address
            </label>
            <input
              type="email"
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="admin@relaxmart.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Password
            </label>
            <input
              type="password"
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all disabled:bg-blue-300"
          >
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>

        <p className="mt-8 text-center text-gray-400 text-xs">© 2026 Relax Mart Management</p>
      </div>
    </div>
  );
};

export default Login;