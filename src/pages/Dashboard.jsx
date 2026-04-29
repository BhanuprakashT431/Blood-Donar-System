// src/pages/Dashboard.jsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiDroplet, FiClipboard, FiHeart, FiActivity } from 'react-icons/fi';
import { GiDroplets } from 'react-icons/gi';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, BarChart, Bar, Cell
} from 'recharts';
import StatCard from '../components/StatCard';
import PageHeader from '../components/PageHeader';
import { getDonors, getDonations, getStock, getRequests, getHospitals } from '../api/api';

const BLOOD_COLORS = {
  'A+': '#dc2626', 'A-': '#ef4444', 'B+': '#b91c1c', 'B-': '#991b1b',
  'AB+': '#7f1d1d', 'AB-': '#450a0a', 'O+': '#f87171', 'O-': '#fca5a5',
};

export default function Dashboard() {
  const [donors, setDonors]       = useState([]);
  const [donations, setDonations] = useState([]);
  const [stock, setStock]         = useState([]);
  const [requests, setRequests]   = useState([]);
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading]     = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [d, don, s, r, h] = await Promise.all([
          getDonors(), getDonations(), getStock(), getRequests(), getHospitals()
        ]);
        setDonors(d.data);
        setDonations(don.data);
        setStock(s.data);
        setRequests(r.data);
        setHospitals(h.data);
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    fetchAll();
  }, []);

  const totalUnits      = stock.reduce((a, s) => a + s.Units_Available, 0);
  const pendingRequests = requests.filter(r => r.Status === 'Pending').length;

  // Build area chart data from donations (last 7)
  const chartData = donations.slice(0, 7).reverse().map((d) => ({
    date: d.Donation_Date?.slice(5) || '',
    units: d.Units_Donated,
  }));

  // Recent activity
  const recentDonations = donations.slice(0, 5);

  if (loading) {
    return (
      <div className="flex-1 p-8 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-12 h-12 border-4 border-red-200 border-t-red-600 rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="flex-1 p-8 overflow-auto">
      <PageHeader
        title="Dashboard"
        subtitle="Overview of Blood Bank operations"
        icon={<FiActivity />}
      />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <StatCard icon={<FiUsers />}     label="Total Donors"    value={donors.length}    color="red"    delay={0}    subtitle="Registered donors" />
        <StatCard icon={<GiDroplets />}  label="Total Stock (U)" value={totalUnits}       color="green"  delay={0.1}  subtitle="Units available" />
        <StatCard icon={<FiClipboard />} label="Pending Requests" value={pendingRequests} color="orange" delay={0.2}  subtitle="Awaiting approval" />
        <StatCard icon={<FiHeart />}     label="Hospitals"       value={hospitals.length} color="purple" delay={0.3}  subtitle="Registered hospitals" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Donation Trend Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card rounded-2xl p-6 lg:col-span-2"
        >
          <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
            <FiDroplet className="text-red-500" /> Recent Donation Trend
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="redGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#dc2626" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#dc2626" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #fca5a5' }} />
              <Area type="monotone" dataKey="units" stroke="#dc2626" fill="url(#redGrad)" strokeWidth={2.5} dot={{ r: 4, fill: '#dc2626' }} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Blood Stock Bar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card rounded-2xl p-6"
        >
          <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
            <FiActivity className="text-red-500" /> Blood Stock
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={stock} barSize={18}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="Blood_Group" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip contentStyle={{ borderRadius: 12 }} />
              <Bar dataKey="Units_Available" radius={[4, 4, 0, 0]}>
                {stock.map((entry) => (
                  <Cell key={entry.Blood_Group} fill={BLOOD_COLORS[entry.Blood_Group] || '#dc2626'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Recent Donations Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass-card rounded-2xl overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-bold text-gray-700 flex items-center gap-2">
            <FiDroplet className="text-red-500" /> Recent Donations
          </h3>
          <span className="text-xs text-gray-400">Last 5 records</span>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-red-50">
              <th className="px-6 py-3 text-left text-xs font-semibold text-red-700">Donor</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-red-700">Blood Group</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-red-700">Units</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-red-700">Date</th>
            </tr>
          </thead>
          <tbody>
            {recentDonations.length === 0 ? (
              <tr><td colSpan={4} className="text-center py-8 text-gray-400">No donations yet.</td></tr>
            ) : (
              recentDonations.map((d, i) => (
                <motion.tr
                  key={d.Donation_ID}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.65 + i * 0.05 }}
                  className="table-row-hover border-t border-gray-50"
                >
                  <td className="px-6 py-3 font-medium text-gray-700">{d.Donor_Name}</td>
                  <td className="px-6 py-3">
                    <span className="px-2.5 py-1 bg-red-100 text-red-700 rounded-lg font-bold text-xs">{d.Blood_Group}</span>
                  </td>
                  <td className="px-6 py-3 text-gray-600">{d.Units_Donated} U</td>
                  <td className="px-6 py-3 text-gray-400 text-xs">{d.Donation_Date}</td>
                </motion.tr>
              ))
            )}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
