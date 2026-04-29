// src/pages/Hospitals.jsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiHeart, FiPlus, FiTrash2, FiMapPin, FiMail, FiPhone } from 'react-icons/fi';
import toast from 'react-hot-toast';
import PageHeader from '../components/PageHeader';
import Modal from '../components/Modal';
import { getHospitals, addHospital, deleteHospital } from '../api/api';

const INIT = { Name: '', Location: '', Contact: '', Email: '' };

export default function Hospitals() {
  const [hospitals, setHospitals] = useState([]);
  const [modal,     setModal]     = useState(false);
  const [form,      setForm]      = useState(INIT);
  const [loading,   setLoading]   = useState(false);

  const fetchHospitals = async () => {
    const r = await getHospitals();
    setHospitals(r.data);
  };
  useEffect(() => { fetchHospitals(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addHospital(form);
      toast.success('Hospital added!');
      setModal(false); setForm(INIT);
      fetchHospitals();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to add hospital');
    } finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this hospital?')) return;
    try {
      await deleteHospital(id);
      toast.success('Hospital removed.');
      setHospitals(prev => prev.filter(h => h.Hospital_ID !== id));
    } catch { toast.error('Delete failed'); }
  };

  return (
    <div className="flex-1 p-8 overflow-auto">
      <PageHeader
        title="Hospital Management"
        subtitle={`${hospitals.length} registered hospitals`}
        icon={<FiHeart />}
        action={
          <motion.button
            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
            onClick={() => setModal(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold rounded-xl shadow-lg btn-ripple text-sm"
          >
            <FiPlus /> Add Hospital
          </motion.button>
        }
      />

      {/* Cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {hospitals.length === 0 ? (
          <p className="text-gray-400 col-span-3 text-center py-16">No hospitals registered yet.</p>
        ) : hospitals.map((h, i) => (
          <motion.div
            key={h.Hospital_ID}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            whileHover={{ y: -4, boxShadow: '0 12px 30px rgba(220,38,38,0.12)' }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-bold text-gray-800 text-base">{h.Name}</h3>
                <span className="text-xs text-gray-400">ID #{h.Hospital_ID}</span>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                onClick={() => handleDelete(h.Hospital_ID)}
                className="p-2 rounded-lg bg-red-50 text-red-400 hover:bg-red-100 hover:text-red-600 transition-colors"
              >
                <FiTrash2 size={15} />
              </motion.button>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-500">
                <FiMapPin className="text-red-400 shrink-0" />
                <span className="truncate">{h.Location}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-500">
                <FiPhone className="text-red-400 shrink-0" />
                <span>{h.Contact}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-500">
                <FiMail className="text-red-400 shrink-0" />
                <span className="truncate">{h.Email}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      <Modal isOpen={modal} onClose={() => setModal(false)} title="Add Hospital">
        <form onSubmit={handleAdd} className="space-y-4">
          {[
            { label: 'Hospital Name', key: 'Name',     type: 'text',  placeholder: 'City General Hospital' },
            { label: 'Location',      key: 'Location',  type: 'text',  placeholder: 'Chennai, Tamil Nadu'   },
            { label: 'Contact',       key: 'Contact',   type: 'text',  placeholder: '9876543210'            },
            { label: 'Email',         key: 'Email',     type: 'email', placeholder: 'info@hospital.com'     },
          ].map(f => (
            <div key={f.key}>
              <label className="text-sm font-medium text-gray-600 mb-1 block">{f.label}</label>
              <input
                type={f.type} placeholder={f.placeholder}
                value={form[f.key]}
                onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-gray-50"
                required
              />
            </div>
          ))}
          <motion.button
            type="submit" disabled={loading}
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
            className="w-full py-3 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold rounded-xl shadow-lg mt-2 disabled:opacity-60"
          >
            {loading ? 'Adding…' : 'Add Hospital'}
          </motion.button>
        </form>
      </Modal>
    </div>
  );
}
