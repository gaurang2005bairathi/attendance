import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Clock, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const emptySlot = { subject: '', time: '', endTime: '' };

function SlotModal({ isOpen, onClose, onSave, subjects, editSlot }) {
  const [form, setForm] = useState(editSlot || emptySlot);
  const [err, setErr] = useState('');

  const handleSave = () => {
    if (!form.subject) { setErr('Select a subject'); return; }
    if (!form.time) { setErr('Enter start time'); return; }
    onSave(form);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
          <motion.div className="relative glass rounded-2xl p-6 w-full max-w-sm"
            initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-semibold text-base text-gray-900 dark:text-white">Add Class Slot</h3>
              <button onClick={onClose} className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5">
                <X size={16} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Subject</label>
                {subjects.length > 0 ? (
                  <select
                    value={form.subject}
                    onChange={e => { setForm(f => ({ ...f, subject: e.target.value })); setErr(''); }}
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-white/5 dark:text-white text-sm focus:ring-2 focus:ring-fuchsia-400"
                  >
                    <option value="">Select subject…</option>
                    {subjects.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                  </select>
                ) : (
                  <input
                    type="text" placeholder="Subject name"
                    value={form.subject}
                    onChange={e => { setForm(f => ({ ...f, subject: e.target.value })); setErr(''); }}
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-white/5 dark:text-white text-sm focus:ring-2 focus:ring-fuchsia-400"
                  />
                )}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Start</label>
                  <input type="time" value={form.time} onChange={e => setForm(f => ({ ...f, time: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-white/5 dark:text-white text-sm focus:ring-2 focus:ring-fuchsia-400" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">End</label>
                  <input type="time" value={form.endTime} onChange={e => setForm(f => ({ ...f, endTime: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-white/5 dark:text-white text-sm focus:ring-2 focus:ring-fuchsia-400" />
                </div>
              </div>
              {err && <p className="text-xs text-red-500">{err}</p>}
              <div className="flex gap-3">
                <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 text-sm font-medium text-gray-600 dark:text-gray-300">Cancel</button>
                <motion.button onClick={handleSave} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-fuchsia-500 to-violet-600 text-white text-sm font-semibold">
                  Add
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Timetable() {
  const { timetable, updateTimetable, subjects } = useApp();
  const [activeDay, setActiveDay] = useState('Monday');
  const [slotModal, setSlotModal] = useState(false);

  const today = DAYS[new Date().getDay() - 1] || 'Monday';

  const addSlot = (slot) => {
    const current = timetable[activeDay] || [];
    const sorted = [...current, { ...slot, id: Date.now().toString() }]
      .sort((a, b) => a.time.localeCompare(b.time));
    updateTimetable(activeDay, sorted);
  };

  const removeSlot = (day, id) => {
    updateTimetable(day, (timetable[day] || []).filter(s => s.id !== id));
  };

  const getSubjectColor = (name) => {
    const s = subjects.find(s => s.name === name);
    return s?.color || '#6366f1';
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold">Timetable</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Manage your weekly class schedule</p>
          </div>
          <motion.button onClick={() => setSlotModal(true)} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-fuchsia-500 to-violet-600 text-white text-sm font-semibold shadow-md">
            <Plus size={16} /> Add Class
          </motion.button>
        </div>

        {/* Day Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none">
          {DAYS.map(day => (
            <motion.button
              key={day}
              onClick={() => setActiveDay(day)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all relative ${
                activeDay === day
                  ? 'bg-fuchsia-500 text-white shadow-md'
                  : 'glass text-gray-600 dark:text-gray-300 hover:bg-gray-100/60 dark:hover:bg-white/5'
              }`}
            >
              {day.slice(0, 3)}
              {day === today && (
                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-green-400" />
              )}
            </motion.button>
          ))}
        </div>

        {/* Day View */}
        <motion.div
          key={activeDay}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="glass rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100/50 dark:border-white/5 flex items-center justify-between">
              <h2 className="font-semibold">{activeDay}</h2>
              {activeDay === today && (
                <span className="text-xs px-2.5 py-1 rounded-full bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400 font-medium">Today</span>
              )}
            </div>

            <AnimatePresence mode="popLayout">
              {(timetable[activeDay] || []).length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="py-16 text-center"
                >
                  <div className="text-4xl mb-3">📅</div>
                  <p className="text-sm text-gray-400">No classes scheduled for {activeDay}</p>
                  <button onClick={() => setSlotModal(true)}
                    className="mt-4 text-sm text-fuchsia-500 hover:text-indigo-600 font-medium flex items-center gap-1 mx-auto">
                    <Plus size={14} /> Add a class
                  </button>
                </motion.div>
              ) : (
                <div className="divide-y divide-gray-100/50 dark:divide-white/5">
                  {(timetable[activeDay] || []).map((slot, i) => (
                    <motion.div
                      key={slot.id}
                      layout
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 16 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-4 px-5 py-4 group hover:bg-gray-50/50 dark:hover:bg-white/2 transition-colors"
                    >
                      <div className="w-1 h-10 rounded-full flex-shrink-0" style={{ backgroundColor: getSubjectColor(slot.subject) }} />
                      <div className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 flex-shrink-0 w-28">
                        <Clock size={13} />
                        <span>{slot.time}{slot.endTime ? ` – ${slot.endTime}` : ''}</span>
                      </div>
                      <div className="flex-1 font-medium text-gray-800 dark:text-gray-100">{slot.subject}</div>
                      <button
                        onClick={() => removeSlot(activeDay, slot.id)}
                        className="opacity-0 group-hover:opacity-100 w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all"
                      >
                        <Trash2 size={13} />
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Weekly Overview */}
        <div className="mt-8">
          <h2 className="font-semibold mb-4 text-base">Weekly Overview</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {DAYS.map(day => {
              const slots = timetable[day] || [];
              return (
                <motion.div
                  key={day}
                  onClick={() => setActiveDay(day)}
                  whileHover={{ scale: 1.03 }}
                  className={`glass rounded-xl p-3 cursor-pointer transition-all ${activeDay === day ? 'ring-2 ring-fuchsia-400' : ''}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-gray-600 dark:text-gray-300">{day.slice(0, 3)}</span>
                    {day === today && <span className="w-1.5 h-1.5 rounded-full bg-green-400" />}
                  </div>
                  <div className="text-xl font-bold text-fuchsia-500">{slots.length}</div>
                  <div className="text-xs text-gray-400">class{slots.length !== 1 ? 'es' : ''}</div>
                  <div className="mt-2 space-y-1">
                    {slots.slice(0, 3).map((s, i) => (
                      <div key={i} className="h-1.5 rounded-full" style={{ backgroundColor: getSubjectColor(s.subject), opacity: 0.7 }} />
                    ))}
                    {slots.length > 3 && <div className="text-xs text-gray-400">+{slots.length - 3} more</div>}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <SlotModal isOpen={slotModal} onClose={() => setSlotModal(false)} onSave={addSlot} subjects={subjects} />
    </div>
  );
}
