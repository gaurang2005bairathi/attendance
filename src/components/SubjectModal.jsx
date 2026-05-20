import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BookOpen } from 'lucide-react';
import { useApp } from '../context/AppContext';

const COLORS = ['#d946ef', '#a855f7', '#38bdf8', '#a3e635', '#fb923c', '#f43f5e', '#22d3ee', '#facc15'];
const PRIORITIES = ['low', 'medium', 'high'];

const empty = { name: '', attended: '', total: '', color: '#d946ef', priority: 'medium' };

export default function SubjectModal({ isOpen, onClose, subject }) {
  const { addSubject, updateSubject } = useApp();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (subject) setForm({ ...subject, attended: String(subject.attended), total: String(subject.total) });
    else setForm(empty);
    setErrors({});
  }, [subject, isOpen]);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Subject name is required';
    const att = parseInt(form.attended);
    const tot = parseInt(form.total);
    if (isNaN(att) || att < 0) e.attended = 'Enter a valid number';
    if (isNaN(tot) || tot <= 0) e.total = 'Total must be > 0';
    if (!isNaN(att) && !isNaN(tot) && att > tot) e.attended = 'Cannot exceed total classes';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const data = { ...form, attended: parseInt(form.attended), total: parseInt(form.total) };
    if (subject) updateSubject(subject.id, data);
    else addSubject(data);
    onClose();
  };

  const field = (key) => ({
    value: form[key],
    onChange: (e) => { setForm(f => ({ ...f, [key]: e.target.value })); setErrors(errs => ({ ...errs, [key]: '' })); },
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            className="relative w-full max-w-md glass rounded-3xl p-7 shadow-2xl"
            initial={{ scale: 0.88, opacity: 0, y: 24 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.88, opacity: 0, y: 24 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-fuchsia-500 to-violet-600 flex items-center justify-center">
                  <BookOpen size={17} className="text-white" />
                </div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {subject ? 'Edit Subject' : 'Add Subject'}
                </h2>
              </div>
              <button onClick={onClose} className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Subject Name</label>
                <input
                  type="text"
                  placeholder="e.g. Mathematics"
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-white/60 dark:bg-white/5 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-fuchsia-400 transition-all ${errors.name ? 'border-red-400' : 'border-gray-200 dark:border-white/10'}`}
                  {...field('name')}
                />
                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
              </div>

              {/* Attended / Total */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Attended</label>
                  <input
                    type="number" min="0" placeholder="0"
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-white/60 dark:bg-white/5 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-fuchsia-400 transition-all ${errors.attended ? 'border-red-400' : 'border-gray-200 dark:border-white/10'}`}
                    {...field('attended')}
                  />
                  {errors.attended && <p className="text-xs text-red-500 mt-1">{errors.attended}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Total Classes</label>
                  <input
                    type="number" min="1" placeholder="0"
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-white/60 dark:bg-white/5 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-fuchsia-400 transition-all ${errors.total ? 'border-red-400' : 'border-gray-200 dark:border-white/10'}`}
                    {...field('total')}
                  />
                  {errors.total && <p className="text-xs text-red-500 mt-1">{errors.total}</p>}
                </div>
              </div>

              {/* Priority */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Priority</label>
                <div className="flex gap-2">
                  {PRIORITIES.map(p => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setForm(f => ({ ...f, priority: p }))}
                      className={`flex-1 py-2 rounded-xl text-xs font-medium capitalize border transition-all ${
                        form.priority === p
                          ? 'bg-fuchsia-500 text-white border-fuchsia-500'
                          : 'border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-400 hover:border-fuchsia-300'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Color</label>
                <div className="flex gap-2 flex-wrap">
                  {COLORS.map(c => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setForm(f => ({ ...f, color: c }))}
                      className="w-8 h-8 rounded-full transition-transform hover:scale-110"
                      style={{
                        backgroundColor: c,
                        outline: form.color === c ? `3px solid ${c}` : 'none',
                        outlineOffset: '2px',
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                >
                  Cancel
                </button>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-fuchsia-500 to-violet-600 text-white text-sm font-semibold shadow-md shadow-fuchsia-200 dark:shadow-fuchsia-900 transition-all"
                >
                  {subject ? 'Save Changes' : 'Add Subject'}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
