import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, TrendingUp, BookOpen, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';

const features = [
  { icon: TrendingUp, title: 'Smart Analytics', desc: 'Visual charts showing your attendance trends at a glance.' },
  { icon: Zap, title: 'Bunk Predictor', desc: 'Instantly know if you can safely skip your next class.' },
  { icon: BookOpen, title: 'Subject Manager', desc: 'Add, edit and track every subject with custom colors.' },
  { icon: CheckCircle2, title: 'Stay Informed', desc: 'Smart alerts before your attendance hits the danger zone.' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] } }),
};

export default function HomePage({ setPage }) {
  const { overallStats, subjects } = useApp();
  const stats = overallStats();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 overflow-x-hidden">
      {/* Background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="blob absolute -top-32 -left-32 w-96 h-96 bg-fuchsia-400 dark:bg-fuchsia-800" />
        <div className="blob absolute top-1/3 -right-32 w-80 h-80 bg-violet-400 dark:bg-violet-900" style={{ animationDelay: '3s' }} />
        <div className="blob absolute bottom-0 left-1/3 w-72 h-72 bg-lime-300 dark:bg-lime-900" style={{ animationDelay: '6s' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-20">
        {/* Hero */}
        <div className="text-center max-w-3xl mx-auto">
          <motion.h1
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight tracking-tight mb-6"
          >
            Your ultimate{' '}
            <span className="gradient-text">bunk planner</span>
          </motion.h1>

          <motion.p
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-lg sm:text-xl text-gray-500 dark:text-gray-400 mb-10 leading-relaxed"
          >
            Track attendance, calculate safe bunks, view analytics, and manage your timetable — all stored right in your browser.
          </motion.p>

          <motion.div
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.button
              onClick={() => setPage('dashboard')}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="pulse-ring flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-violet-600 text-white font-semibold text-base shadow-lg shadow-fuchsia-200 dark:shadow-fuchsia-900 transition-all"
            >
              Open Dashboard <ArrowRight size={18} />
            </motion.button>
            <motion.button
              onClick={() => setPage('analytics')}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl glass text-gray-700 dark:text-gray-200 font-semibold text-base transition-all hover-lift"
            >
              View Analytics <TrendingUp size={18} />
            </motion.button>
          </motion.div>
        </div>

        {/* Stats Preview */}
        {subjects.length > 0 && (
          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-4"
          >
            {[
              { label: 'Subjects', value: subjects.length, suffix: '' },
              { label: 'Overall Attendance', value: stats.pct.toFixed(1), suffix: '%' },
              { label: 'Classes Attended', value: stats.attended, suffix: '' },
              { label: 'Total Classes', value: stats.total, suffix: '' },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                className="glass rounded-2xl p-5 text-center hover-lift"
              >
                <div className="text-3xl font-bold gradient-text mb-1">{s.value}{s.suffix}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Features */}
        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-24"
        >
          <h2 className="text-center text-3xl font-bold mb-3">Everything you need</h2>
          <p className="text-center text-gray-500 dark:text-gray-400 mb-12">Designed for students who live on the edge of 75%.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="glass rounded-2xl p-6 hover-lift"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-fuchsia-500 to-violet-600 flex items-center justify-center mb-4 shadow-md">
                  <Icon size={20} className="text-white" />
                </div>
                <h3 className="font-semibold text-base mb-1.5">{title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          custom={5}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-24 glass rounded-3xl p-10 text-center"
        >
          <div className="text-4xl mb-4">🎓</div>
          <h2 className="text-2xl font-bold mb-3">Ready to optimize your bunks?</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-7">Add your subjects and let BunkMate do the math.</p>
          <motion.button
            onClick={() => setPage('dashboard')}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-violet-600 text-white font-semibold shadow-lg shadow-fuchsia-200 dark:shadow-fuchsia-900 transition-all"
          >
            Get Started Free →
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
