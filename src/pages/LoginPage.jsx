import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    if (login(email, password)) {
      navigate('/products');
    } else {
      alert('Invalid credentials');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 px-4">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md animate-fade-in">
        <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-6">Welcome Back 👋</h2>
        
        {/* Email input */}
        <div className="relative mb-4">
          <input
            type="email"
            id="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="peer w-full border-b-2 border-gray-300 focus:border-blue-600 focus:outline-none py-5 placeholder-transparent"
            placeholder="Email"
            required
          />
          <label htmlFor="email" className="absolute left-0 top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-0 peer-focus:text-sm peer-focus:text-blue-600">
            Email
          </label>
        </div>

        {/* Password input */}
        <div className="relative mb-5">
          <input
            type="password"
            id="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="peer w-full border-b-2 border-gray-300 focus:border-blue-600 focus:outline-none py-6 placeholder-transparent"
            placeholder="Password"
            required
          />
          <label htmlFor="password" className="absolute left-0 top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-0 peer-focus:text-sm peer-focus:text-blue-600">
            Password
          </label>
        </div>

        <button
          onClick={handleLogin}
          className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-purple-600 hover:to-blue-600 text-white font-semibold py-2 rounded-lg transition duration-300"
        >
          Sign In
        </button>

      
      </div>
    </div>
  );
}

export default LoginPage;
