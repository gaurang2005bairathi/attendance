import { useState } from 'react';
import { motion } from 'framer-motion';
import { Edit2, Trash2, Plus, Minus, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';

const PRIORITY_BADGE = {
  high: 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400',
  medium: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400',
  low: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400',
};

function CircleProgress({ pct, color, size = 72 }) {
  const r = (size - 8) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="currentColor" strokeWidth="6" className="text-gray-100 dark:text-gray-800" />
      <motion.circle
        cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth="6"
        stroke={color} strokeLinecap="round"
        strokeDasharray={circ}
        initial={{ strokeDashoffset: circ }}
        animate={{ strokeDashoffset: offset }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      />
    </svg>
  );
}

export default function SubjectCard({ subject, onEdit, onDelete }) {
  const { getStats, updateSubject } = useApp();
  const stats = getStats(subject);
  const [showBunkInfo, setShowBunkInfo] = useState(false);

  const statusColor = stats.status === 'safe' ? '#22c55e' : stats.status === 'warning' ? '#eab308' : '#ef4444';
  const statusBg = stats.status === 'safe'
    ? 'from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30'
    : stats.status === 'warning'
    ? 'from-yellow-50 to-amber-50 dark:from-yellow-950/30 dark:to-amber-950/30'
    : 'from-red-50 to-rose-50 dark:from-red-950/30 dark:to-rose-950/30';

  const handleAttend = () => updateSubject(subject.id, { attended: subject.attended + 1, total: subject.total + 1 });
  const handleAbsent = () => updateSubject(subject.id, { attended: subject.attended, total: subject.total + 1 });
  const adjustAttended = (delta) => {
    const newAtt = Math.max(0, Math.min(subject.total, subject.attended + delta));
    updateSubject(subject.id, { attended: newAtt });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="glass rounded-2xl overflow-hidden hover-lift group"
    >
      {/* Top accent bar */}
      <div className="h-1.5 w-full" style={{ backgroundColor: subject.color }} />

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-base text-gray-900 dark:text-white truncate">{subject.name}</h3>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${PRIORITY_BADGE[subject.priority]}`}>
                {subject.priority}
              </span>
            </div>
            <p className="text-xs text-gray-400 dark:text-gray-500">{subject.attended} / {subject.total} classes</p>
          </div>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button onClick={() => onEdit(subject)} className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:text-fuchsia-500 hover:bg-fuchsia-50 dark:hover:bg-fuchsia-950/40 transition-colors">
              <Edit2 size={14} />
            </button>
            <button onClick={() => onDelete(subject.id)} className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors">
              <Trash2 size={14} />
            </button>
          </div>
        </div>

        {/* Progress Row */}
        <div className="flex items-center gap-4 mb-4">
          <div className="relative flex-shrink-0">
            <CircleProgress pct={stats.pct} color={statusColor} />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-base font-bold" style={{ color: statusColor }}>{stats.pct.toFixed(0)}%</span>
            </div>
          </div>
          <div className="flex-1 space-y-2">
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
              <span>Attended</span><span className="font-medium text-gray-700 dark:text-gray-200">{subject.attended}</span>
            </div>
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
              <span>Missed</span><span className="font-medium text-gray-700 dark:text-gray-200">{stats.missed}</span>
            </div>
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
              <span>Total</span><span className="font-medium text-gray-700 dark:text-gray-200">{subject.total}</span>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="h-2 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: statusColor }}
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(100, stats.pct)}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          </div>
        </div>

        {/* Bunk Status */}
        <motion.div
          className={`rounded-xl p-3 bg-gradient-to-r ${statusBg} mb-4 cursor-pointer`}
          onClick={() => setShowBunkInfo(!showBunkInfo)}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {stats.canBunk
                ? <CheckCircle size={16} className="text-green-500" />
                : stats.status === 'danger'
                ? <XCircle size={16} className="text-red-500" />
                : <AlertTriangle size={16} className="text-yellow-500" />}
              <span className="text-xs font-semibold">
                {stats.canBunk ? '✅ YES, YOU CAN BUNK' : stats.needed > 0 ? '❌ ATTEND NEXT CLASS' : '⚠️ BORDERLINE — BE CAREFUL'}
              </span>
            </div>
            <span className="text-xs text-gray-400">{showBunkInfo ? '▲' : '▼'}</span>
          </div>
          {showBunkInfo && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              className="mt-2 pt-2 border-t border-gray-200/50 dark:border-white/10 space-y-1"
            >
              {stats.safeToSkip > 0 && (
                <p className="text-xs text-green-600 dark:text-green-400">Safe to skip: <strong>{stats.safeToSkip}</strong> more class{stats.safeToSkip !== 1 ? 'es' : ''}</p>
              )}
              {stats.needed > 0 && (
                <p className="text-xs text-red-500">Need to attend <strong>{stats.needed}</strong> more class{stats.needed !== 1 ? 'es' : ''} to recover</p>
              )}
            </motion.div>
          )}
        </motion.div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-2 mb-3">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleAttend}
            className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-green-50 dark:bg-green-950/30 text-green-600 dark:text-green-400 text-xs font-medium hover:bg-green-100 dark:hover:bg-green-950/50 transition-colors"
          >
            <CheckCircle size={13} /> Mark Present
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleAbsent}
            className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-red-50 dark:bg-red-950/30 text-red-500 dark:text-red-400 text-xs font-medium hover:bg-red-100 dark:hover:bg-red-950/50 transition-colors"
          >
            <XCircle size={13} /> Mark Absent
          </motion.button>
        </div>

        {/* Adjust attended */}
        <div className="flex items-center justify-between px-1">
          <span className="text-xs text-gray-400">Adjust attended</span>
          <div className="flex items-center gap-2">
            <button onClick={() => adjustAttended(-1)} className="w-6 h-6 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors">
              <Minus size={12} />
            </button>
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-200 w-6 text-center">{subject.attended}</span>
            <button onClick={() => adjustAttended(1)} className="w-6 h-6 rounded-lg flex items-center justify-center text-gray-400 hover:text-green-500 hover:bg-green-50 dark:hover:bg-green-950/30 transition-colors">
              <Plus size={12} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
