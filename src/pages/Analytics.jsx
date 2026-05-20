import { motion } from 'framer-motion';
import {
  RadialBarChart, RadialBar, PieChart, Pie, Cell, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend
} from 'recharts';
import { useApp } from '../context/AppContext';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' } }),
};

const CustomTooltip = ({ active, payload, label, darkMode }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className={`glass rounded-xl px-3 py-2 text-sm ${darkMode ? 'dark' : ''}`}>
      {label && <p className="font-medium text-gray-700 dark:text-white mb-1">{label}</p>}
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.fill || p.stroke || p.color }}>{p.name}: <strong>{typeof p.value === 'number' ? p.value.toFixed(1) : p.value}{p.name?.includes('%') || p.name === 'Attendance' ? '%' : ''}</strong></p>
      ))}
    </div>
  );
};

export default function Analytics() {
  const { subjects, getStats, overallStats, darkMode, minAttendance } = useApp();
  const stats = overallStats();

  const pieData = subjects.map(s => ({
    name: s.name,
    value: parseFloat(getStats(s).pct.toFixed(1)),
    color: s.color,
  }));

  const barData = subjects.map(s => {
    const st = getStats(s);
    return {
      name: s.name.length > 10 ? s.name.slice(0, 10) + '…' : s.name,
      Attended: s.attended,
      Missed: st.missed,
      fill: s.color,
    };
  });

  const overallGauge = [{
    name: 'Attendance',
    value: parseFloat(stats.pct.toFixed(1)),
    fill: stats.pct >= 75 ? '#22c55e' : stats.pct >= 65 ? '#eab308' : '#ef4444',
  }];

  const safeSkipData = subjects.map(s => ({
    name: s.name.length > 10 ? s.name.slice(0, 10) + '…' : s.name,
    'Safe Bunks': getStats(s).safeToSkip,
    fill: s.color,
  }));

  const axisColor = darkMode ? '#6b7280' : '#9ca3af';
  const gridColor = darkMode ? '#1f2937' : '#f3f4f6';

  if (subjects.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">📊</div>
          <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">No data yet</h2>
          <p className="text-sm text-gray-400">Add subjects from the Dashboard to see analytics.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-20">
        <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible" className="mb-8">
          <h1 className="text-2xl font-bold">Analytics</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Visual overview of your attendance</p>
        </motion.div>

        {/* Top stats */}
        <motion.div custom={1} variants={fadeUp} initial="hidden" animate="visible"
          className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Overall %', value: `${stats.pct.toFixed(1)}%`, color: stats.pct >= 75 ? 'text-green-500' : 'text-red-500' },
            { label: 'Attended', value: stats.attended, color: 'text-fuchsia-500' },
            { label: 'Missed', value: stats.total - stats.attended, color: 'text-rose-400' },
          ].map(({ label, value, color }) => (
            <div key={label} className="glass rounded-2xl p-5 text-center hover-lift">
              <div className={`text-2xl font-bold ${color} mb-1`}>{value}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">{label}</div>
            </div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Overall Gauge */}
          <motion.div custom={2} variants={fadeUp} initial="hidden" animate="visible"
            className="glass rounded-2xl p-6 hover-lift">
            <h3 className="font-semibold text-base mb-4">Overall Attendance Gauge</h3>
            <div className="flex flex-col items-center">
              <ResponsiveContainer width="100%" height={220}>
                <RadialBarChart
                  cx="50%" cy="75%"
                  innerRadius="60%" outerRadius="80%"
                  startAngle={180} endAngle={0}
                  data={[{ name: 'bg', value: 100, fill: darkMode ? '#1f2937' : '#f3f4f6' }, ...overallGauge]}
                >
                  <RadialBar dataKey="value" cornerRadius={8} />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="-mt-16 text-center">
                <div className="text-4xl font-bold gradient-text">{stats.pct.toFixed(1)}%</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {stats.pct >= 75 ? '✅ Safe Zone' : stats.pct >= 65 ? '⚠️ Warning Zone' : '❌ Danger Zone'}
                </div>
              </div>
              <div className="flex items-center gap-6 mt-6 text-xs text-gray-500 dark:text-gray-400">
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-green-500 inline-block" /> Safe ≥{minAttendance}%</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-yellow-500 inline-block" /> Warning</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-red-500 inline-block" /> Danger</span>
              </div>
            </div>
          </motion.div>

          {/* Pie Chart */}
          <motion.div custom={3} variants={fadeUp} initial="hidden" animate="visible"
            className="glass rounded-2xl p-6 hover-lift">
            <h3 className="font-semibold text-base mb-4">Subject-wise Attendance %</h3>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%" cy="50%"
                  innerRadius={60} outerRadius={90}
                  paddingAngle={3} dataKey="value"
                  animationBegin={0} animationDuration={1200}
                >
                  {pieData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip darkMode={darkMode} />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-2 mt-2 justify-center">
              {pieData.map((d, i) => (
                <span key={i} className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-300">
                  <span className="w-2.5 h-2.5 rounded-full inline-block flex-shrink-0" style={{ backgroundColor: d.color }} />
                  {d.name} ({d.value}%)
                </span>
              ))}
            </div>
          </motion.div>

          {/* Bar Chart - Attended vs Missed */}
          <motion.div custom={4} variants={fadeUp} initial="hidden" animate="visible"
            className="glass rounded-2xl p-6 hover-lift lg:col-span-2">
            <h3 className="font-semibold text-base mb-4">Attended vs Missed Classes</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={barData} barGap={4} barCategoryGap="30%">
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis dataKey="name" tick={{ fill: axisColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: axisColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip darkMode={darkMode} />} />
                <Legend wrapperStyle={{ fontSize: '12px', color: axisColor }} />
                <Bar dataKey="Attended" fill="#d946ef" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Missed" fill="#f43f5e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Safe Bunks Bar */}
          <motion.div custom={5} variants={fadeUp} initial="hidden" animate="visible"
            className="glass rounded-2xl p-6 hover-lift lg:col-span-2">
            <h3 className="font-semibold text-base mb-1">Safe Bunks Remaining</h3>
            <p className="text-xs text-gray-400 dark:text-gray-500 mb-4">How many more classes you can safely skip per subject</p>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={safeSkipData} barCategoryGap="35%">
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis dataKey="name" tick={{ fill: axisColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: axisColor, fontSize: 12 }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip content={<CustomTooltip darkMode={darkMode} />} />
                <Bar dataKey="Safe Bunks" radius={[4, 4, 0, 0]}>
                  {safeSkipData.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Subject Detail Table */}
        <motion.div custom={6} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="mt-6 glass rounded-2xl overflow-hidden hover-lift">
          <div className="p-5 border-b border-gray-100 dark:border-white/5">
            <h3 className="font-semibold text-base">Subject Summary Table</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 dark:border-white/5 text-gray-500 dark:text-gray-400">
                  <th className="text-left px-5 py-3 font-medium">Subject</th>
                  <th className="text-center px-4 py-3 font-medium">Attended</th>
                  <th className="text-center px-4 py-3 font-medium">Total</th>
                  <th className="text-center px-4 py-3 font-medium">%</th>
                  <th className="text-center px-4 py-3 font-medium">Safe Bunks</th>
                  <th className="text-center px-4 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {subjects.map(s => {
                  const st = getStats(s);
                  return (
                    <tr key={s.id} className="border-b border-gray-50 dark:border-white/5 hover:bg-gray-50/50 dark:hover:bg-white/2 transition-colors">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: s.color }} />
                          <span className="font-medium text-gray-800 dark:text-gray-100">{s.name}</span>
                        </div>
                      </td>
                      <td className="text-center px-4 py-3 text-gray-600 dark:text-gray-300">{s.attended}</td>
                      <td className="text-center px-4 py-3 text-gray-600 dark:text-gray-300">{s.total}</td>
                      <td className="text-center px-4 py-3 font-semibold" style={{ color: st.status === 'safe' ? '#22c55e' : st.status === 'warning' ? '#eab308' : '#ef4444' }}>
                        {st.pct.toFixed(1)}%
                      </td>
                      <td className="text-center px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${st.safeToSkip > 0 ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-500 dark:bg-red-900/30 dark:text-red-400'}`}>
                          {st.safeToSkip}
                        </span>
                      </td>
                      <td className="text-center px-4 py-3">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize ${
                          st.status === 'safe' ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
                          : st.status === 'warning' ? 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400'
                          : 'bg-red-100 text-red-500 dark:bg-red-900/30 dark:text-red-400'
                        }`}>{st.status}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
