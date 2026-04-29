// src/pages/Requests.jsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiClipboard, FiPlus, FiCheck } from 'react-icons/fi';
import toast from 'react-hot-toast';
import PageHeader from '../components/PageHeader';
import Modal from '../components/Modal';
import TableWrapper, { THead, TBody } from '../components/TableWrapper';
import { getRequests, addRequest, updateRequest, getHospitals } from '../api/api';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const INIT = { Hospital_ID: '', Blood_Group: 'A+', Units_Required: '' };

export default function Requests() {
  const [requests,  setRequests]  = useState([]);
  const [hospitals, setHospitals] = useState([]);
  const [modal,     setModal]     = useState(false);
  const [form,      setForm]      = useState(INIT);
  const [loading,   setLoading]   = useState(false);

  const fetchAll = async () => {
    const [r, h] = await Promise.all([getRequests(), getHospitals()]);
    setRequests(r.data);
    setHospitals(h.data);
  };
  useEffect(() => { fetchAll(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addRequest({ ...form, Hospital_ID: Number(form.Hospital_ID), Units_Required: Number(form.Units_Required) });
      toast.success('Blood request created!');
      setModal(false); setForm(INIT);
      fetchAll();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to create request');
    } finally { setLoading(false); }
  };

  const handleApprove = async (id) => {
    try {
      await updateRequest(id, { Status: 'Completed' });
      toast.success('Request approved! Stock updated 🩸');
      fetchAll();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to approve request');
    }
  };

  return (
    <div className="flex-1 p-8 overflow-auto">
      <PageHeader
        title="Blood Requests"
        subtitle={`${requests.filter(r => r.Status === 'Pending').length} pending requests`}
        icon={<FiClipboard />}
        action={
          <motion.button
            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
            onClick={() => setModal(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold rounded-xl shadow-lg btn-ripple text-sm"
          >
            <FiPlus /> New Request
          </motion.button>
        }
      />

      <TableWrapper>
        <THead cols={['#', 'Hospital', 'Blood Group', 'Units Req.', 'Date', 'Status', 'Action']} />
        <TBody isEmpty={requests.length === 0} emptyMsg="No requests found.">
          {requests.map((r, i) => (
            <motion.tr
              key={r.Request_ID}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="table-row-hover border-t border-gray-50"
            >
              <td className="px-5 py-4 text-gray-400 text-xs">{r.Request_ID}</td>
              <td className="px-5 py-4 font-semibold text-gray-700">{r.Hospital_Name}</td>
              <td className="px-5 py-4">
                <span className="px-3 py-1 bg-red-100 text-red-700 rounded-lg font-bold text-xs">{r.Blood_Group}</span>
              </td>
              <td className="px-5 py-4 text-gray-600 font-semibold">{r.Units_Required} U</td>
              <td className="px-5 py-4 text-gray-400 text-xs">{r.Request_Date}</td>
              <td className="px-5 py-4">
                <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                  r.Status === 'Completed' ? 'badge-completed' : 'badge-pending'
                }`}>
                  {r.Status}
                </span>
              </td>
              <td className="px-5 py-4">
                {r.Status === 'Pending' && (
                  <motion.button
                    whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    onClick={() => handleApprove(r.Request_ID)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-700 border border-green-200 rounded-lg text-xs font-semibold hover:bg-green-100 transition-colors"
                  >
                    <FiCheck size={12} /> Approve
                  </motion.button>
                )}
              </td>
            </motion.tr>
          ))}
        </TBody>
      </TableWrapper>

      {/* Modal */}
      <Modal isOpen={modal} onClose={() => setModal(false)} title="New Blood Request">
        <form onSubmit={handleAdd} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-600 mb-1 block">Hospital</label>
            <select
              value={form.Hospital_ID}
              onChange={e => setForm({ ...form, Hospital_ID: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-gray-50"
              required
            >
              <option value="">-- Select Hospital --</option>
              {hospitals.map(h => (
                <option key={h.Hospital_ID} value={h.Hospital_ID}>{h.Name}</option>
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
            <label className="text-sm font-medium text-gray-600 mb-1 block">Units Required</label>
            <input
              type="number" min="1" placeholder="e.g. 2"
              value={form.Units_Required}
              onChange={e => setForm({ ...form, Units_Required: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-gray-50"
              required
            />
          </div>
          <motion.button
            type="submit" disabled={loading}
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
            className="w-full py-3 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold rounded-xl shadow-lg mt-2 disabled:opacity-60"
          >
            {loading ? 'Submitting…' : 'Create Request'}
          </motion.button>
        </form>
      </Modal>
    </div>
  );
}
