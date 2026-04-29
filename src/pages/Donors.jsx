// src/pages/Donors.jsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiPlus, FiTrash2, FiSearch } from 'react-icons/fi';
import toast from 'react-hot-toast';
import PageHeader from '../components/PageHeader';
import Modal from '../components/Modal';
import TableWrapper, { THead, TBody } from '../components/TableWrapper';
import { getDonors, addDonor, deleteDonor } from '../api/api';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const INIT = { Name: '', Age: '', Blood_Group: 'A+', Contact: '' };

export default function Donors() {
  const [donors,  setDonors]  = useState([]);
  const [modal,   setModal]   = useState(false);
  const [form,    setForm]    = useState(INIT);
  const [search,  setSearch]  = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching,setFetching]= useState(true);

  const fetchDonors = async () => {
    try { const r = await getDonors(); setDonors(r.data); }
    catch { toast.error('Failed to load donors'); }
    finally { setFetching(false); }
  };
  useEffect(() => { fetchDonors(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addDonor({ ...form, Age: Number(form.Age) });
      toast.success('Donor added successfully! 🩸');
      setModal(false); setForm(INIT);
      fetchDonors();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to add donor');
    } finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this donor?')) return;
    try {
      await deleteDonor(id);
      toast.success('Donor removed.');
      setDonors(prev => prev.filter(d => d.Donor_ID !== id));
    } catch { toast.error('Delete failed'); }
  };

  const filtered = donors.filter(d =>
    d.Name.toLowerCase().includes(search.toLowerCase()) ||
    d.Blood_Group.includes(search.toUpperCase())
  );

  return (
    <div className="flex-1 p-8 overflow-auto">
      <PageHeader
        title="Donor Management"
        subtitle={`${donors.length} registered donors`}
        icon={<FiUsers />}
        action={
          <motion.button
            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
            onClick={() => setModal(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold rounded-xl shadow-lg btn-ripple text-sm"
          >
            <FiPlus /> Add Donor
          </motion.button>
        }
      />

      {/* Search */}
      <div className="relative mb-5 max-w-xs">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text" placeholder="Search by name or blood group…"
          value={search} onChange={e => setSearch(e.target.value)}
          className="pl-9 pr-4 py-2.5 w-full border border-gray-200 rounded-xl text-sm bg-white"
        />
      </div>

      {/* Table */}
      <TableWrapper>
        <THead cols={['#', 'Name', 'Age', 'Blood Group', 'Contact', 'Actions']} />
        <TBody isEmpty={!fetching && filtered.length === 0} emptyMsg="No donors found.">
          {filtered.map((d, i) => (
            <motion.tr
              key={d.Donor_ID}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="table-row-hover border-t border-gray-50"
            >
              <td className="px-5 py-4 text-gray-400 text-xs">{d.Donor_ID}</td>
              <td className="px-5 py-4 font-semibold text-gray-700">{d.Name}</td>
              <td className="px-5 py-4 text-gray-600">{d.Age}</td>
              <td className="px-5 py-4">
                <span className="px-3 py-1 bg-red-100 text-red-700 rounded-lg font-bold text-xs">{d.Blood_Group}</span>
              </td>
              <td className="px-5 py-4 text-gray-600">{d.Contact}</td>
              <td className="px-5 py-4">
                <motion.button
                  whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                  onClick={() => handleDelete(d.Donor_ID)}
                  className="p-2 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition-colors"
                >
                  <FiTrash2 size={15} />
                </motion.button>
              </td>
            </motion.tr>
          ))}
        </TBody>
      </TableWrapper>

      {/* Add Modal */}
      <Modal isOpen={modal} onClose={() => setModal(false)} title="Add New Donor">
        <form onSubmit={handleAdd} className="space-y-4">
          {[
            { label: 'Full Name', key: 'Name', type: 'text', placeholder: 'John Doe' },
            { label: 'Age',       key: 'Age',  type: 'number', placeholder: '25' },
            { label: 'Contact',   key: 'Contact', type: 'text', placeholder: '9876543210' },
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
          <motion.button
            type="submit" disabled={loading}
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
            className="w-full py-3 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold rounded-xl shadow-lg mt-2 disabled:opacity-60"
          >
            {loading ? 'Adding…' : 'Add Donor'}
          </motion.button>
        </form>
      </Modal>
    </div>
  );
}
