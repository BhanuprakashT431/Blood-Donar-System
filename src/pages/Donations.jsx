// src/pages/Donations.jsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiDroplet, FiPlus } from 'react-icons/fi';
import toast from 'react-hot-toast';
import PageHeader from '../components/PageHeader';
import Modal from '../components/Modal';
import TableWrapper, { THead, TBody } from '../components/TableWrapper';
import { getDonations, addDonation, getDonors } from '../api/api';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const INIT = { Donor_ID: '', Blood_Group: 'A+', Units_Donated: '', Donation_Date: '' };

export default function Donations() {
  const [donations, setDonations] = useState([]);
  const [donors,    setDonors]    = useState([]);
  const [modal,     setModal]     = useState(false);
  const [form,      setForm]      = useState(INIT);
  const [loading,   setLoading]   = useState(false);

  const fetchAll = async () => {
    const [d, don] = await Promise.all([getDonations(), getDonors()]);
    setDonations(d.data);
    setDonors(don.data);
  };
  useEffect(() => { fetchAll(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addDonation({ ...form, Donor_ID: Number(form.Donor_ID), Units_Donated: Number(form.Units_Donated) });
      toast.success('Donation recorded! Stock updated 🩸');
      setModal(false); setForm(INIT);
      fetchAll();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to add donation');
    } finally { setLoading(false); }
  };

  return (
    <div className="flex-1 p-8 overflow-auto">
      <PageHeader
        title="Donation Records"
        subtitle={`${donations.length} total donations`}
        icon={<FiDroplet />}
        action={
          <motion.button
            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
            onClick={() => setModal(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold rounded-xl shadow-lg btn-ripple text-sm"
          >
            <FiPlus /> Record Donation
          </motion.button>
        }
      />

      <TableWrapper>
        <THead cols={['#', 'Donor', 'Blood Group', 'Units', 'Date']} />
        <TBody isEmpty={donations.length === 0} emptyMsg="No donations recorded.">
          {donations.map((d, i) => (
            <motion.tr
              key={d.Donation_ID}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="table-row-hover border-t border-gray-50"
            >
              <td className="px-5 py-4 text-gray-400 text-xs">{d.Donation_ID}</td>
              <td className="px-5 py-4 font-semibold text-gray-700">{d.Donor_Name}</td>
              <td className="px-5 py-4">
                <span className="px-3 py-1 bg-red-100 text-red-700 rounded-lg font-bold text-xs">{d.Blood_Group}</span>
              </td>
              <td className="px-5 py-4 text-gray-600 font-semibold">{d.Units_Donated} U</td>
              <td className="px-5 py-4 text-gray-400 text-xs">{d.Donation_Date}</td>
            </motion.tr>
          ))}
        </TBody>
      </TableWrapper>

      {/* Modal */}
      <Modal isOpen={modal} onClose={() => setModal(false)} title="Record Donation">
        <form onSubmit={handleAdd} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-600 mb-1 block">Select Donor</label>
            <select
              value={form.Donor_ID}
              onChange={e => setForm({ ...form, Donor_ID: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-gray-50"
              required
            >
              <option value="">-- Select Donor --</option>
              {donors.map(d => (
                <option key={d.Donor_ID} value={d.Donor_ID}>{d.Name} ({d.Blood_Group})</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600 mb-1 block">Blood Group</label>
            <select
              value={form.Blood_Group}
              onChange={e => setForm({ ...form, Blood_Group: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-gray-50"
            >
              {BLOOD_GROUPS.map(g => <option key={g}>{g}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600 mb-1 block">Units Donated</label>
            <input
              type="number" min="1" placeholder="e.g. 1"
              value={form.Units_Donated}
              onChange={e => setForm({ ...form, Units_Donated: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-gray-50"
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600 mb-1 block">Donation Date</label>
            <input
              type="date"
              value={form.Donation_Date}
              onChange={e => setForm({ ...form, Donation_Date: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-gray-50"
              required
            />
          </div>
          <motion.button
            type="submit" disabled={loading}
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
            className="w-full py-3 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold rounded-xl shadow-lg mt-2 disabled:opacity-60"
          >
            {loading ? 'Saving…' : 'Record Donation'}
          </motion.button>
        </form>
      </Modal>
    </div>
  );
}
