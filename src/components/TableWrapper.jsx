// src/components/TableWrapper.jsx
// Styled table container with header

import { motion } from 'framer-motion';

export default function TableWrapper({ children, emptyMsg = "No data found." }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="glass-card rounded-2xl overflow-hidden"
    >
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          {children}
        </table>
      </div>
    </motion.div>
  );
}

export function THead({ cols }) {
  return (
    <thead>
      <tr className="bg-gradient-to-r from-red-600 to-red-700 text-white">
        {cols.map((col) => (
          <th key={col} className="px-5 py-4 text-left font-semibold text-xs uppercase tracking-wider">
            {col}
          </th>
        ))}
      </tr>
    </thead>
  );
}

export function TBody({ children, isEmpty, emptyMsg }) {
  if (isEmpty) {
    return (
      <tbody>
        <tr>
          <td colSpan={99} className="text-center py-16 text-gray-400">
            <div className="flex flex-col items-center gap-2">
              <span className="text-4xl">🩸</span>
              <span>{emptyMsg || 'No records found.'}</span>
            </div>
          </td>
        </tr>
      </tbody>
    );
  }
  return <tbody>{children}</tbody>;
}
