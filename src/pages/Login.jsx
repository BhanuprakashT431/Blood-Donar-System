// src/pages/Login.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiLock, FiUser, FiEye, FiEyeOff } from 'react-icons/fi';
import { GiHeartOrgan, GiDroplets } from 'react-icons/gi';
import { loginAdmin } from '../api/api';
import toast from 'react-hot-toast';

// Floating blood drops background
const drops = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 90}%`,
  delay: Math.random() * 4,
  size: 8 + Math.random() * 16,
  duration: 3 + Math.random() * 4,
}));

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await loginAdmin(form);
      localStorage.setItem('bloodbank_auth', 'admin');
      toast.success('Welcome back, Admin! 🩸');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center relative overflow-hidden">
      {/* Floating drops */}
      {drops.map((d) => (
        <motion.div
          key={d.id}
          className="absolute text-white/10"
          style={{ left: d.left, top: '-50px', fontSize: d.size }}
          animate={{ y: ['0vh', '110vh'], rotate: [0, 360] }}
          transition={{
            duration: d.duration,
            delay: d.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <GiDroplets />
        </motion.div>
      ))}

      {/* Glowing circles */}
      <div className="absolute w-96 h-96 bg-red-400/20 rounded-full blur-3xl -top-20 -left-20" />
      <div className="absolute w-96 h-96 bg-red-900/30 rounded-full blur-3xl -bottom-20 -right-20" />

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 150, damping: 20 }}
        className="relative z-10 w-full max-w-md mx-4"
      >
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden">
          {/* Top banner */}
          <div className="bg-gradient-to-r from-red-600 to-red-800 px-8 py-10 text-center">
            <motion.div
              className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-2xl shadow-xl mb-4 heartbeat"
            >
              <GiHeartOrgan className="text-red-600 text-4xl" />
            </motion.div>
            <h1 className="text-white text-2xl font-black">Blood Bank</h1>
            <p className="text-red-200 text-sm mt-1">Management System — Admin Portal</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="px-8 py-8 space-y-5">
            <div>
              <label className="text-gray-600 text-sm font-medium mb-1.5 block">Username</label>
              <div className="relative">
                <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="admin"
                  value={form.username}
                  onChange={(e) => setForm({ ...form, username: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm bg-gray-50 transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-gray-600 text-sm font-medium mb-1.5 block">Password</label>
              <div className="relative">
                <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full pl-10 pr-12 py-3 border border-gray-200 rounded-xl text-sm bg-gray-50 transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPass ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="w-full py-3.5 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold rounded-xl shadow-lg btn-ripple disabled:opacity-60 transition-all"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                    className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full inline-block"
                  />
                  Signing in...
                </span>
              ) : (
                'Sign In to Admin Panel'
              )}
            </motion.button>

            <p className="text-center text-xs text-gray-400 mt-2">
              Default credentials: <span className="font-mono font-semibold text-gray-600">admin / admin123</span>
            </p>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
