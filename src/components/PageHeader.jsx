// src/components/PageHeader.jsx
// Reusable page header with title and optional action button

import { motion } from 'framer-motion';

export default function PageHeader({ title, subtitle, icon, action }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between mb-8"
    >
      <div className="flex items-center gap-4">
        {icon && (
          <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-700 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg">
            {icon}
          </div>
        )}
        <div>
          <h1 className="text-2xl font-black text-gray-800 tracking-tight">{title}</h1>
          {subtitle && <p className="text-gray-500 text-sm mt-0.5">{subtitle}</p>}
        </div>
      </div>
      {action && <div>{action}</div>}
    </motion.div>
  );
}
