import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, XCircle, Info, X, Bell } from 'lucide-react';
import { useApp } from '../context/AppContext';

const TIPS = [
  'Attending 1 extra class today can save you from missing 2 tomorrow! 💪',
  'Remember: 75% is the minimum. Aim for 80%+ as a buffer!',
  'Missing a Monday class often leads to confusion for the whole week.',
  'Even one absent mark can drop your percentage significantly early in the semester.',
  'Set a goal: never miss 2 consecutive classes in any subject.',
  'Your attendance record starts fresh each semester — build good habits now!',
];

export default function Reminders() {
  const { subjects, getStats, minAttendance } = useApp();
  const [dismissed, setDismissed] = useState([]);
  const [tip] = useState(() => TIPS[Math.floor(Math.random() * TIPS.length)]);
  const [show, setShow] = useState(true);

  const alerts = subjects
    .map(s => ({ ...s, stats: getStats(s) }))
    .filter(s => !dismissed.includes(s.id))
    .filter(s => s.stats.status !== 'safe');

  if (!show && alerts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-2 max-w-xs w-full">
      <AnimatePresence mode="popLayout">
        {/* Motivational tip */}
        {show && (
          <motion.div
            key="tip"
            initial={{ opacity: 0, x: 60, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 60, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="glass rounded-2xl p-4 shadow-xl"
          >
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                <Info size={15} className="text-blue-500" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-0.5">Quick Tip</p>
                <p className="text-xs text-gray-700 dark:text-gray-200 leading-relaxed">{tip}</p>
              </div>
              <button onClick={() => setShow(false)} className="flex-shrink-0 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                <X size={14} />
              </button>
            </div>
          </motion.div>
        )}

        {/* Attendance Alerts */}
        {alerts.slice(0, 3).map(s => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, x: 60, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 60, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className={`glass rounded-2xl p-4 shadow-xl border ${
              s.stats.status === 'danger'
                ? 'border-red-200/50 dark:border-red-800/30'
                : 'border-yellow-200/50 dark:border-yellow-800/30'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                s.stats.status === 'danger'
                  ? 'bg-red-100 dark:bg-red-900/30'
                  : 'bg-yellow-100 dark:bg-yellow-900/30'
              }`}>
                {s.stats.status === 'danger'
                  ? <XCircle size={15} className="text-red-500" />
                  : <AlertTriangle size={15} className="text-yellow-500" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-gray-800 dark:text-gray-100 truncate">{s.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  {s.stats.pct.toFixed(1)}% attendance
                  {s.stats.status === 'danger' && s.stats.needed > 0
                    ? ` — Attend ${s.stats.needed} more class${s.stats.needed !== 1 ? 'es' : ''}`
                    : ' — Borderline, be careful!'}
                </p>
              </div>
              <button onClick={() => setDismissed(d => [...d, s.id])} className="flex-shrink-0 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                <X size={14} />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
