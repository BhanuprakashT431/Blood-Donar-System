// src/components/StatCard.jsx
// Animated stat card for dashboard

import { motion } from 'framer-motion';

export default function StatCard({ icon, label, value, color = 'red', delay = 0, subtitle }) {
  const colorMap = {
    red:    { bg: 'from-red-500 to-red-700',    light: 'bg-red-50',    text: 'text-red-600',    ring: 'ring-red-200'    },
    green:  { bg: 'from-green-500 to-green-700', light: 'bg-green-50',  text: 'text-green-600',  ring: 'ring-green-200'  },
    blue:   { bg: 'from-blue-500 to-blue-700',   light: 'bg-blue-50',   text: 'text-blue-600',   ring: 'ring-blue-200'   },
    purple: { bg: 'from-purple-500 to-purple-700',light: 'bg-purple-50', text: 'text-purple-600', ring: 'ring-purple-200' },
    orange: { bg: 'from-orange-500 to-orange-700',light: 'bg-orange-50', text: 'text-orange-600', ring: 'ring-orange-200' },
  };
  const c = colorMap[color] || colorMap.red;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5, type: 'spring', stiffness: 120 }}
      whileHover={{ y: -4, boxShadow: '0 12px 30px rgba(0,0,0,0.12)' }}
      className="glass-card rounded-2xl p-6 cursor-default"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-500 text-sm font-medium mb-1">{label}</p>
          <motion.p
            className="text-4xl font-black text-gray-800"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: delay + 0.2, type: 'spring', stiffness: 200 }}
          >
            {value ?? '—'}
          </motion.p>
          {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
        </div>
        <div className={`w-14 h-14 bg-gradient-to-br ${c.bg} rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg`}>
          {icon}
        </div>
      </div>

      {/* Decorative bar */}
      <div className="mt-4 h-1 rounded-full bg-gray-100 overflow-hidden">
        <motion.div
          className={`h-full bg-gradient-to-r ${c.bg} rounded-full`}
          initial={{ width: 0 }}
          animate={{ width: '70%' }}
          transition={{ delay: delay + 0.4, duration: 0.8, ease: 'easeOut' }}
        />
      </div>
    </motion.div>
  );
}
