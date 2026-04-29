// src/pages/BloodStock.jsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiDatabase, FiRefreshCw } from 'react-icons/fi';
import PageHeader from '../components/PageHeader';
import { getStock } from '../api/api';
import toast from 'react-hot-toast';

const BLOOD_COLORS = {
  'A+':  { bar: 'from-red-500 to-red-600',   bg: 'bg-red-50',    badge: 'bg-red-100 text-red-700'     },
  'A-':  { bar: 'from-rose-500 to-rose-600',  bg: 'bg-rose-50',   badge: 'bg-rose-100 text-rose-700'   },
  'B+':  { bar: 'from-orange-500 to-red-500', bg: 'bg-orange-50', badge: 'bg-orange-100 text-orange-700'},
  'B-':  { bar: 'from-amber-500 to-orange-500',bg:'bg-amber-50',  badge: 'bg-amber-100 text-amber-700' },
  'AB+': { bar: 'from-red-700 to-red-900',   bg: 'bg-red-50',    badge: 'bg-red-200 text-red-800'     },
  'AB-': { bar: 'from-rose-700 to-rose-900',  bg: 'bg-rose-50',   badge: 'bg-rose-200 text-rose-800'   },
  'O+':  { bar: 'from-pink-500 to-red-500',   bg: 'bg-pink-50',   badge: 'bg-pink-100 text-pink-700'   },
  'O-':  { bar: 'from-red-400 to-red-600',    bg: 'bg-red-50',    badge: 'bg-red-100 text-red-600'     },
};

const MAX_UNITS = 100; // scale bar

export default function BloodStock() {
  const [stock,   setStock]   = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchStock = async () => {
    setLoading(true);
    try {
      const r = await getStock();
      setStock(r.data);
    } catch { toast.error('Failed to load stock'); }
    finally { setLoading(false); }
  };
  useEffect(() => { fetchStock(); }, []);

  const totalUnits = stock.reduce((a, s) => a + s.Units_Available, 0);

  return (
    <div className="flex-1 p-8 overflow-auto">
      <PageHeader
        title="Blood Stock"
        subtitle={`Total: ${totalUnits} units available across all groups`}
        icon={<FiDatabase />}
        action={
          <motion.button
            whileHover={{ scale: 1.04, rotate: 180 }} whileTap={{ scale: 0.96 }}
            onClick={fetchStock}
            className="flex items-center gap-2 px-4 py-2.5 border border-red-200 text-red-600 font-semibold rounded-xl hover:bg-red-50 transition-colors text-sm"
          >
            <FiRefreshCw /> Refresh
          </motion.button>
        }
      />

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {Array(8).fill(0).map((_, i) => (
            <div key={i} className="glass-card rounded-2xl p-6 h-36 shimmer" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stock.map((s, i) => {
            const c = BLOOD_COLORS[s.Blood_Group] || BLOOD_COLORS['A+'];
            const pct = Math.min((s.Units_Available / MAX_UNITS) * 100, 100);
            const isEmpty = s.Units_Available === 0;

            return (
              <motion.div
                key={s.Stock_ID}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.06, type: 'spring', stiffness: 150 }}
                whileHover={{ y: -4, boxShadow: '0 12px 30px rgba(220,38,38,0.15)' }}
                className={`glass-card rounded-2xl p-6 relative overflow-hidden cursor-default`}
              >
                {/* Blood type badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-4xl font-black ${isEmpty ? 'text-gray-300' : 'text-gray-800'}`}>
                    {s.Blood_Group}
                  </span>
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                    isEmpty
                      ? 'bg-gray-100 text-gray-400'
                      : s.Status === 'Available'
                        ? 'badge-available'
                        : 'badge-out'
                  }`}>
                    {isEmpty ? 'Out' : s.Status}
                  </span>
                </div>

                {/* Units */}
                <p className="text-2xl font-black text-gray-700 mb-1">
                  {s.Units_Available}
                  <span className="text-sm font-normal text-gray-400 ml-1">units</span>
                </p>

                {/* Progress bar */}
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden mt-3">
                  <motion.div
                    className={`h-full bg-gradient-to-r ${c.bar} rounded-full`}
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ delay: i * 0.06 + 0.3, duration: 0.8, ease: 'easeOut' }}
                  />
                </div>

                <p className="text-xs text-gray-400 mt-2">
                  Updated: {s.Last_Updated?.slice(0, 10) || '—'}
                </p>

                {/* Decorative bg text */}
                <span className="absolute -bottom-2 -right-2 text-8xl font-black text-gray-50 select-none pointer-events-none">
                  {s.Blood_Group}
                </span>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
