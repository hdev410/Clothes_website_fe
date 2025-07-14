import React, { useState } from 'react';
import { useAuth } from '../auth/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.username === 'admin' && form.password === '123456') {
      login('dummy-token');
      navigate('/dashboard');
    } else {
      alert('❌ Sai tài khoản hoặc mật khẩu');
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          'url(https://images.unsplash.com/photo-1542744173-05336fcc7ad4?auto=format&fit=crop&w=1600&q=80)',
      }}
    >
      <div className="bg-white/20 backdrop-blur-md shadow-2xl rounded-xl p-8 max-w-md w-full mx-4">
        <h2 className="text-3xl font-extrabold text-white text-center mb-6 drop-shadow">
          🔐 Đăng nhập quản trị
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-white text-sm font-medium mb-1 drop-shadow">
              Tên đăng nhập
            </label>
            <input
              type="text"
              
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              className="w-full px-4 py-2 rounded-md bg-white/60 backdrop-blur placeholder-gray-600 text-gray-800 border-none focus:ring-2 focus:ring-indigo-400"
              required
            />
          </div>

          <div>
            <label className="block text-white text-sm font-medium mb-1 drop-shadow">
              Mật khẩu
            </label>
            <input
              type="password"
              
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full px-4 py-2 rounded-md bg-white/60 backdrop-blur placeholder-gray-600 text-gray-800 border-none focus:ring-2 focus:ring-indigo-400"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white font-semibold py-2 rounded-md hover:bg-indigo-700 transition duration-300 shadow-lg"
          >
            Đăng nhập
          </button>
        </form>
      </div>
    </div>
  );
}
