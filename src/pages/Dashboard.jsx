import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, AlertCircle, CheckCircle2, TrendingDown, Download } from 'lucide-react';
import { useApp } from '../context/AppContext';
import SubjectCard from '../components/SubjectCard';
import SubjectModal from '../components/SubjectModal';
import { exportToPdf } from '../utils/exportPdf';

export default function Dashboard() {
  const { subjects, deleteSubject, getStats, overallStats } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editSubject, setEditSubject] = useState(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [confirmDelete, setConfirmDelete] = useState(null);

  const stats = overallStats();

  const openAdd = () => { setEditSubject(null); setModalOpen(true); };
  const openEdit = (sub) => { setEditSubject(sub); setModalOpen(true); };
  const handleDelete = (id) => { deleteSubject(id); setConfirmDelete(null); };

  const filtered = subjects.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase());
    if (!matchSearch) return false;
    if (filter === 'all') return true;
    const st = getStats(s).status;
    return filter === st;
  });

  const overallStatus = stats.pct >= 75 ? 'safe' : stats.pct >= 65 ? 'warning' : 'danger';

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-20">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Track and manage your attendance</p>
          </div>
          <div className="flex gap-2">
            {subjects.length > 0 && (
              <motion.button
                onClick={() => exportToPdf(subjects, getStats)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl glass text-gray-600 dark:text-gray-300 text-sm font-medium border border-gray-200/50 dark:border-white/10 hover:border-fuchsia-300 transition-all"
              >
                <Download size={15} /> Export PDF
              </motion.button>
            )}
            <motion.button
              onClick={openAdd}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-fuchsia-500 to-violet-600 text-white text-sm font-semibold shadow-md shadow-fuchsia-200 dark:shadow-fuchsia-900"
            >
              <Plus size={16} /> Add Subject
            </motion.button>
          </div>
        </div>

        {/* Overall Stats */}
        {subjects.length > 0 && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Overall', value: `${stats.pct.toFixed(1)}%`, sub: overallStatus === 'safe' ? 'You\'re safe!' : 'Needs attention', icon: overallStatus === 'safe' ? CheckCircle2 : AlertCircle, color: overallStatus === 'safe' ? 'text-green-500' : overallStatus === 'warning' ? 'text-yellow-500' : 'text-red-500' },
              { label: 'Subjects', value: subjects.length, sub: 'total tracked', icon: null, color: 'text-fuchsia-500' },
              { label: 'Attended', value: stats.attended, sub: 'classes', icon: null, color: 'text-cyan-500' },
              { label: 'Missed', value: stats.total - stats.attended, sub: 'classes', icon: TrendingDown, color: 'text-rose-400' },
            ].map(({ label, value, sub, icon: Icon, color }) => (
              <motion.div key={label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-5 hover-lift">
                <div className="flex items-start justify-between mb-2">
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400">{label}</span>
                  {Icon && <Icon size={16} className={color} />}
                </div>
                <div className={`text-2xl font-bold ${color} mb-0.5`}>{value}</div>
                <div className="text-xs text-gray-400">{sub}</div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Filters & Search */}
        {subjects.length > 0 && (
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search subjects..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-white/5 dark:text-white text-sm placeholder-gray-400 focus:ring-2 focus:ring-fuchsia-400 transition-all"
              />
            </div>
            <div className="flex gap-2">
              {['all', 'safe', 'warning', 'danger'].map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-2 rounded-xl text-xs font-medium capitalize transition-all ${
                    filter === f
                      ? 'bg-fuchsia-500 text-white'
                      : 'glass text-gray-600 dark:text-gray-300 hover:bg-gray-100/60 dark:hover:bg-white/5'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Subject Grid */}
        <AnimatePresence mode="popLayout">
          {filtered.length > 0 ? (
            <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              <AnimatePresence mode="popLayout">
                {filtered.map(sub => (
                  <SubjectCard
                    key={sub.id}
                    subject={sub}
                    onEdit={openEdit}
                    onDelete={(id) => setConfirmDelete(id)}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-24"
            >
              <div className="text-6xl mb-4">📚</div>
              <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
                {subjects.length === 0 ? 'No subjects yet' : 'No results found'}
              </h3>
              <p className="text-sm text-gray-400 mb-6">
                {subjects.length === 0
                  ? 'Add your first subject to start tracking attendance'
                  : 'Try adjusting your search or filter'}
              </p>
              {subjects.length === 0 && (
                <motion.button
                  onClick={openAdd}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-fuchsia-500 to-violet-600 text-white font-semibold shadow-md"
                >
                  <Plus size={16} /> Add Your First Subject
                </motion.button>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Delete Confirm */}
        <AnimatePresence>
          {confirmDelete && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            >
              <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setConfirmDelete(null)} />
              <motion.div
                className="relative glass rounded-2xl p-6 w-full max-w-sm text-center"
                initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              >
                <div className="text-4xl mb-3">🗑️</div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-2">Delete Subject?</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">This action cannot be undone.</p>
                <div className="flex gap-3">
                  <button onClick={() => setConfirmDelete(null)} className="flex-1 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 text-sm font-medium text-gray-600 dark:text-gray-300">Cancel</button>
                  <button onClick={() => handleDelete(confirmDelete)} className="flex-1 py-2.5 rounded-xl bg-red-500 text-white text-sm font-semibold">Delete</button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <SubjectModal isOpen={modalOpen} onClose={() => setModalOpen(false)} subject={editSubject} />
    </div>
  );
}
